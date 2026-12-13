import { useEffect, useState } from 'react';
import { loadJlptList, peekJlptList } from '../data/jlptLists';
import type { JlptListData, JlptListLevel } from '../types/jlpt';

/** A level's JLPT list: at once when it is already loaded (and always in the prerender), otherwise after its chunk arrives. */
export function useJlptList(level: JlptListLevel | undefined) {
  const [data, setData] = useState<JlptListData | undefined>(() => (level ? peekJlptList(level) : undefined));
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!level) return;
    if (data?.level === level) return;
    let cancelled = false;
    setFailed(false);
    loadJlptList(level)
      .then((loaded) => {
        if (!cancelled) setData(loaded);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
    // `data` is left out on purpose: it changes only as a result of this effect.
  }, [level, attempt]);

  const current = data?.level === level ? data : undefined;
  return { data: current, failed, retry: () => setAttempt((n) => n + 1) };
}
