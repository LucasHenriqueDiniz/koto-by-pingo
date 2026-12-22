import { storageGet } from '../../utils/storage';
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

function getRuns(): Runs {
  return storageGet<Runs>(KEY) ?? {};
}

/** The exam's unfinished run, or null when it has none. */
export function getExamInProgress(exam: Exam): ExamInProgress | null {
  const stored = getRuns()[exam.id];
  if (!stored) return null;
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
 * Stores the run, unless nothing was answered yet. Returns it with the answers another tab gave to the
 * same run, which would be lost otherwise, and says whether it is stored.
 */
export function saveExamInProgress(exam: Exam, run: ExamInProgress): { run: ExamInProgress; isStored: boolean } {
  const other = getExamInProgress(exam);
  const merged: ExamInProgress =
    other?.startedAt === run.startedAt
      ? { ...run, answers: { ...other.answers, ...run.answers }, seconds: Math.max(other.seconds, run.seconds) }
      : run;
  if (Object.keys(merged.answers).length === 0) return { run: merged, isStored: false };
  const saved = { ...merged, savedAt: new Date().toISOString() };
  return saveProgress(KEY, { ...getRuns(), [exam.id]: saved }) ? { run: saved, isStored: true } : { run: merged, isStored: false };
}

/** Stores only the time on the clock, for when the page goes away. Does nothing when another tab went on with the exam. */
export function saveExamTime(exam: Exam, run: ExamInProgress): void {
  const runs = getRuns();
  const stored = runs[exam.id];
  if (!stored || stored.startedAt !== run.startedAt || stored.savedAt !== run.savedAt || stored.seconds === run.seconds) return;
  saveProgress(KEY, { ...runs, [exam.id]: { ...stored, seconds: run.seconds } });
}

/** Forgets the run. One of the same exam that was started at another time stays. */
export function removeExamInProgress(exam: Exam, run: ExamInProgress): void {
  const { [exam.id]: stored, ...others } = getRuns();
  if (stored?.startedAt === run.startedAt) saveProgress(KEY, others);
}
