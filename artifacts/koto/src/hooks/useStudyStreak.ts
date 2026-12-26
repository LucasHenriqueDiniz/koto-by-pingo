import { useEffect, useState } from 'react';
import { getStreak, type StudyStreak } from '../services/progress/progress.local';
import { onProgressChange } from '../services/progress/progress.storage';

/**
 * The days in a row with some practice, kept up to date as the answers are saved and when the progress is
 * erased. Null in the prerender, where there is
 * no browser to ask.
 */
export function useStudyStreak(): StudyStreak | null {
  const [streak, setStreak] = useState(() => (typeof window === 'undefined' ? null : getStreak()));
  const counted = streak?.today ?? false;

  useEffect(() => {
    let mounted = true;
    const update = () => {
      if (mounted) setStreak(getStreak());
    };
    // Once today counts, another answer changes nothing. The update comes later because a page may save while it draws.
    const stop = onProgressChange(change => {
      if (!counted || change === 'erased') queueMicrotask(update);
    });
    // A tab left open since yesterday counts again when it is back.
    const onShow = () => document.visibilityState === 'visible' && update();
    document.addEventListener('visibilitychange', onShow);
    return () => {
      mounted = false;
      stop();
      document.removeEventListener('visibilitychange', onShow);
    };
  }, [counted]);

  return streak;
}
