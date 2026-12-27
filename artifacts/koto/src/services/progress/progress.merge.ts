import { INTERVAL_DAYS, addDays, dateKey, type ReviewCard } from '../review/leitner';
import type { PathStepRecord } from '../../types/path';
import { archiveStart, collapseSessions, countAnswered, foldAttempts, foldBefore, longerTally, type AttemptLog } from './history';
import type {
  AttemptArchive,
  ExamAttemptRecord,
  KanaAttemptRecord,
  KanjiAttemptRecord,
  StudySessionRecord,
  VocabAttemptRecord,
  WordProgressRecord,
} from './progress.types';

/**
 * How the progress of two devices becomes one. Pure functions, no storage and no network:
 * `progress.remote.ts` reads the account, joins it with this device here, and sends what is missing.
 *
 * Whatever the order, and however many times, joining gives the same: nothing recorded once is counted
 * twice, and no number ends below the one a device already showed. What cannot be told apart is not added
 * up: totals with no dates keep the longer history (issue #59).
 */

/** Everything of the learner's that the account keeps. A mock exam left halfway stays on its device. */
export interface Progress {
  kana: AttemptLog<KanaAttemptRecord>;
  kanji: AttemptLog<KanjiAttemptRecord>;
  vocab: AttemptLog<VocabAttemptRecord>;
  words: Record<string, WordProgressRecord>;
  exams: ExamAttemptRecord[];
  sessions: StudySessionRecord[];
  path: Record<string, PathStepRecord>;
  /** When each lesson of the path comes back. */
  lessonCards: Record<string, ReviewCard>;
  /** The JLPT lists' cards. */
  cards: Record<string, ReviewCard>;
  /** Answers per local day of what keeps no dated answer. */
  days: Record<string, number>;
}

/** How much of the history stays listed; `KEEP` in progress.storage.ts. */
export interface Limits {
  /** Attempts listed one by one in each of the kana, kanji and vocabulary histories. */
  attempts: number;
  sessions: number;
}

const kanaIdOf = (a: KanaAttemptRecord) => a.kanaId;
const kanjiIdOf = (a: KanjiAttemptRecord) => a.kanjiId;
const vocabIdOf = (a: VocabAttemptRecord) => a.vocabId;

export function isEmpty(progress: Progress): boolean {
  return (
    [progress.kana, progress.kanji, progress.vocab].every(log => log.attempts.length === 0 && !log.archive) &&
    [progress.words, progress.exams, progress.sessions, progress.path, progress.lessonCards, progress.cards, progress.days].every(
      part => Object.keys(part).length === 0,
    )
  );
}

// ---------- JOINING ----------
type Attempt = KanaAttemptRecord | KanjiAttemptRecord | VocabAttemptRecord;

function groupBy<T>(rows: readonly T[], keyOf: (row: T) => string): Map<string, T[]> {
  const groups = new Map<string, T[]>();
  for (const row of rows) {
    const key = keyOf(row);
    const group = groups.get(key);
    if (group) group.push(row);
    else groups.set(key, [row]);
  }
  return groups;
}

/** The record both have, or the one only one has. The first object itself when it already has everything. */
function joinMaps<T>(a: Record<string, T>, b: Record<string, T>, pick: (a: T, b: T) => T): Record<string, T> {
  let joined = a;
  for (const [id, theirs] of Object.entries(b)) {
    const value = Object.hasOwn(a, id) ? pick(a[id], theirs) : theirs;
    if (Object.hasOwn(a, id) && value === a[id]) continue;
    if (joined === a) joined = { ...a };
    joined[id] = value;
  }
  return joined;
}

function joinArchives(a: AttemptArchive | undefined, b: AttemptArchive | undefined, before: string): AttemptArchive {
  return {
    items: joinMaps(a?.items ?? {}, b?.items ?? {}, longerTally),
    days: joinMaps(a?.days ?? {}, b?.days ?? {}, Math.max),
    before,
  };
}

/**
 * The attempts of both. One that is on both is one: the same item at the same instant. The word builder
 * writes a kana twice in one millisecond for "ちち", so what counts is how many there are.
 *
 * The totals of the older ones cannot be told apart, so both sides first turn into totals everything up to
 * the later of the two dates, and each item keeps the longer history. What is still listed is after that
 * date on both sides, and in neither's totals.
 */
