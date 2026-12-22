import { storageGet } from '../../utils/storage';
import { REVIEW_CARDS_KEY, recordStudy, saveProgress } from '../progress/progress.storage';
import type { ReviewCard } from './leitner';
import type { JlptListLevel } from '../../types/jlpt';

/**
 * `koto:review_cards`: the spaced-review state of every card the learner has started, by card id.
 * Ids are `w:<level>:<word id>` for a word of a JLPT list and `k:<kanji>` for a kanji. A word id is a
 * JMdict entry number, and a few entries are on two lists with different readings (開く あく on N5,
 * 空く あく on N4), so word cards carry the level. Local only: the account sync does not carry it yet.
 */
const KEY = REVIEW_CARDS_KEY;

export function wordCardId(level: JlptListLevel, wordId: string): string {
  return `w:${level}:${wordId}`;
}

export function kanjiCardId(character: string): string {
  return `k:${character}`;
}

export function getReviewCards(): Record<string, ReviewCard> {
  return storageGet<Record<string, ReviewCard>>(KEY) ?? {};
}

/** Writes the cards just answered over the stored ones, other cards are kept, and counts the answers in today's study. */
export function saveReviewCards(updates: Record<string, ReviewCard>): void {
  if (saveProgress(KEY, { ...getReviewCards(), ...updates })) recordStudy(Object.keys(updates).length);
}
