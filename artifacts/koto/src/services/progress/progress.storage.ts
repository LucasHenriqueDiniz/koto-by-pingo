import { storageClear, storageGet, storageRemove, storageSet } from '../../utils/storage';
import { dateKey } from '../review/leitner';
import { addToDay, attemptDays, collapseSessions, countAnswered, dayOf, foldAttempts, type AttemptLog } from './history';
import type {
  ExamAttemptRecord,
  KanaAttemptRecord,
  KanjiAttemptRecord,
  StudySessionRecord,
  VocabAttemptRecord,
} from './progress.types';
import { joinProgress, type Limits, type Progress, type ResetScope } from './progress.merge';
import type { LessonReviews } from '../review/lessons';
import type { ReviewCard } from '../review/leitner';
import type { PathStepRecord } from '../../types/path';

/**
 * How progress is written: what to do when the browser has no room, how much history is kept, and the
 * record of study days. `progress.local.ts` is the API the app uses.
 *
 * Two rules hold everywhere here. Another tab may be open on an older version of the app: it reads an
 * object, changes the part it knows and writes the whole object back, so formats only gain optional
 * fields and nothing assumes a clean-up ran once and for all. And whatever is taken out of a key is
 * replaced by its totals in the same `setItem`, so stopping halfway cannot lose anything.
 */

export const KEYS = {
  KANA: 'kana_progress',
  KANJI: 'kanji_progress',
  VOCAB: 'vocab_progress',
  WORD_PROGRESS: 'word_progress',
  EXAMS: 'exam_attempts',
  EXAMS_IN_PROGRESS: 'exams_in_progress',
  SESSIONS: 'sessions',
  STUDY_DAYS: 'study_days',
  TRACING: 'tracing_practice',
  REMOTE_SYNC: 'remote_sync',
  ACCOUNT: 'account_sync',
  RESETS: 'account_resets',
  PATH: 'path_progress',
} as const;

/** The JLPT lists' cards, kept by services/review/review.local.ts. A kanji's id starts with `k:`. */
export const REVIEW_CARDS_KEY = 'review_cards';
/** When each lesson of the path comes back, kept by services/review/lessons.local.ts. */
export const LESSON_REVIEW_KEY = 'lesson_review';

/**
 * The browser gives the site about 5 million characters. An attempt takes about 115 and a session about
 * 150, so the three histories and the sessions stop growing near 2 million.
 */
const KEEP: Limits = { attempts: 5_000, sessions: 2_000 };
/** What they come down to when a write does not fit. */
const KEEP_WHEN_FULL: Limits = { attempts: 1_000, sessions: 500 };

// ---------- WRITING ----------
let onNotSaved: (() => void) | undefined;
let warned = false;

/** Calls `listener` the first time in this visit that progress could not be saved. Returns the way to stop. */
export function onProgressNotSaved(listener: () => void): () => void {
  onNotSaved = listener;
  return () => {
    if (onNotSaved === listener) onNotSaved = undefined;
  };
}

/** `joined`: progress of another device came from the account. */
type Change = 'saved' | 'erased' | 'joined';
const changeListeners = new Set<(change: Change) => void>();

/** Calls `listener` each time progress is stored or erased in this tab. Returns the way to stop. */
export function onProgressChange(listener: (change: Change) => void): () => void {
  changeListeners.add(listener);
  return () => {
    changeListeners.delete(listener);
  };
}

function tell(change: Change): void {
  for (const listener of changeListeners) listener(change);
}

function saved(): true {
  tell('saved');
  return true;
}

/** Erases everything. The request for the account, when there is one to erase too, is stored first and stays. */
export function eraseProgress(): void {
  rememberReset('all');
  storageClear([KEYS.ACCOUNT, KEYS.RESETS]);
  // Signed out, this device forgets the account; signing in brings back what the account has.
  if (!signedInUser) storageRemove(KEYS.ACCOUNT);
  tell('erased');
}

/**
 * Writes what `build` returns. When it does not fit, makes room and tries a smaller one; then it warns.
 * Says whether it was stored.
 */
function save(key: string, build: (keep: Limits) => unknown): boolean {
  if (storageSet(key, build(KEEP))) return saved();
  makeRoom();
  if (storageSet(key, build(KEEP_WHEN_FULL))) return saved();
  if (!warned && onNotSaved) {
    warned = true;
    onNotSaved();
  }
  return false;
}

