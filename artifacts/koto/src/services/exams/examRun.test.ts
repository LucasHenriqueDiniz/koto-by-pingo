import { describe, expect, it } from 'vitest';
import { getExamBySlug } from '../../data/mockExams';
// Stored by the version of 2026-12-22, before an attempt said its mode.
import weekOfPractice from '../../test/progress-2026-12.json';
import type { ExamAttemptRecord, ExamInProgress } from '../progress/progress.types';
import type { ExamMode } from '../../types/exams';
import { examSteps, gradeRun, scoreAttempt } from './examRun';

const exam = getExamBySlug('jlpt-n5-mini')!;
const steps = examSteps(exam);

/** A run with the first `right` questions right, the next `wrong` ones wrong and the others skipped. */
function runWith(mode: ExamMode, right: number, wrong = 0): ExamInProgress {
  const answers = steps.slice(0, right + wrong).map(({ key, question }, i) => {
    const wrongOption = question.options.find(option => option.id !== question.correctOptionId)!;
    return [key, i < right ? question.correctOptionId : wrongOption.id];
  });
  return { mode, startedAt: '2026-12-22T13:00:00.000Z', savedAt: '', seconds: 90, position: steps[0].key, answers: Object.fromEntries(answers) };
}

describe('the score of a mock exam', () => {
  it('is over every question when it is timed: 1 right and 15 skipped is not 100%', () => {
    const attempt = gradeRun(exam, runWith('timed', 1));
    expect(attempt).toMatchObject({ mode: 'timed', correctAnswers: 1, totalQuestions: 16 });
    expect(attempt.answers).toHaveLength(1);
    expect(scoreAttempt(attempt)).toEqual({ percent: 6, basis: 'exam' });
    expect(scoreAttempt(gradeRun(exam, runWith('timed', 8, 8)))).toEqual({ percent: 50, basis: 'exam' });
  });

  it('is over the answered questions in a practice, and says so', () => {
    const attempt = gradeRun(exam, runWith('practice', 1));
    expect(attempt).toMatchObject({ mode: 'practice', correctAnswers: 1, totalQuestions: 1 });
    expect(scoreAttempt(attempt)).toEqual({ percent: 100, basis: 'answered' });
    expect(scoreAttempt(gradeRun(exam, runWith('practice', 1, 3)))).toEqual({ percent: 25, basis: 'answered' });
  });

  it('stays what the learner saw in the attempts from before the mode', () => {
    const [stored] = weekOfPractice['koto:exam_attempts'] as ExamAttemptRecord[];
    expect(stored.mode).toBeUndefined();
    expect(scoreAttempt(stored)).toEqual({ percent: 0, basis: 'answered' });
    const oneRight = { totalQuestions: 1, correctAnswers: 1, answers: [{ questionId: 'n5-q1', selectedOptionId: 'b', isCorrect: true }] };
    expect(scoreAttempt(oneRight)).toEqual({ percent: 100, basis: 'answered' });
  });

  it('is over every question in the attempts of June 2026, which list the skipped ones', () => {
    const answers = Array.from({ length: 10 }, (_, i) => ({ questionId: `n5-q${i}`, selectedOptionId: i < 4 ? 'a' : '', isCorrect: i < 3 }));
    expect(scoreAttempt({ totalQuestions: 10, correctAnswers: 3, answers })).toEqual({ percent: 30, basis: 'exam' });
  });

  it('is a number in the empty attempts that older versions stored', () => {
    expect(scoreAttempt({ totalQuestions: 0, correctAnswers: 0, answers: [] }).percent).toBe(0);
  });
});
