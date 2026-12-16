import type { ReminderText, ReminderTime, Reminders } from '../../ports/reminders';
import { getSettings } from '../settings/settings.local';

/** The reminder's time as the value of an `<input type="time">`: "07:05". */
export function toTimeInputValue({ hour, minute }: ReminderTime): string {
  return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
}

/** Null for anything that is not a time of day: an emptied time field has the value "". */
export function fromTimeInputValue(value: string): ReminderTime | null {
  const match = /^(\d{2}):(\d{2})/.exec(value);
  if (!match) return null;
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  return hour < 24 && minute < 60 ? { hour, minute } : null;
}

/**
 * Makes the device match the saved setting, when the app starts. The two drift apart without the
 * app running: Android forgets the alarms of an app that was force-stopped, and a restored backup
 * brings the setting without the alarm. It never asks for the permission; only the switch in the
 * settings does, when the user turns it on.
 */
export async function restoreDailyReminder(reminders: Reminders, text: ReminderText): Promise<void> {
  if (!reminders.available) return;
  const { dailyReminders, dailyReminderTime } = getSettings();
  if (!dailyReminders) await reminders.cancel();
  else if ((await reminders.permission()) === 'granted') await reminders.schedule(dailyReminderTime, text);
}