export function saveProgress(key: string, value: unknown): boolean {
  return save(key, () => value);
}

/** Shrinks the stored history. Each step stands on its own, so stopping between two loses nothing. */
function makeRoom(): void {
  rewriteSessions(collapseSessions);
  rewriteLog(KANA_LOG);
  rewriteLog(VOCAB_LOG);
  keepingStudyDays(() => rewriteLog(KANJI_LOG));
  rewriteSessions(sessions => capSessions(sessions, KEEP_WHEN_FULL.sessions));
}

/**
 * The first study days tell the kanji drills from the JLPT rounds by the kanji attempts, so they are stored
 * before those attempts go. When they do not fit, what `shrink` takes away makes the room.
 */
export function keepingStudyDays(shrink: () => void): void {
  const days = getRecordedDays();
  const stored = ensureStudyDays();
  shrink();
  if (!stored) storageSet(KEYS.STUDY_DAYS, days);
}

function rewriteLog<A extends LoggedAttempt>(log: LogSpec<A>): void {
  const stored = getLog(log);
  const folded = foldAttempts(stored, KEEP_WHEN_FULL.attempts, log.idOf);
  if (folded !== stored) storageSet(log.key, folded);
}

function rewriteSessions(shrink: (sessions: StudySessionRecord[]) => StudySessionRecord[]): void {
  const stored = storageGet<StudySessionRecord[]>(KEYS.SESSIONS) ?? [];
  const shrunk = shrink(stored);
  if (shrunk.length < stored.length) storageSet(KEYS.SESSIONS, shrunk);
}

// ---------- ATTEMPTS ----------
type LoggedAttempt = KanaAttemptRecord | KanjiAttemptRecord | VocabAttemptRecord;

export interface LogSpec<A extends LoggedAttempt> {
  key: string;
  idOf: (attempt: A) => string;
}

export const KANA_LOG: LogSpec<KanaAttemptRecord> = { key: KEYS.KANA, idOf: a => a.kanaId };
export const KANJI_LOG: LogSpec<KanjiAttemptRecord> = { key: KEYS.KANJI, idOf: a => a.kanjiId };
export const VOCAB_LOG: LogSpec<VocabAttemptRecord> = { key: KEYS.VOCAB, idOf: a => a.vocabId };

export function getLog<A extends LoggedAttempt>(log: LogSpec<A>): AttemptLog<A> {
  return storageGet<AttemptLog<A>>(log.key) ?? { attempts: [], lastUpdated: '' };
}

export function addAttempt<A extends LoggedAttempt>(log: LogSpec<A>, attempt: A): void {
  const stored = getLog(log);
  stored.attempts.push(attempt);
  stored.lastUpdated = attempt.timestamp;
  save(log.key, keep => {
    // The first study days tell a kanji drill from a JLPT round by its attempts, so they are stored first.
    if (log.key === KEYS.KANJI && stored.attempts.length > keep.attempts && !ensureStudyDays()) return stored;
    return foldAttempts(stored, keep.attempts, log.idOf);
  });
}

// ---------- SESSIONS ----------
export function getSessions(): StudySessionRecord[] {
  return collapseSessions(storageGet<StudySessionRecord[]>(KEYS.SESSIONS) ?? []);
}

export function saveSessions(sessions: StudySessionRecord[]): void {
  save(KEYS.SESSIONS, keep => capSessions(sessions, keep.sessions));
}

/** The most recent sessions. No screen shows them; the older ones only stop going to the account. */
function capSessions(sessions: StudySessionRecord[], keep: number): StudySessionRecord[] {
  // The first study days read the JLPT rounds from here.
  if (sessions.length <= keep || !ensureStudyDays()) return sessions;
  return sessions.slice(-keep);
}

// ---------- STUDY DAYS ----------
/** A lesson's quiz has 5 or 6 questions, and `path_progress` does not say how many. */
const LESSON_QUESTIONS = 5;

/**
 * `koto:study_days`: answers per local day of the drills that keep no dated answer, which are the
 * lesson quizzes and the JLPT lists. The attempts and the mock exams carry their own dates, and
 * `getStudyDays` adds them from there: an answer and its day are then one write, and can neither be
 * counted twice nor come apart.
 */
function getRecordedDays(): Record<string, number> {
  return storageGet<Record<string, number>>(KEYS.STUDY_DAYS) ?? daysBeforeTheRecord();
}