function joinLogs<A extends Attempt>(a: AttemptLog<A>, b: AttemptLog<A>, idOf: (attempt: A) => string): AttemptLog<A> {
  const starts = [archiveStart(a), archiveStart(b)].filter(start => start !== undefined);
  const before = starts.sort().at(-1);
  if (before !== undefined) {
    a = foldBefore(a, before, idOf);
    b = foldBefore(b, before, idOf);
  }
  const keyOf = (attempt: A) => `${idOf(attempt)} ${attempt.timestamp}`;
  const ours = groupBy(a.attempts, keyOf);
  const missing: A[] = [];
  for (const [key, theirs] of groupBy(b.attempts, keyOf)) missing.push(...theirs.slice(ours.get(key)?.length ?? 0));

  return {
    ...a,
    attempts: missing.length === 0 ? a.attempts : [...a.attempts, ...missing].sort((x, y) => compare(x.timestamp, y.timestamp) || compare(idOf(x), idOf(y))),
    lastUpdated: a.lastUpdated > b.lastUpdated ? a.lastUpdated : b.lastUpdated,
    ...(before === undefined ? {} : { archive: joinArchives(a.archive, b.archive, before) }),
  };
}

/** The first of `differences` that is not zero says which: above zero, `a`. */
function prefer<T>(a: T, b: T, ...differences: number[]): T {
  return (differences.find(d => d !== 0) ?? 0) < 0 ? b : a;
}

const compare = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);

const longerWord = (a: WordProgressRecord, b: WordProgressRecord) =>
  prefer(a, b, a.attempts - b.attempts, a.correct - b.correct, compare(a.lastSeen, b.lastSeen), compare(JSON.stringify(encode.words(a)), JSON.stringify(encode.words(b))));

/** The card seen more times; on a tie, the one that comes back first. */
const seenMore = (a: ReviewCard, b: ReviewCard) => prefer(a, b, a.seen - b.seen, compare(b.due, a.due), b.box - a.box, a.lapses - b.lapses);

/** The site is from June 2026: a pass from before was dated by a clock that was wrong. */
const FIRST_DAY = '2026-06-01';

function firstPass(a: string | undefined, b: string | undefined): string | undefined {
  if (!a || !b) return a ?? b;
  if (a < FIRST_DAY !== b < FIRST_DAY) return a < FIRST_DAY ? b : a;
  return a < b ? a : b;
}

/** A step done on either stays done, with the best score and the first date. */
function joinSteps(a: PathStepRecord, b: PathStepRecord): PathStepRecord {
  const scores = [a.bestScore, b.bestScore].filter(score => score !== undefined);
  const completedAt = firstPass(a.completedAt, b.completedAt);
  const joined: PathStepRecord = {
    ...a,
    ...(scores.length ? { bestScore: Math.max(...scores) } : {}),
    ...(completedAt ? { completedAt } : {}),
    ...(a.testedOut || b.testedOut ? { testedOut: true } : {}),
  };
  return joined.bestScore === a.bestScore && joined.completedAt === a.completedAt && joined.testedOut === a.testedOut ? a : joined;
}

const examKey = (exam: ExamAttemptRecord) => `${exam.examSlug} ${exam.startedAt}`;
const sessionKey = (session: StudySessionRecord) => `${session.module} ${session.startedAt}`;

function joinExams(a: ExamAttemptRecord[], b: ExamAttemptRecord[]): ExamAttemptRecord[] {
  const joined = joinMaps(byKey(a, examKey), byKey(b, examKey), (ours, theirs) => {
    const longer = prefer(ours, theirs, countAnswered(ours) - countAnswered(theirs), ours.correctAnswers - theirs.correctAnswers, compare(theirs.completedAt, ours.completedAt));
    const mode = longer.mode ?? ours.mode ?? theirs.mode;
    // The id is this device's own: an exam still open in a tab knows its attempt by it.
    return longer === ours && mode === ours.mode ? ours : { ...longer, id: ours.id, ...(mode ? { mode } : {}) };
  });
  return Object.values(joined).sort((x, y) => compare(x.completedAt, y.completedAt));
}

function byKey<T>(rows: readonly T[], keyOf: (row: T) => string): Record<string, T> {
  return Object.fromEntries(rows.map(row => [keyOf(row), row]));
}

