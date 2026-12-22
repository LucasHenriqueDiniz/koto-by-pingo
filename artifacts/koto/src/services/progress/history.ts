import type { StudySessionRecord } from './progress.types';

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
