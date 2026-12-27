import { LocalNotifications } from '@capacitor/local-notifications';
import type { PermissionState } from '@capacitor/core';
import type { ReminderPermission, Reminders } from '../../ports/reminders';

/** The one notification this app schedules. Scheduling it again replaces it. */
const REMINDER_ID = 1;
const CHANNEL_ID = 'daily-reminder';

/** The plugin also reports "ask, explaining why": to the app that is still an open question. */
function toPermission(state: PermissionState): ReminderPermission {
  return state === 'granted' || state === 'denied' ? state : 'prompt';
}

/**
 * The daily reminder as a local notification: the phone shows it by itself, with no server.
 *
 * From Android 12 it is an inexact alarm on purpose (pitch play-app): an exact one needs the
 * SCHEDULE_EXACT_ALARM permission, and "time to practise" loses little by arriving up to an hour late.
 * The plugin declares that permission in its own manifest, so the app's AndroidManifest.xml removes
 * it. The plugin also asks for an exact alarm unless told otherwise, and without the permission that
 * opens the system's "Alarms & reminders" screen: `isExactNotification: false` keeps that away.
 *
 * Android 11 and older are the exception: there an exact alarm needs no permission, and an inexact
 * one can be most of a day late, because its window is three quarters of the time until it is due
 * (docs/plans/play-app/slice-06-reminder.md). The plugin's `checkExactNotificationSetting` answers
 * "granted" only where an exact alarm needs no asking, so it picks the kind of alarm.
 *
 * `onOpen` runs when the user taps the reminder, also when the tap is what started the app: the
 * plugin holds the event until this listener exists.
 */
export function createAndroidReminders({ onOpen }: { onOpen: () => void }): Reminders {
  void LocalNotifications.addListener('localNotificationActionPerformed', ({ notification }) => {
    if (notification.id === REMINDER_ID) onOpen();
  });

  return {
    available: true,

    async schedule(time, text) {
      let { display } = await LocalNotifications.checkPermissions();
      if (display !== 'granted') ({ display } = await LocalNotifications.requestPermissions());
      if (display !== 'granted') return toPermission(display);

      // Creating a channel that exists only updates its name, so it follows the interface language.
      await LocalNotifications.createChannel({ id: CHANNEL_ID, name: text.channelName, importance: 3 });
      const { exact_alarm } = await LocalNotifications.checkExactNotificationSetting();
      await LocalNotifications.schedule({
        notifications: [
          {
            id: REMINDER_ID,
            channelId: CHANNEL_ID,
            title: text.title,
            body: text.body,
            // Without the seconds the plugin keeps those of the moment it was scheduled.
            schedule: { on: { hour: time.hour, minute: time.minute, second: 0 }, allowWhileIdle: true },
            isExactNotification: exact_alarm === 'granted',
          },
        ],
      });
      return 'granted';
    },

    async cancel() {
      await LocalNotifications.cancel({ notifications: [{ id: REMINDER_ID }] });
    },

    async permission() {
      return toPermission((await LocalNotifications.checkPermissions()).display);
    },
  };
}