export function joinProgress(a: Progress, b: Progress, keep: Limits): Progress {
  return {
    kana: foldAttempts(joinLogs(a.kana, b.kana, kanaIdOf), keep.attempts, kanaIdOf),
    kanji: foldAttempts(joinLogs(a.kanji, b.kanji, kanjiIdOf), keep.attempts, kanjiIdOf),
    vocab: foldAttempts(joinLogs(a.vocab, b.vocab, vocabIdOf), keep.attempts, vocabIdOf),
    words: joinMaps(a.words, b.words, longerWord),
    exams: joinExams(a.exams, b.exams),
    sessions: collapseSessions([...a.sessions, ...b.sessions])
      .sort((x, y) => compare(x.startedAt, y.startedAt))
      .slice(-keep.sessions),
    path: joinMaps(a.path, b.path, joinSteps),
    lessonCards: joinMaps(a.lessonCards, b.lessonCards, seenMore),
    cards: joinMaps(a.cards, b.cards, seenMore),
    days: joinMaps(a.days, b.days, Math.max),
  };
}

// ---------- ERASING ----------
export type ResetScope = 'all' | 'kana' | 'kanji';

/**
 * The progress of a device that was away when the learner erased it on another one: only what is dated
 * after `at` stays. What has no date, or only the day of the reset itself, goes: erased has to stay erased.
 */
export function eraseBefore(progress: Progress, scope: ResetScope, at: Date, now: Date): Progress {
  const from = at.toISOString();
  // A date after tomorrow is a clock that was ahead: nobody knows when that was.
  const to = new Date(now.getTime() + 86_400_000).toISOString();
  const day = dateKey(at);
  const after = (time: string | undefined) => time !== undefined && time >= from && time <= to;
  const keepIf = <T>(map: Record<string, T>, test: (value: T, id: string) => boolean) =>
    Object.fromEntries(Object.entries(map).filter(([id, value]) => test(value, id)));
  const log = <A extends Attempt>({ attempts, lastUpdated }: AttemptLog<A>): AttemptLog<A> => ({
    attempts: attempts.filter(a => after(a.timestamp)),
    lastUpdated,
  });

  if (scope !== 'all') return { ...progress, [scope]: scope === 'kana' ? log(progress.kana) : log(progress.kanji) };

  const vocab = log(progress.vocab);
  const answers = groupBy(vocab.attempts, vocabIdOf);
  const path = keepIf(progress.path, step => after(step.completedAt));
  return {
    kana: log(progress.kana),
    kanji: log(progress.kanji),
    vocab,
    // A word's totals have no dates, but each of its answers is in the vocabulary history.
    words: Object.fromEntries(
      Object.values(progress.words).flatMap(word => {
        const later = answers.get(word.wordId);
        if (!later) return [];
        const correct = later.filter(a => a.correct).length;
        return [[word.wordId, { ...word, attempts: later.length, correct, weakReasons: { reading: 0, meaning: 0, listening: 0, typing: 0 } }]];
      }),
    ),
    exams: progress.exams.filter(exam => after(exam.completedAt)),
    sessions: progress.sessions.filter(session => after(session.startedAt)),
    path,
    lessonCards: keepIf(progress.lessonCards, (_card, id) => Object.hasOwn(path, id)),
    // The box says how long before the due day the card was answered.
    cards: keepIf(progress.cards, card => addDays(card.due, -INTERVAL_DAYS[card.box]) > day && card.due <= addDays(dateKey(now), INTERVAL_DAYS[card.box] + 1)),
    days: keepIf(progress.days, (_count, key) => key > day),
  };
}

// ---------- WHAT THE ACCOUNT ANSWERS ----------
type Flag = 0 | 1;
type CardFields = [box: number, due: string, seen: number, lapses: number];

/** `GET /api/account/progress` (`cloudflare/api/handlers/account.ts`). Rows are lists, to be short. */
export interface AccountAnswer {
  revision: number;
  /** The account's clock. */
  now: string;
  resets: Partial<Record<ResetScope, string | null>>;
  kana: [id: string, correct: Flag, at: string, skipped: Flag, mode: string | null, group: string | null][];
  kanji: [id: string, correct: Flag, at: string, skipped: Flag, mode: string | null, level: string | null][];
  vocab: [id: string, correct: Flag, at: string][];
  archives: Partial<Record<'kana' | 'kanji' | 'vocab', AttemptArchive>>;
  words: [id: string, attempts: number, correct: number, lastSeen: string, reading: number, meaning: number, listening: number, typing: number][];
  exams: (Omit<ExamAttemptRecord, 'id' | 'mode' | 'answers'> & { mode: string | null; answers: [question: string, option: string, correct: Flag][] })[];
  sessions: [module: string, startedAt: string, endedAt: string, items: number, correct: number][];
  path: [step: string, best: number | null, completedAt: string | null, testedOut: Flag, ...card: CardFields | [null, null, number, number]][];
  cards: [id: string, ...card: CardFields][];
  days: [day: string, answers: number][];
}

