/** A time of day, in the device's own time zone. */
export interface ReminderTime {
  hour: number;
  minute: number;
}

export type ReminderPermission = 'granted' | 'denied' | 'prompt' | 'unsupported';

/** What the reminder says, in the language the interface speaks when it is scheduled. */
export interface ReminderText {
  title: string;
  body: string;
  /** The name of the reminder among the app's notifications, in the system's settings. */
  channelName: string;
}

/** The daily study reminder. */
export interface Reminders {
  /** False where the platform has no reminder. Then the settings do not offer one. */
  available: boolean;
  /**
   * Schedules the daily reminder at this time, replacing any earlier one. Asks the user for the
   * permission to notify when that is still an open question. Resolves to the permission it ended
   * with: the reminder is scheduled only when that is 'granted'.
   */
  schedule(time: ReminderTime, text: ReminderText): Promise<ReminderPermission>;
  /** Cancels the daily reminder. Cancelling when none is scheduled is not an error. */
  cancel(): Promise<void>;
  /** Reads whether reminders may be shown, without asking the user. */
  permission(): Promise<ReminderPermission>;
}
