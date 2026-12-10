/** A time of day, in the device's own time zone. */
export interface ReminderTime {
  hour: number;
  minute: number;
}

export type ReminderPermission = 'granted' | 'denied' | 'prompt' | 'unsupported';

/** The daily study reminder. */
export interface Reminders {
  /** Schedules the daily reminder at this time, replacing any earlier one. */
  schedule(time: ReminderTime): Promise<void>;
  /** Cancels the daily reminder. Cancelling when none is scheduled is not an error. */
  cancel(): Promise<void>;
  /** Reads whether reminders may be shown, without asking the user. */
  permission(): Promise<ReminderPermission>;
}