/** Those same drills, from what they stored before `study_days` existed. */
function daysBeforeTheRecord(): Record<string, number> {
  const days: Record<string, number> = {};
  for (const { completedAt } of Object.values(storageGet<Record<string, PathStepRecord>>(KEYS.PATH) ?? {})) {
    if (completedAt) addToDay(days, dayOf(completedAt), LESSON_QUESTIONS);
  }
  // A JLPT round of words is the only `vocabulary` session. A `kanji` one may also be a kanji drill, whose
  // answers are in the kanji history and count from there. A reset takes those answers and leaves the session,
  // so without a single kanji card, which every JLPT round leaves, it was a drill.
  const hasKanjiCards = Object.keys(storageGet<Record<string, unknown>>(REVIEW_CARDS_KEY) ?? {}).some(id => id.startsWith('k:'));
  const kanjiTimes = getLog(KANJI_LOG).attempts.map(a => a.timestamp);
  for (const { module, startedAt, endedAt, itemsCount } of getSessions()) {
    const isJlptRound =
      module === 'vocabulary' || (module === 'kanji' && hasKanjiCards && !kanjiTimes.some(time => time >= startedAt && time <= endedAt));
    if (isJlptRound) addToDay(days, dayOf(endedAt), itemsCount);
  }
  return days;
}

/** Writes the days from before the record, once. False when they are not stored yet and did not fit. */
export function ensureStudyDays(): boolean {
  return storageGet(KEYS.STUDY_DAYS) !== null || storageSet(KEYS.STUDY_DAYS, daysBeforeTheRecord());
}

/** Counts answers of a lesson quiz or a JLPT list in today's study. */
export function recordStudy(answers: number): void {
  const days = getRecordedDays();
  addToDay(days, dateKey(new Date()), answers);
  saveProgress(KEYS.STUDY_DAYS, days);
}

/** Answers per local day (YYYY-MM-DD), over every kind of practice. */
export function getStudyDays(): Record<string, number> {
  const days = { ...getRecordedDays() };
  for (const log of [attemptDays(getLog(KANA_LOG)), attemptDays(getLog(KANJI_LOG)), attemptDays(getLog(VOCAB_LOG))]) {
    for (const [day, count] of Object.entries(log)) addToDay(days, day, count);
  }
  for (const exam of storageGet<ExamAttemptRecord[]>(KEYS.EXAMS) ?? []) addToDay(days, dayOf(exam.completedAt), countAnswered(exam));
  return days;
}

// ---------- THE ACCOUNT ----------
/** `koto:account_sync`: the account this browser's progress belongs to, and where the two were last equal. */
export interface AccountLink {
  userId: string;
  /** The account's revision this device last read or wrote; -1 when it has to read again. */
  revision: number;
  /** The resets this device already knows of, as the account dates them. */
  resets: Partial<Record<ResetScope, string | null>>;
  /** What the device had when both were equal (`fingerprint`); null while something is still to be sent. */
  print: string | null;
  /** When that was, by this device's clock. */
  savedAt?: string;
}

/** `koto:account_resets`: what was erased here and the account does not know yet. */
export interface PendingReset {
  userId: string;
  scope: ResetScope;
  at: string;
}

/** Who is signed in, so a reset knows whether an account has to hear of it. Set by `progress.remote.ts`. */
let signedInUser: string | null = null;

export function setSignedInUser(userId: string | null): void {
  signedInUser = userId;
}

export function getAccountLink(): AccountLink | null {
  return storageGet<AccountLink>(KEYS.ACCOUNT);
}

export function setAccountLink(link: AccountLink): void {
  storageSet(KEYS.ACCOUNT, link);
}

/** Whose progress this browser has, when it was ever sent to an account. `unknown`: sent before December 2026, when nobody wrote down to which. */
export function progressOwner(): string | 'unknown' | null {
  const link = getAccountLink();
  if (link) return link.userId;
  const copy = storageGet<string | boolean>(KEYS.REMOTE_SYNC);
  return copy === true ? 'unknown' : copy || null;
}

/** Whether the progress here was joined with another account than `userId`'s: then it is not theirs to send. */
export function isSomeoneElses(userId: string): boolean {
  const owner = progressOwner();
  return owner !== null && owner !== 'unknown' && owner !== userId;
}

