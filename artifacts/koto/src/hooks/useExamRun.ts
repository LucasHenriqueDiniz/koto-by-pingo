import { useEffect, useRef, useState } from 'react';
import { examSteps, gradeRun } from '../services/exams/examRun';
import { getExamInProgress, removeExamInProgress, saveExamInProgress, saveExamTime } from '../services/exams/inProgress.local';
import { saveExamAttempt } from '../services/progress/progress.local';
import type { ExamInProgress } from '../services/progress/progress.types';
import type { Exam, ExamMode } from '../types/exams';

interface FinishedExam {
  run: ExamInProgress;
  attempt: ReturnType<typeof gradeRun>;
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

  const save = (next: ExamInProgress) => {
    const saved = saveExamInProgress(exam, next);
    show(saved.run);
    setIsStored(saved.isStored);
  };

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
    window.addEventListener('pagehide', saveTime);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.removeEventListener('pagehide', saveTime);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      // The Back button lands here.
      saveTime();
    };
  }, [isRunning, exam]);

  /** A new run. The one stored before stays until this one has an answer. */
  const start = (mode: ExamMode) => {
    setFinished(null);
    setIsStored(false);
    show({ mode, startedAt: new Date().toISOString(), savedAt: '', seconds: 0, position: examSteps(exam)[0].key, answers: {} });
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
    // With no answer there is nothing to keep. And when the result did not fit, the run stays to be finished later.
    if (attempt.answers.length > 0 && saveExamAttempt(attempt)) removeExamInProgress(exam, last);
    setFinished({ run: last, attempt });
    show(null);
  };

  return { run, isStored, finished, start, resume, answer, moveTo, leave, finish };
}
