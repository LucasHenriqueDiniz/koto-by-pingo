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
export function gradeRun(exam: Exam, run: ExamInProgress): Omit<ExamAttemptRecord, 'id'> {
  const answers = examSteps(exam).flatMap(({ key, question }) => {
    const selectedOptionId = run.answers[key];
    if (!selectedOptionId) return [];
    return [{ questionId: question.id, selectedOptionId, isCorrect: selectedOptionId === question.correctOptionId }];
  });
  const now = Date.now();
  return {
    examId: exam.id,
    examSlug: exam.slug,
    startedAt: new Date(now - run.seconds * 1000).toISOString(),
    completedAt: new Date(now).toISOString(),
    totalQuestions: answers.length,
    correctAnswers: answers.filter(answer => answer.isCorrect).length,
    answers,
  };
}
