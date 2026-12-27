import { INTERVAL_DAYS, addDays, dateKey, dueCards, type ReviewCard } from './leitner.ts';

/**
 * The lessons of the path that come back days later, one question each. Pure functions, no storage
 * (lessons.local.ts keeps them): a lesson passed today comes back tomorrow, then after 3, 7, 16 and 35
 * days while the answers are right, and the next day after a wrong one.
 */

/** Questions a day, however many lessons are due. */
export const LETTER_LIMIT = 3;

/** What was done with today's letter. Another day's says nothing about this one. */
export interface LetterDay {
  /** Local date (YYYY-MM-DD). */
  date: string;
  /** Step ids answered that day, in order. */
  answered: string[];
  /** "Hoje não". */
  skipped?: boolean;
}

export interface LessonReviews {
  /** By step id. */
  cards: Record<string, ReviewCard>;
  day?: LetterDay;
}

export interface PassedLesson {
  id: string;
  /** ISO date and time of the first pass. */
  completedAt: string;
}

/**
 * The cards with one more for each lesson that has none, due from the day after it was passed. No day takes
 * more than LETTER_LIMIT of them, so whoever passed 40 lessons before this existed gets them over two weeks,
 * oldest first. The same object when there is nothing to add.
 */
export function withPassedLessons(cards: Record<string, ReviewCard>, passed: readonly PassedLesson[], today: string): Record<string, ReviewCard> {
  const missing = passed.filter(({ id }) => !cards[id]).sort((a, b) => a.completedAt.localeCompare(b.completedAt));
  if (missing.length === 0) return cards;
  const perDay = new Map<string, number>();
  const take = (day: string) => perDay.set(day, (perDay.get(day) ?? 0) + 1);
  const notBefore = (day: string) => (day < today ? today : day);
  for (const { due } of Object.values(cards)) take(notBefore(due));
  const all = { ...cards };
  for (const { id, completedAt } of missing) {
    const passedOn = dateKey(new Date(completedAt));
    // A pass dated after today was written with the clock ahead.
    let day = notBefore(addDays(passedOn > today ? today : passedOn, INTERVAL_DAYS[1]));
    while ((perDay.get(day) ?? 0) >= LETTER_LIMIT) day = addDays(day, 1);
    take(day);
    all[id] = { box: 1, due: day, seen: 0, lapses: 0 };
  }
  return all;
}

/** A due date further than its box allows was written with the clock ahead: that lesson is due now. */
function mendDue(card: ReviewCard, count: number, today: string): ReviewCard {
  const furthest = addDays(today, INTERVAL_DAYS[card.box] + (card.seen ? 0 : count));
  return card.due > furthest ? { ...card, due: today } : card;
}

/** Today's letter: the lessons still to answer, oldest first. Empty when it was put off, or when the day's limit is reached. */
export function todaysLetter({ cards, day }: LessonReviews, ids: readonly string[], today: string): string[] {
  const ofToday = day?.date === today ? day : undefined;
  const left = LETTER_LIMIT - (ofToday?.answered.length ?? 0);
  if (ofToday?.skipped || left <= 0) return [];
  const count = Object.keys(cards).length;
  const mended = Object.fromEntries(Object.entries(cards).map(([id, card]) => [id, mendDue(card, count, today)]));
  return dueCards(mended, ids.filter(id => !ofToday?.answered.includes(id)), today).slice(0, left);
}
