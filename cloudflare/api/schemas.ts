import { z } from 'zod';

/**
 * The request shapes, as values rather than as interfaces.
 *
 * `types.ts` used to describe these with `interface` and the router asserted them with
 * `as`, which is erased at compile time — so every field the handlers read was whatever
 * the client chose to send. These are the same descriptions in a form that survives to
 * runtime, and the TypeScript types are inferred from them, so there is one definition to
 * keep correct instead of two that can drift apart silently.
 *
 * Three rules decide how strict a field gets:
 *
 * 1. **Unknown keys are stripped, not rejected.** That is `z.object`'s default and
 *    `.strict()` is deliberately avoided: a client shipping a field this Worker has not
 *    heard of yet must keep syncing, not start failing, until the Worker is redeployed.
 * 2. **A value is an enum only when the Worker itself branches on it.** That is exactly one
 *    field: `weakReason` picks a column name in `handlers/vocab.ts` and is interpolated
 *    into SQL, so an open set there is a defect. `module`, `mode` and `group` are only
 *    stored and handed back, so they stay bounded strings — the app can ship a new
 *    training mode, or a whole new study module, without this Worker being redeployed
 *    first. The applied migrations put no CHECK constraint on any of them, so nothing
 *    below the Worker demands a closed set either.
 * 3. **Everything that reaches D1 is bounded.** Counts are non-negative integers because
 *    `user_progress_summary` accumulates them with `+` and never subtracts, and strings
 *    have a maximum length because a column that will take 2 MB will take 2 MB.
 */

const MAX_ID_LENGTH = 128;
const MAX_LABEL_LENGTH = 64;
const MAX_DISPLAY_NAME_LENGTH = 200;
/** The longest address RFC 5321 allows: 64 for the local part, 255 for the domain, one `@`. */
const MAX_EMAIL_LENGTH = 320;

/**
 * A single counter's ceiling. It is not a measurement of anybody's study history; it is the
 * point past which a number is evidence of a broken or hostile client rather than of work,
 * and these are added to summary columns that only ever grow.
 */
const MAX_COUNT = 1_000_000;

/**
 * The most items one collection may carry in a sync. `syncProgress` turns every element
 * into its own prepared statement and sends the lot as a single `DB.batch`, so this is
 * what stops one request from building an unbounded batch in Worker memory.
 *
 * 10,000 kana attempts is on the order of 1 MB of JSON and well past a plausible history.
 * It is a cap and not a page size: a client that legitimately outgrows it needs the sync
 * to send in chunks rather than a bigger number here, and the 400 names which collection
 * overflowed so that day is diagnosable.
 */
const MAX_COLLECTION_SIZE = 10_000;

/**
 * Preferences are free-form JSON — the app owns their shape, not the Worker. What the
 * Worker owns is that they fit in a column: D1 caps a string at 2 MB, and the app's
 * preferences are a handful of booleans and enum values.
 */
const MAX_PREFERENCES_BYTES = 64 * 1024;

const identifier = z.string().min(1).max(MAX_ID_LENGTH);
const label = z.string().min(1).max(MAX_LABEL_LENGTH);
const count = z.number().int().nonnegative().max(MAX_COUNT);

/** ISO 8601. These land in TEXT columns the app later sorts on and parses back into dates. */
const timestamp = z.string().datetime({ offset: true });

const collection = <T extends z.ZodTypeAny>(item: T) => z.array(item).max(MAX_COLLECTION_SIZE);

export const kanaAttemptSchema = z.object({
  kanaId: identifier,
  correct: z.boolean(),
  timestamp: timestamp.optional(),
  skipped: z.boolean().optional(),
  mode: label.optional(),
  group: label.optional(),
  sessionId: identifier.optional(),
});

