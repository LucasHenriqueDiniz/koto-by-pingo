/**
 * Spaced review with Leitner boxes. A card climbs one box per right answer and drops back to box 1 on
 * a wrong one; the box sets how many days pass before it is due again. Pure functions, no storage:
 * scripts/check-review-scheduler.mjs runs them under plain Node.
 *
 * Dates are local calendar days (YYYY-MM-DD), so a card due "tomorrow" is due after midnight where the
 * learner is, not 24 hours later.
 */

/** Days until the next review, by box. Box 0 is a card not yet answered. */
export const INTERVAL_DAYS = [0, 1, 3, 7, 16, 35, 90] as const;

export const MAX_BOX = INTERVAL_DAYS.length - 1;

/** From this box on (a week between reviews) a card counts as learned. */
export const LEARNED_BOX = 3;

/** How many unseen cards "learn new" introduces at once. */
export const NEW_BATCH = 10;

export interface ReviewCard {
  /** 0 to MAX_BOX. */
  box: number;
  /** Local date (YYYY-MM-DD) from which the card is due. */
  due: string;
  /** Times the card was answered. */
  seen: number;
  /** Times the card was answered wrong after it had climbed past box 1. */
  lapses: number;
}

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

/** The local calendar day of `date`, as YYYY-MM-DD. */
export function dateKey(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** The day `days` after `key`, both YYYY-MM-DD. */
export function addDays(key: string, days: number): string {
  const [year, month, day] = key.split('-').map(Number);
  return dateKey(new Date(year, month - 1, day + days));
}

/** A card that has never been answered: box 0, due at once. */
export function newCard(today: string): ReviewCard {
  return { box: 0, due: today, seen: 0, lapses: 0 };
}

/**
 * The card after one answer given on `today`. Right: up one box (at most MAX_BOX), due after that box's
 * interval. Wrong: back to box 1, due tomorrow. A new card ends in box 1 either way.
 */
export function answerCard(card: ReviewCard, correct: boolean, today: string): ReviewCard {
  if (correct) {
    const box = Math.min(card.box + 1, MAX_BOX);
    return { box, due: addDays(today, INTERVAL_DAYS[box]), seen: card.seen + 1, lapses: card.lapses };
  }
  return { box: 1, due: addDays(today, INTERVAL_DAYS[1]), seen: card.seen + 1, lapses: card.lapses + (card.box > 1 ? 1 : 0) };
}

export function isDue(card: ReviewCard, today: string): boolean {
  return card.due <= today;
}

/** Ids of the cards due on `today` among `ids`, oldest due date first, then lowest box. */
export function dueCards(cards: Record<string, ReviewCard>, ids: readonly string[], today: string): string[] {
  return ids
    .filter(id => cards[id] && isDue(cards[id], today))
    .sort((a, b) => (cards[a].due === cards[b].due ? cards[a].box - cards[b].box : cards[a].due < cards[b].due ? -1 : 1));
}

/** The first `limit` of `ids` that have never been answered, in list order. */
export function unseenCards(cards: Record<string, ReviewCard>, ids: readonly string[], limit = NEW_BATCH): string[] {
  const out: string[] = [];
  for (const id of ids) {
    if (!cards[id]) out.push(id);
    if (out.length === limit) break;
  }
  return out;
}

export interface DeckStats {
  total: number;
  /** Answered at least once. */
  started: number;
  /** In box LEARNED_BOX or above. */
  learned: number;
  due: number;
}

export function deckStats(cards: Record<string, ReviewCard>, ids: readonly string[], today: string): DeckStats {
  let started = 0;
  let learned = 0;
  let due = 0;
  for (const id of ids) {
    const card = cards[id];
    if (!card) continue;
    started += 1;
    if (card.box >= LEARNED_BOX) learned += 1;
    if (isDue(card, today)) due += 1;
  }
  return { total: ids.length, started, learned, due };
}

/** How many of `ids` sit in each box, from box 1 on: how much of the deck comes back after each interval. */
export function boxCounts(cards: Record<string, ReviewCard>, ids: readonly string[]): number[] {
  const counts = INTERVAL_DAYS.slice(1).map(() => 0);
  for (const id of ids) {
    const box = cards[id]?.box ?? 0;
    if (box > 0) counts[box - 1] += 1;
  }
  return counts;
}
