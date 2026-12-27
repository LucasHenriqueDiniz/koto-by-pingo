import { dateKey } from '../review/leitner';
import type { AttemptArchive, ExamAttemptRecord, StudySessionRecord } from './progress.types';

/**
 * The attempt history of a module, and how it is kept from growing without end. Pure functions, no
 * storage: `progress.storage.ts` decides when to fold and writes the result.
 */

interface Attempt {
  correct: boolean;
  timestamp: string;
  skipped?: boolean;
}

export interface AttemptLog<A extends Attempt> {
  attempts: A[];
  lastUpdated: string;
  archive?: AttemptArchive;
}

export interface ItemTally {
  /** Answers given; a skip is not one. */
  attempts: number;
  correct: number;
  skipped: number;
}

/** The local day (YYYY-MM-DD) of a timestamp, or undefined when it is not a date. */
export function dayOf(timestamp: string): string | undefined {
  const date = new Date(timestamp);
  return Number.isNaN(date.getTime()) ? undefined : dateKey(date);
}

export function addToDay(days: Record<string, number>, day: string | undefined, count: number): void {
  if (day) days[day] = (days[day] ?? 0) + count;
}

/** Totals per item over the whole history: the attempts still listed and the ones already folded. */
export function tallyItems<A extends Attempt>(log: AttemptLog<A>, idOf: (attempt: A) => string): Record<string, ItemTally> {
  const tally: Record<string, ItemTally> = {};
  for (const [id, [attempts, correct, skipped]] of Object.entries(log.archive?.items ?? {})) {
    tally[id] = { attempts, correct, skipped };
  }
  for (const attempt of log.attempts) {
    const item = (tally[idOf(attempt)] ??= { attempts: 0, correct: 0, skipped: 0 });
    if (attempt.skipped) {
      item.skipped += 1;
      continue;
    }
    item.attempts += 1;
    if (attempt.correct) item.correct += 1;
  }
  return tally;
}

/** Attempts per local day over the whole history, skips included. */
export function attemptDays<A extends Attempt>(log: AttemptLog<A>): Record<string, number> {
  const days = { ...log.archive?.days };
  for (const attempt of log.attempts) addToDay(days, dayOf(attempt.timestamp), 1);
  return days;
}

/** The longer of two histories of one item: more answers and skips, then more right ones. */
export function longerTally(a: AttemptArchive['items'][string], b: AttemptArchive['items'][string]): AttemptArchive['items'][string] {
  const difference = a[0] + a[2] - (b[0] + b[2]) || a[0] - b[0] || a[1] - b[1];
  return difference < 0 ? b : a;
}

/**
 * The date everything before which is in the totals; undefined when there are none. An archive written before
 * December 2026, or by a tab still open on that version, does not say: it took the first of the list.
 */
export function archiveStart<A extends Attempt>(log: AttemptLog<A>): string | undefined {
  return log.archive && (log.archive.before ?? log.attempts[0]?.timestamp ?? '');
}

/**
 * The same history with only the `keep` most recent attempts listed (more, when they share an instant); the
 * older ones become totals per item and per day. `tallyItems` and `attemptDays` answer the same before and
 * after. What is lost is the single answer: its time, its mode, and its way to the account one by one.
 */
export function foldAttempts<A extends Attempt>(log: AttemptLog<A>, keep: number, idOf: (attempt: A) => string): AttemptLog<A> {
  const excess = log.attempts.length - keep;
  if (excess <= 0) return log;
  // By time and not by place: a clock that was wrong for a while leaves them out of order.
  return foldBefore(log, log.attempts.map(a => a.timestamp).sort()[excess], idOf);
}

/** The same history with every attempt from before `before` in the totals. */
export function foldBefore<A extends Attempt>(log: AttemptLog<A>, before: string, idOf: (attempt: A) => string): AttemptLog<A> {
  const start = archiveStart(log);
  if (start !== undefined && start > before) before = start;
  const old: AttemptLog<A> = { ...log, attempts: log.attempts.filter(a => a.timestamp < before) };
  if (old.attempts.length === 0) return log;
  const items: AttemptArchive['items'] = {};
  for (const [id, t] of Object.entries(tallyItems(old, idOf))) items[id] = [t.attempts, t.correct, t.skipped];
  return { ...log, attempts: log.attempts.filter(a => a.timestamp >= before), archive: { items, days: attemptDays(old), before } };
}

/** Questions answered in a mock exam, whatever its score is over. */
export function countAnswered(attempt: Pick<ExamAttemptRecord, 'answers'>): number {
  return attempt.answers.filter(answer => answer.selectedOptionId).length;
}

/**
 * One row per session, the longest. Older versions stored one more row on every answer of a kana or kanji
 * drill, all with the same start and one item more than the last; a tab still open on one of them goes
 * on doing it.
 */
export function collapseSessions(sessions: StudySessionRecord[]): StudySessionRecord[] {
  const longest = new Map<string, StudySessionRecord>();
  for (const session of sessions) {
    const key = `${session.module} ${session.startedAt}`;
    const kept = longest.get(key);
    if (!kept || session.itemsCount > kept.itemsCount) longest.set(key, session);
  }
  return [...longest.values()];
}
