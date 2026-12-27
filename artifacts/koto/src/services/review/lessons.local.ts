import { outlineSteps } from '../../data/path/outline';
import { storageGet } from '../../utils/storage';
import { getPathProgress } from '../progress/progress.local';
import { LESSON_REVIEW_KEY, recordStudy, saveProgress } from '../progress/progress.storage';
import { INTERVAL_DAYS, answerCard, dateKey } from './leitner';
import { todaysLetter, withPassedLessons, type LessonReviews, type LetterDay } from './lessons';

/**
 * `koto:lesson_review`: when each passed lesson comes back, and what was done with today's letter. The cards
 * follow `path_progress` to the account; what was done with the letter is of this device. It never changes a lesson's score or its "done".
 */
const read = (): LessonReviews => storageGet<LessonReviews>(LESSON_REVIEW_KEY) ?? { cards: {} };

const today = () => dateKey(new Date());

/** The day's record to add to: today's, or a new one. */
const dayOf = ({ day }: LessonReviews, date: string): LetterDay => (day?.date === date ? day : { date, answered: [] });

/**
 * The step ids of today's letter, at most three, after giving a date to the lessons passed since the last
 * look. A lesson the placement test skipped has never been studied, and does not come back.
 */
export function getLetter(): string[] {
  const lessons = outlineSteps().filter(({ step }) => step.kind === 'lesson').map(({ step }) => step.id);
  const progress = getPathProgress();
  const passed = lessons.flatMap(id => {
    const { completedAt } = progress[id] ?? {};
    return completedAt ? [{ id, completedAt }] : [];
  });
  if (passed.length === 0) return [];
  const reviews = read();
  const cards = withPassedLessons(reviews.cards, passed, today());
  if (cards !== reviews.cards) saveProgress(LESSON_REVIEW_KEY, { ...reviews, cards });
  return todaysLetter({ ...reviews, cards }, passed.map(({ id }) => id), today());
}

/** Whether today's letter was put off. */
export function letterSkipped(): boolean {
  return dayOf(read(), today()).skipped === true;
}

/** How many times the lesson came back: it picks which of its questions is asked. */
export function timesReviewed(stepId: string): number {
  return read().cards[stepId]?.seen ?? 0;
}

/** Saves the answer about a lesson, counts it in today's study, and returns in how many days the lesson is back. */
export function answerLetter(stepId: string, correct: boolean): number {
  // Read again: another tab may have written since the letter was opened.
  const reviews = read();
  const date = today();
  const day = dayOf(reviews, date);
  const before = reviews.cards[stepId] ?? { box: 1, due: date, seen: 0, lapses: 0 };
  const card = day.answered.includes(stepId) ? before : answerCard(before, correct, date);
  if (card !== before) {
    const saved = saveProgress(LESSON_REVIEW_KEY, { ...reviews, cards: { ...reviews.cards, [stepId]: card }, day: { ...day, answered: [...day.answered, stepId] } });
    if (saved) recordStudy(1);
  }
  return INTERVAL_DAYS[card.box];
}

/** "Hoje não": the letter is back tomorrow, with what is due then. */
export function skipLetter(): void {
  const reviews = read();
  saveProgress(LESSON_REVIEW_KEY, { ...reviews, day: { ...dayOf(reviews, today()), skipped: true } });
}
