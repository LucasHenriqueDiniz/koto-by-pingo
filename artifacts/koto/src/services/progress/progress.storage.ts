import { storageClear, storageGet, storageSet } from '../../utils/storage';
import { dateKey } from '../review/leitner';
import { addToDay, attemptDays, collapseSessions, countAnswered, dayOf, foldAttempts, type AttemptLog } from './history';
import type {
  ExamAttemptRecord,
  KanaAttemptRecord,
  KanjiAttemptRecord,
  StudySessionRecord,
  VocabAttemptRecord,
} from './progress.types';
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
  PATH: 'path_progress',
} as const;

/** The JLPT lists' cards, kept by services/review/review.local.ts. A kanji's id starts with `k:`. */
export const REVIEW_CARDS_KEY = 'review_cards';
/** When each lesson of the path comes back, kept by services/review/lessons.local.ts. */
export const LESSON_REVIEW_KEY = 'lesson_review';

interface Limits {
  /** Attempts listed one by one in each of the kana, kanji and vocabulary histories. */
  attempts: number;
  sessions: number;
}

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

type Change = 'saved' | 'erased';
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

export function eraseProgress(): void {
  storageClear();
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
