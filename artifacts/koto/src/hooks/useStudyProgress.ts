import { useState, useCallback } from 'react';
import { usePlatform } from '../contexts/PlatformContext';
import { getProgressSummary, resetAllProgress } from '../services/progress/progress.local';

export function useStudyProgress() {
  const { reminders } = usePlatform();
  const [summary, setSummary] = useState(() => getProgressSummary());

  const refresh = useCallback(() => {
    setSummary(getProgressSummary());
  }, []);

  const reset = useCallback(() => {
    resetAllProgress();
    // The reset takes the settings too, so the reminder is off again: its alarm has to go with it.
    void reminders.cancel().catch(() => undefined);
    setSummary(getProgressSummary());
  }, [reminders]);

  return { summary, refresh, reset };
}
