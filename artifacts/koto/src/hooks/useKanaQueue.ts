import { useState, useCallback, useRef } from 'react';
import { shuffle } from '../utils/scoring';
import { saveSession } from '../services/progress/progress.local';
import { useQuestionInView } from './useTopOf';
import type { StudySessionRecord } from '../services/progress/progress.types';

function newSession() {
  return { startedAt: new Date().toISOString(), itemsCount: 0, correctCount: 0 };
}

/**
 * Generic queue and session stats, shared by the kana and kanji training modes.
 * Does not check answers — each mode records its own result. The session is saved on every answer, as
 * one row that grows: a clean-up on the way out would not run when the tab is closed.
 */
export function useKanaQueue<T>(items: T[], module: StudySessionRecord['module'] = 'kana') {
  const [queue, setQueue] = useState<T[]>(() => shuffle([...items]));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionTotal, setSessionTotal] = useState(0);
  const [sessionSkipped, setSessionSkipped] = useState(0);
  const sessionRef = useRef(newSession());

  const current = queue[currentIndex % queue.length];
  useQuestionInView(currentIndex);

  const reset = useCallback((newItems: T[]) => {
    setQueue(shuffle([...newItems]));
    setCurrentIndex(0);
    setSessionCorrect(0);
    setSessionTotal(0);
    setSessionSkipped(0);
    sessionRef.current = newSession();
  }, []);

  const next = useCallback(() => {
    setCurrentIndex(i => i + 1);
  }, []);

  const registerResult = useCallback((correct: boolean) => {
    setSessionTotal(t => t + 1);
    if (correct) setSessionCorrect(c => c + 1);

    const session = sessionRef.current;
    session.itemsCount += 1;
    if (correct) session.correctCount += 1;
    saveSession({ module, ...session, endedAt: new Date().toISOString() });
  }, [module]);

  const registerSkip = useCallback(() => {
    setSessionSkipped(s => s + 1);
  }, []);

  return {
    queue,
    current,
    currentIndex,
    sessionCorrect,
    sessionTotal,
    sessionSkipped,
    sessionAccuracy: sessionTotal > 0 ? Math.round((sessionCorrect / sessionTotal) * 100) : 0,
    next,
    reset,
    registerResult,
    registerSkip,
  };
}