export function progressOf(answer: AccountAnswer): Progress {
  const log = <A extends Attempt>(attempts: A[], archive: AttemptArchive | undefined): AttemptLog<A> => ({
    attempts,
    lastUpdated: attempts.at(-1)?.timestamp ?? '',
    ...(archive ? { archive } : {}),
  });
  const lessonCards: Progress['lessonCards'] = {};
  const path: Progress['path'] = {};
  for (const [id, best, completedAt, testedOut, box, due, seen, lapses] of answer.path) {
    path[id] = { ...(best === null ? {} : { bestScore: best }), ...(completedAt ? { completedAt } : {}), ...(testedOut ? { testedOut: true } : {}) };
    if (box !== null && due !== null) lessonCards[id] = { box, due, seen, lapses };
  }
  // What a mode or a group is called is the app's own word, stored as it was sent.
  return {
    kana: log(
      answer.kana.map(([kanaId, correct, timestamp, skipped, mode, group]) => ({
        kanaId, correct: correct === 1, timestamp, ...(skipped ? { skipped: true } : {}), ...(mode ? { mode } : {}), ...(group ? { group } : {}),
      }) as KanaAttemptRecord),
      answer.archives.kana,
    ),
    kanji: log(
      answer.kanji.map(([kanjiId, correct, timestamp, skipped, mode, jlptLevel]) => ({
        kanjiId, correct: correct === 1, timestamp, ...(skipped ? { skipped: true } : {}), ...(mode ? { mode } : {}), ...(jlptLevel ? { jlptLevel } : {}),
      }) as KanjiAttemptRecord),
      answer.archives.kanji,
    ),
    vocab: log(answer.vocab.map(([vocabId, correct, timestamp]) => ({ vocabId, correct: correct === 1, timestamp })), answer.archives.vocab),
    words: Object.fromEntries(
      answer.words.map(([wordId, attempts, correct, lastSeen, reading, meaning, listening, typing]) => [
        wordId,
        { wordId, attempts, correct, lastSeen, weakReasons: { reading, meaning, listening, typing } },
      ]),
    ),
    exams: answer.exams.map(({ mode, answers, ...exam }) => ({
      id: `${exam.examSlug}:${exam.startedAt}`,
      ...exam,
      ...(mode ? { mode: mode as ExamAttemptRecord['mode'] } : {}),
      answers: answers.map(([questionId, selectedOptionId, isCorrect]) => ({ questionId, selectedOptionId, isCorrect: isCorrect === 1 })),
    })),
    sessions: answer.sessions.map(([module, startedAt, endedAt, itemsCount, correctCount]) => ({
      id: `${module}:${startedAt}`, module: module as StudySessionRecord['module'], startedAt, endedAt, itemsCount, correctCount,
    })),
    path,
    lessonCards,
    cards: Object.fromEntries(answer.cards.map(([id, box, due, seen, lapses]) => [id, { box, due, seen, lapses }])),
    days: Object.fromEntries(answer.days),
  };
}

// ---------- WHAT THE ACCOUNT IS MISSING ----------
/** Each record as `POST /api/account/progress` takes it, with its fields always in one order, so two can be compared. */
const encode = {
  kana: (a: KanaAttemptRecord) => ({ kanaId: a.kanaId, correct: a.correct, timestamp: a.timestamp, skipped: a.skipped, mode: a.mode, group: a.group }),
  kanji: (a: KanjiAttemptRecord) => ({ kanjiId: a.kanjiId, correct: a.correct, timestamp: a.timestamp, skipped: a.skipped, mode: a.mode, jlptLevel: a.jlptLevel }),
  vocab: (a: VocabAttemptRecord) => ({ vocabId: a.vocabId, correct: a.correct, timestamp: a.timestamp }),
  words: ({ wordId, attempts, correct, lastSeen, weakReasons: { reading, meaning, listening, typing } }: WordProgressRecord) => ({
    wordId, attempts, correct, lastSeen, weakReasons: { reading, meaning, listening, typing },
  }),
  exams: ({ examId, examSlug, startedAt, completedAt, mode, totalQuestions, correctAnswers, answers }: ExamAttemptRecord) => ({
    examId, examSlug, startedAt, completedAt, mode, totalQuestions, correctAnswers,
    answers: answers.map(({ questionId, selectedOptionId, isCorrect }) => ({ questionId, selectedOptionId, isCorrect })),
  }),
  sessions: ({ module, startedAt, endedAt, itemsCount, correctCount }: StudySessionRecord) => ({ module, startedAt, endedAt, itemsCount, correctCount }),
};

