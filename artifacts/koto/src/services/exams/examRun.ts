import { countQuestions } from '../../data/mockExams';
import { calcAccuracy } from '../../utils/scoring';
import { countAnswered } from '../progress/history';
import type { ExamAttemptRecord, ExamInProgress } from '../progress/progress.types';
import type { Exam, Question, Section } from '../../types/exams';

/** A question of an exam and where it is. */
export interface ExamStep {
  /** Names the question in a run's answers, by section and question so the pair stays unambiguous. */
  key: string;
  section: Section;
  question: Question;
}

/** The exam's questions in the order they are asked. */
export function examSteps(exam: Exam): ExamStep[] {
  return exam.sections.flatMap(section => section.questions.map(question => ({ key: `${section.id}/${question.id}`, section, question })));
}

/** The attempt a finished run becomes: the same record goes to the result screen and to the history. */
export function gradeRun(exam: Exam, run: ExamInProgress): ExamAttemptRecord {
  const answers = examSteps(exam).flatMap(({ key, question }) => {
    const selectedOptionId = run.answers[key];
    if (!selectedOptionId) return [];
    return [{ questionId: question.id, selectedOptionId, isCorrect: selectedOptionId === question.correctOptionId }];
  });
  const now = Date.now();
  return {
    id: run.id,
    examId: exam.id,
    examSlug: exam.slug,
    startedAt: new Date(now - run.seconds * 1000).toISOString(),
    completedAt: new Date(now).toISOString(),
    mode: run.mode,
    // In an exam a question left blank is a point lost. In a practice, a skip counts towards no metric.
    totalQuestions: run.mode === 'timed' ? countQuestions(exam) : answers.length,
    correctAnswers: answers.filter(answer => answer.isCorrect).length,
    answers,
  };
}

/** What a score is over: the whole exam, or only the questions answered. */
export type ScoreBasis = 'exam' | 'answered';

type ScoredAttempt = Pick<ExamAttemptRecord, 'mode' | 'totalQuestions' | 'correctAnswers' | 'answers'>;

/**
 * An attempt's score, 0–100, as its result screen showed it. The attempts with no mode were scored over
 * the questions answered, except those of June 2026: they counted the skipped ones.
 */
export function scoreAttempt(attempt: ScoredAttempt): { percent: number; basis: ScoreBasis } {
  const countsSkipped = attempt.mode === 'timed' || attempt.totalQuestions > countAnswered(attempt);
  return {
    percent: calcAccuracy(attempt.correctAnswers, attempt.totalQuestions),
    basis: countsSkipped ? 'exam' : 'answered',
  };
}

/** The score of each section of a finished run, over the same basis as the whole. */
export function scoreSections(exam: Exam, run: ExamInProgress): { section: Section; percent: number; hasScore: boolean }[] {
  const { basis } = scoreAttempt(gradeRun(exam, run));
  const steps = examSteps(exam);
  return exam.sections.map(section => {
    const inSection = steps.filter(step => step.section === section);
    const answered = inSection.filter(step => run.answers[step.key]);
    const correct = answered.filter(step => run.answers[step.key] === step.question.correctOptionId).length;
    return {
      section,
      percent: calcAccuracy(correct, basis === 'exam' ? inSection.length : answered.length),
      hasScore: basis === 'exam' || answered.length > 0,
    };
  });
}
