import { useCallback, useEffect, useRef, useState } from 'react';
import { useStrings } from '../contexts/LocaleContext';
import { usePlatform } from '../contexts/PlatformContext';
import type { ReminderPermission, ReminderTime } from '../ports/reminders';
import { getSettings, updateSettings } from '../services/settings/settings.local';

/**
 * The daily reminder, for the settings page: the saved choice, the platform's schedule and whether
 * the system lets the app notify.
 */
export function useDailyReminder() {
  const { reminders } = usePlatform();
  const text = useStrings().app.reminder;
  const [enabled, setEnabled] = useState(() => getSettings().dailyReminders);
  const [time, setTime] = useState(() => getSettings().dailyReminderTime);
  /** Null until the platform has answered. */
  const [permission, setPermission] = useState<ReminderPermission | null>(null);

  // The permission changes outside the app, in the system's settings, so it is read again whenever
  // the app comes back to the front.
  useEffect(() => {
    if (!reminders.available) return;
    const read = () => {
      if (document.visibilityState === 'visible') reminders.permission().then(setPermission, () => undefined);
    };
    read();
    document.addEventListener('visibilitychange', read);
    return () => document.removeEventListener('visibilitychange', read);
  }, [reminders]);

  /** Schedules it and records what the system answered. False when the reminder was not scheduled. */
  const schedule = useCallback(
    async (at: ReminderTime): Promise<boolean> => {
      try {
        const result = await reminders.schedule(at, text);
        setPermission(result);
        return result === 'granted';
      } catch (error) {
        console.error('could not schedule the daily reminder', error);
        return false;
      }
    },
    [reminders, text],
  );

  // The notification carries its text from when it was scheduled, so a new interface language
  // schedules it again. Not on mount: the app's start already did (restoreDailyReminder).
  const scheduledText = useRef(text);
  useEffect(() => {
    if (scheduledText.current === text) return;
    scheduledText.current = text;
    if (getSettings().dailyReminders) void schedule(getSettings().dailyReminderTime);
  }, [text, schedule]);

  /** Turning it on asks for the permission to notify; it stays off when the answer is no. */
  const toggle = async (on: boolean) => {
    if (on && !(await schedule(time))) return;
    if (!on) await reminders.cancel().catch(error => console.error('could not cancel the daily reminder', error));
    updateSettings({ dailyReminders: on });
    setEnabled(on);
  };

  const changeTime = (at: ReminderTime) => {
    updateSettings({ dailyReminderTime: at });
    setTime(at);
    if (enabled) void schedule(at);
  };

  return {
    available: reminders.available,
    enabled,
    time,
    /**
     * The system does not let the app notify: the user said no when asked, or the reminder is on and
     * the permission was taken away later.
     */
    blocked: permission === 'denied' || (enabled && permission !== null && permission !== 'granted'),
    toggle,
    changeTime,
  };
}