export type ChangeKind = 'archives' | 'path' | 'cards' | 'days' | 'words' | 'exams' | 'sessions' | 'vocab' | 'kana' | 'kanji';
export type Changes = Partial<Record<ChangeKind, unknown[]>>;

/** Rows that have to be sent together, and how many rows of the database they are. */
interface Bundle {
  kind: ChangeKind;
  rows: unknown[];
  size: number;
}

function changedRows<T>(kind: ChangeKind, ours: Record<string, T>, theirs: Record<string, T>, rowOf: (value: T, id: string) => object, sizeOf: (value: T) => number = () => 1): Bundle[] {
  return Object.entries(ours).flatMap(([id, value]) => {
    const row = rowOf(value, id);
    if (Object.hasOwn(theirs, id) && JSON.stringify(rowOf(theirs[id], id)) === JSON.stringify(row)) return [];
    return [{ kind, rows: [row], size: sizeOf(value) }];
  });
}

/** Attempts the account has fewer of. Those of one item and instant go together: the account numbers them by their order. */
function newAttempts<A extends Attempt>(kind: ChangeKind, ours: AttemptLog<A>, theirs: AttemptLog<A>, idOf: (attempt: A) => string, rowOf: (attempt: A) => object): Bundle[] {
  const keyOf = (attempt: A) => `${idOf(attempt)} ${attempt.timestamp}`;
  const known = groupBy(theirs.attempts, keyOf);
  return [...groupBy(ours.attempts, keyOf)].flatMap(([key, group]) =>
    group.length > (known.get(key)?.length ?? 0) ? [{ kind, rows: group.map(rowOf), size: group.length }] : [],
  );
}

const sortedEntries = (map: object) => Object.entries(map).sort(([a], [b]) => compare(a, b));
const archiveSignature = (archive: AttemptArchive | undefined) => archive && JSON.stringify([archive.before, sortedEntries(archive.items), sortedEntries(archive.days)]);

/**
 * What `ours`, already joined with `theirs`, has and `theirs` does not, in requests of about `size` rows.
 *
 * The totals go first: with them goes the date up to which the account stops handing out single attempts.
 * If the rest is lost on the way the account counts less for a while, and never an answer twice.
 */
export function changesSince(ours: Progress, theirs: Progress, size: number): Changes[] {
  const bundles: Bundle[] = [];
  for (const module of ['kana', 'kanji', 'vocab'] as const) {
    const { archive } = ours[module];
    if (archive && archiveSignature(archive) !== archiveSignature(theirs[module].archive)) bundles.push({ kind: 'archives', rows: [{ module, ...archive }], size: 1 });
  }
  const step = (progress: Progress) => (_: unknown, stepId: string) => {
    const { bestScore, completedAt, testedOut } = progress.path[stepId] ?? {};
    const card = progress.lessonCards[stepId];
    return { stepId, bestScore, completedAt, testedOut, review: card && cardOf(card) };
  };
  const steps = (progress: Progress): Record<string, object> =>
    Object.fromEntries([...Object.keys(progress.path), ...Object.keys(progress.lessonCards)].map(id => [id, step(progress)(null, id)]));

  bundles.push(
    ...changedRows('path', steps(ours), steps(theirs), row => row),
    ...changedRows('cards', ours.cards, theirs.cards, (card, cardId) => ({ cardId, ...cardOf(card) })),
    ...changedRows('days', ours.days, theirs.days, (answers, day) => ({ day, answers })),
    ...changedRows('words', ours.words, theirs.words, encode.words),
    ...changedRows('exams', byKey(ours.exams, examKey), byKey(theirs.exams, examKey), encode.exams, exam => 1 + exam.answers.length),
    ...changedRows('sessions', byKey(ours.sessions, sessionKey), byKey(theirs.sessions, sessionKey), encode.sessions),
    ...newAttempts('vocab', ours.vocab, theirs.vocab, vocabIdOf, encode.vocab),
    ...newAttempts('kana', ours.kana, theirs.kana, kanaIdOf, encode.kana),
    ...newAttempts('kanji', ours.kanji, theirs.kanji, kanjiIdOf, encode.kanji),
  );

  const requests: Changes[] = [];
  let left = 0;
  for (const bundle of bundles) {
    if (requests.length === 0 || bundle.size > left) {
      requests.push({});
      left = size;
    }
    (requests[requests.length - 1][bundle.kind] ??= []).push(...bundle.rows);
    left -= bundle.size;
  }
  return requests;
}

const cardOf = ({ box, due, seen, lapses }: ReviewCard): ReviewCard => ({ box, due, seen, lapses });