export const wordAttemptSchema = z.object({
  wordId: identifier,
  correct: z.boolean(),
  /**
   * The one closed set here, because `handlers/vocab.ts` looks this up in
   * `WEAK_REASON_COLUMNS` and interpolates the result into the SQL text as a column name.
   * An unchecked string reaches that lookup through `Object.prototype`: with
   * `weakReason: "constructor"` the lookup returned the `Object` constructor, which is
   * truthy, and D1 answered `near "Object": syntax error` — but only for a word that
   * already had a `word_progress` row, so the first attempt at a word looked fine.
   */
  weakReason: z.enum(['reading', 'meaning', 'listening', 'typing']).optional(),
  mode: label.optional(),
  sessionId: identifier.optional(),
});

export const examAnswerSchema = z.object({
  questionId: identifier,
  /**
   * Empty means the question was left unanswered. The exam pages of 2026-06-10 to 2026-06-24
   * saved it that way (`submitExam` in the app's `exams.local.ts`), and those attempts are
   * still in people's browsers. A 400 rejects the whole sync, so refusing the empty string
   * would leave them unable to sync anything, ever.
   */
  selectedOptionId: z.string().max(MAX_ID_LENGTH),
  isCorrect: z.boolean(),
});

export const examAttemptSchema = z
  .object({
    examId: identifier,
    examSlug: identifier,
    startedAt: timestamp,
    completedAt: timestamp.optional(),
    totalQuestions: count,
    correctAnswers: count,
    answers: collection(examAnswerSchema),
  })
  .refine(attempt => attempt.correctAnswers <= attempt.totalQuestions, {
    message: 'correctAnswers cannot exceed totalQuestions',
    path: ['correctAnswers'],
  });

export const studySessionSchema = z
  .object({
    /**
     * A label, not an enum. The app's own union is
     * `'kana' | 'kanji' | 'vocabulary' | 'listening' | 'exam'` and it has already grown
     * once — `'kanji'` arrived after this Worker was written, and an enum fixed at the
     * four names in `schema.sql` would have failed every sync from a user who had opened
     * `/kanji/treinar`. Nothing here or in D1 branches on the value.
     */
    module: label,
    startedAt: timestamp,
    endedAt: timestamp,
    itemsCount: count,
    correctCount: count,
  })
  .refine(session => session.correctCount <= session.itemsCount, {
    message: 'correctCount cannot exceed itemsCount',
    path: ['correctCount'],
  });

export const wordProgressSchema = z
  .object({
    wordId: identifier,
    attempts: count,
    correct: count,
    lastSeen: timestamp,
    weakReasons: z.object({
      reading: count,
      meaning: count,
      listening: count,
      typing: count,
    }),
  })
  .refine(word => word.correct <= word.attempts, {
    message: 'correct cannot exceed attempts',
    path: ['correct'],
  });

export const syncPayloadSchema = z.object({
  displayName: z.string().min(1).max(MAX_DISPLAY_NAME_LENGTH).optional(),
  email: z.string().email().max(MAX_EMAIL_LENGTH).optional(),
  kana: collection(kanaAttemptSchema).optional(),
  wordProgress: collection(wordProgressSchema).optional(),
  exams: collection(examAttemptSchema).optional(),
  sessions: collection(studySessionSchema).optional(),
});

/**
 * An object, and nothing else — the same check `putPreferences` did by hand, plus a size
 * it has to fit in. Measured in encoded bytes rather than `String.length`, which counts
 * UTF-16 units and would let a payload of Japanese text through at twice the budget.
 */
export const preferencesSchema = z
  .record(z.unknown())
  .refine(preferences => new TextEncoder().encode(JSON.stringify(preferences)).byteLength <= MAX_PREFERENCES_BYTES, {
    message: `preferences must serialise to at most ${MAX_PREFERENCES_BYTES} bytes`,
  });

export type KanaAttemptInput = z.infer<typeof kanaAttemptSchema>;
export type WordAttemptInput = z.infer<typeof wordAttemptSchema>;
export type ExamAnswerInput = z.infer<typeof examAnswerSchema>;
export type ExamAttemptInput = z.infer<typeof examAttemptSchema>;
export type StudySessionInput = z.infer<typeof studySessionSchema>;
export type WordProgressInput = z.infer<typeof wordProgressSchema>;
export type SyncPayload = z.infer<typeof syncPayloadSchema>;
export type PreferencesInput = z.infer<typeof preferencesSchema>;