export function getPendingResets(): PendingReset[] {
  return storageGet<PendingReset[]>(KEYS.RESETS) ?? [];
}

export function removePendingReset(done: PendingReset): void {
  const left = getPendingResets().filter(r => !(r.userId === done.userId && r.scope === done.scope && r.at === done.at));
  if (left.length) storageSet(KEYS.RESETS, left);
  else storageRemove(KEYS.RESETS);
}

/** Keeps when the learner erased something, for the account to erase it too, even if the internet is down now. */
export function rememberReset(scope: ResetScope): void {
  if (!signedInUser || isSomeoneElses(signedInUser)) return;
  storageSet(KEYS.RESETS, [...getPendingResets(), { userId: signedInUser, scope, at: new Date().toISOString() }]);
}

/** This device's progress, as it is joined with the account's. */
export function readProgress(): Progress {
  return {
    kana: getLog(KANA_LOG),
    kanji: getLog(KANJI_LOG),
    vocab: getLog(VOCAB_LOG),
    words: storageGet<Progress['words']>(KEYS.WORD_PROGRESS) ?? {},
    exams: storageGet<ExamAttemptRecord[]>(KEYS.EXAMS) ?? [],
    sessions: getSessions(),
    path: storageGet<Progress['path']>(KEYS.PATH) ?? {},
    lessonCards: storageGet<LessonReviews>(LESSON_REVIEW_KEY)?.cards ?? {},
    cards: storageGet<Record<string, ReviewCard>>(REVIEW_CARDS_KEY) ?? {},
    days: getRecordedDays(),
  };
}

/** `progress` joined with another device's, cut to what a device keeps. */
export function joinWith(progress: Progress, other: Progress): Progress {
  return joinProgress(progress, other, KEEP);
}

/**
 * Replaces this device's progress. Each key is a whole of its own, so being stopped between two only leaves
 * the rest for the next time. False when the browser has no room for all of it.
 */
export function storeProgress(progress: Progress): boolean {
  const before = readProgress();
  let changed = false;
  let stored = true;
  const put = <T>(key: string, old: T, value: T, smaller?: T) => {
    if (JSON.stringify(old) === JSON.stringify(value)) return;
    changed = true;
    if (storageSet(key, value)) return;
    makeRoom();
    if (!storageSet(key, smaller ?? value)) stored = false;
  };
  const putLog = <A extends LoggedAttempt>(log: LogSpec<A>, old: AttemptLog<A>, value: AttemptLog<A>) =>
    put(log.key, old, value, foldAttempts(value, KEEP_WHEN_FULL.attempts, log.idOf));

  // First the days, always written: without the key they would be counted from the path and the sessions, which
  // may now be another device's too.
  if (JSON.stringify(before) !== JSON.stringify(progress) && !storageSet(KEYS.STUDY_DAYS, progress.days)) {
    makeRoom();
    if (!storageSet(KEYS.STUDY_DAYS, progress.days)) return false;
  }
  if (JSON.stringify(before.days) !== JSON.stringify(progress.days)) changed = true;
  put(KEYS.PATH, before.path, progress.path);
  if (JSON.stringify(before.lessonCards) !== JSON.stringify(progress.lessonCards)) {
    put(LESSON_REVIEW_KEY, {}, { ...storageGet<LessonReviews>(LESSON_REVIEW_KEY), cards: progress.lessonCards });
  }
  put(REVIEW_CARDS_KEY, before.cards, progress.cards);
  put(KEYS.WORD_PROGRESS, before.words, progress.words);
  put(KEYS.EXAMS, before.exams, progress.exams);
  putLog(KANA_LOG, before.kana, progress.kana);
  putLog(KANJI_LOG, before.kanji, progress.kanji);
  putLog(VOCAB_LOG, before.vocab, progress.vocab);
  put(KEYS.SESSIONS, before.sessions, progress.sessions, progress.sessions.slice(-KEEP_WHEN_FULL.sessions));
  if (changed) tell('joined');
  return stored;
}

/** A short text that changes when the progress does, to tell on the next visit whether anything is left to send. */
export function fingerprint(progress: Progress): string {
  const text = JSON.stringify(progress);
  let a = 0xdeadbeef;
  let b = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    a = Math.imul(a ^ code, 2654435761);
    b = Math.imul(b ^ code, 1597334677);
  }
  return `${text.length}.${(a >>> 0).toString(36)}.${(b >>> 0).toString(36)}`;
}
