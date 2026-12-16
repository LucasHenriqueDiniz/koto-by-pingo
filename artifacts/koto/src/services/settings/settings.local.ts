import { storageGet, storageSet } from '../../utils/storage';
import type { ReminderTime } from '../../ports/reminders';
import type { LanguagePreference } from '../../strings/locale';

/**
 * General app preferences (not to be confused with learning progress).
 * Its own domain, separate from progress.local.ts — not a parallel auth/sync service.
 */
export interface AppSettings {
  theme: 'light' | 'dark' | 'system';
  soundEffects: boolean;
  /** Whether the daily reminder is on. Only the Android app has one (ports/reminders.ts). */
  dailyReminders: boolean;
  /** When the daily reminder arrives. Kept while the reminder is off, for the next time it is on. */
  dailyReminderTime: ReminderTime;
  showRomajiEverywhere: boolean;
  dailyGoalMinutes: number;
  autoCollapseSidebarInTraining: boolean;
  /** Interface language; 'auto' follows the device (strings/locale.ts). */
  language: LanguagePreference;
}

const KEY = 'app_settings';

const DEFAULT_SETTINGS: AppSettings = {
  // Light, like the rest of the Pingo family; dark is a choice in the settings.
  theme: 'light',
  soundEffects: true,
  dailyReminders: false,
  dailyReminderTime: { hour: 19, minute: 0 },
  showRomajiEverywhere: false,
  dailyGoalMinutes: 15,
  autoCollapseSidebarInTraining: true,
  // pt-BR until the visitor picks otherwise: a crawler with an English device (Googlebot, the
  // AdSense review) must get the pt-BR page it indexes, not an English render of it.
  language: 'pt-BR',
};

export function getSettings(): AppSettings {
  return { ...DEFAULT_SETTINGS, ...(storageGet<Partial<AppSettings>>(KEY) ?? {}) };
}

export function updateSettings(patch: Partial<AppSettings>): AppSettings {
  const next = { ...getSettings(), ...patch };
  storageSet(KEY, next);
  if (patch.theme !== undefined) applyTheme(next.theme);
  return next;
}

/** Applies the theme to the document (`.dark` class). Called on app boot and when the preference changes. */
export function applyTheme(theme: AppSettings['theme'] = getSettings().theme): void {
  if (typeof document === 'undefined') return;
  const prefersDark = typeof window !== 'undefined'
    && window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  const isDark = theme === 'dark' || (theme === 'system' && prefersDark);
  document.documentElement.classList.toggle('dark', isDark);
}
