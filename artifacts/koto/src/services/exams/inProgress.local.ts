import { storageGet } from '../../utils/storage';
import { getExamAttempts } from '../progress/progress.local';
import { KEYS, saveProgress } from '../progress/progress.storage';
import type { ExamInProgress } from '../progress/progress.types';
import type { Exam } from '../../types/exams';
import { examSteps } from './examRun';

/**
 * `koto:exams_in_progress`: the mock exams left before their end, one run per exam, by exam id. A run is
 * stored from its first answer on, and only then takes the place of an older one. It goes away when its
 * result is in the history. Local only: the account sync does not carry it.
 */
const KEY = KEYS.EXAMS_IN_PROGRESS;

type Runs = Record<string, ExamInProgress>;

interface StoredRun {
  run: ExamInProgress;
  isStored: boolean;
}

function getRuns(): Runs {
  return storageGet<Runs>(KEY) ?? {};
}

function isFinished(run: ExamInProgress): boolean {
  return getExamAttempts().some(attempt => attempt.id === run.id);
}

/** The exam's unfinished run, or null when it has none. */
export function getExamInProgress(exam: Exam): ExamInProgress | null {
  const stored = getRuns()[exam.id];
  if (!stored || isFinished(stored)) return null;
  // The exam may have changed since: what is no longer in it is left out.
  const steps = examSteps(exam);
  const answers: ExamInProgress['answers'] = {};
  for (const { key, question } of steps) {
    const optionId = stored.answers[key];
    if (question.options.some(option => option.id === optionId)) answers[key] = optionId;
  }
  if (Object.keys(answers).length === 0) return null;
  const isPositionThere = steps.some(step => step.key === stored.position);
  const position = isPositionThere ? stored.position : (steps.find(step => !answers[step.key]) ?? steps[0]).key;
  return { ...stored, answers, position };
}

/**
 * The run with what another tab has stored of it since, and whether all of it is stored. Of two answers to a
 * question, the one stored first stays: the right one shows as soon as an option is picked.
 */
export function followExamInProgress(exam: Exam, run: ExamInProgress): StoredRun {
  const stored = getExamInProgress(exam);
  if (stored?.id !== run.id) return { run, isStored: false };
  const answers = { ...run.answers, ...stored.answers };
  return {
    run: { ...run, answers, savedAt: stored.savedAt, seconds: Math.max(stored.seconds, run.seconds) },
    isStored: Object.keys(answers).length === Object.keys(stored.answers).length,
  };
}

/** Stores the run, with what another tab has stored of it, unless nothing was answered yet or that tab has finished it. */
export function saveExamInProgress(exam: Exam, run: ExamInProgress): StoredRun {
  const { run: merged } = followExamInProgress(exam, run);
  if (Object.keys(merged.answers).length === 0 || isFinished(run)) return { run: merged, isStored: false };
  const saved = { ...merged, savedAt: new Date().toISOString() };
  return saveProgress(KEY, { ...getRuns(), [exam.id]: saved }) ? { run: saved, isStored: true } : { run: merged, isStored: false };
}

/** Stores only the time on the clock, for when the page goes away. Does nothing when another tab went on with the exam. */
export function saveExamTime(exam: Exam, run: ExamInProgress): void {
  const runs = getRuns();
  const stored = runs[exam.id];
  if (!stored || stored.id !== run.id || stored.savedAt !== run.savedAt || stored.seconds === run.seconds) return;
  saveProgress(KEY, { ...runs, [exam.id]: { ...stored, seconds: run.seconds } });
}

/** Forgets the run. Another run of the same exam stays. */
export function removeExamInProgress(exam: Exam, run: ExamInProgress): void {
  const { [exam.id]: stored, ...others } = getRuns();
  if (stored?.id === run.id) saveProgress(KEY, others);
}
