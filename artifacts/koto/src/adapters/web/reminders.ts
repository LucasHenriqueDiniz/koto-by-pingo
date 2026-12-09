import type { Reminders } from '../../ports/reminders';

/** A browser tab cannot wake the user tomorrow, so the web has no reminder. */
export function createWebReminders(): Reminders {
  return {
    schedule: async () => {},
    cancel: async () => {},
    permission: async () => 'unsupported',
  };
}
