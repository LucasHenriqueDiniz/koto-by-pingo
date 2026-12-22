import { useEffect, useRef, useState } from 'react';
import { examSteps, gradeRun } from '../services/exams/examRun';
import { followExamInProgress, getExamInProgress, removeExamInProgress, saveExamInProgress, saveExamTime } from '../services/exams/inProgress.local';
import { saveExamAttempt } from '../services/progress/progress.local';
import type { ExamAttemptRecord, ExamInProgress } from '../services/progress/progress.types';
import type { Exam, ExamMode } from '../types/exams';
import { generateId } from '../utils/scoring';

interface FinishedExam {
  run: ExamInProgress;
  attempt: ExamAttemptRecord;
  /** False when the browser had no room for the result: it is on screen, and not in the history. */
  isSaved: boolean;
}

/**
 * One mock exam from its start to its result. It is stored on every answer and every change of question,
 * and the clock also when the page goes away: a phone may kill the page, and then no clean-up runs.
 */
export function useExamRun(exam: Exam) {
  const [run, setRun] = useState<ExamInProgress | null>(null);
  const [isStored, setIsStored] = useState(false);
  const [finished, setFinished] = useState<FinishedExam | null>(null);
  // The run for what happens outside a render: the clock's tick and the page going away.
  const latest = useRef<ExamInProgress | null>(null);

  const show = (next: ExamInProgress | null) => {
    latest.current = next;
    setRun(next);
  };

  const showStored = (stored: ReturnType<typeof saveExamInProgress>) => {
    show(stored.run);
    setIsStored(stored.isStored);
  };

  const save = (next: ExamInProgress) => showStored(saveExamInProgress(exam, next));

  const isRunning = run !== null;
  const isTimed = run?.mode === 'timed';

  useEffect(() => {
    if (!isTimed) return;
    const tick = setInterval(() => {
      if (latest.current) show({ ...latest.current, seconds: latest.current.seconds + 1 });
    }, 1000);
    return () => clearInterval(tick);
  }, [isTimed]);

  useEffect(() => {
    if (!isRunning) return;
    const saveTime = () => {
      if (latest.current) saveExamTime(exam, latest.current);
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') saveTime();
    };
    // Another tab wrote: the same exam may be open there.
    const onStorage = () => {
      if (latest.current) showStored(followExamInProgress(exam, latest.current));
    };
    window.addEventListener('storage', onStorage);
    window.addEventListener('pagehide', saveTime);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('pagehide', saveTime);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      // The Back button lands here.
      saveTime();
    };
  }, [isRunning, exam]);

  /** Puts the result in the history. When it does not fit, the run stays, to be finished later. */
  const saveResult = ({ run, attempt }: Pick<FinishedExam, 'run' | 'attempt'>): boolean => {
    if (!saveExamAttempt(attempt)) return false;
    removeExamInProgress(exam, run);
    return true;
  };

  const retrySave = () => {
    if (finished) setFinished({ ...finished, isSaved: saveResult(finished) });
  };

  const closeResult = () => setFinished(null);

  /** A new run. The one stored before stays until this one has an answer. */
  const start = (mode: ExamMode) => {
    if (finished && !finished.isSaved) saveResult(finished);
    setFinished(null);
    setIsStored(false);
    show({ id: generateId(), mode, savedAt: '', seconds: 0, position: examSteps(exam)[0].key, answers: {} });
  };

  /** Goes on with the stored run; `shown` is the one on screen, in case another tab has just finished it. */
  const resume = (shown: ExamInProgress) => {
    const stored = getExamInProgress(exam);
    setIsStored(stored !== null);
    show(stored ?? shown);
  };

  /** The right answer shows as soon as one is picked, so the first pick is final. */
  const answer = (optionId: string) => {
    const now = latest.current;
    if (!now || now.answers[now.position]) return;
    save({ ...now, answers: { ...now.answers, [now.position]: optionId } });
  };

  const moveTo = (position: string) => {
    if (latest.current) save({ ...latest.current, position });
  };

  const leave = () => {
    if (latest.current) saveExamTime(exam, latest.current);
    show(null);
  };

  const finish = () => {
    if (!latest.current) return;
    const last = saveExamInProgress(exam, latest.current).run;
    const attempt = gradeRun(exam, last);
    // With no answer there is nothing to keep.
    const isSaved = attempt.answers.length === 0 || saveResult({ run: last, attempt });
    setFinished({ run: last, attempt, isSaved });
    show(null);
  };

  return { run, isStored, finished, start, resume, answer, moveTo, leave, finish, retrySave, closeResult };
}
