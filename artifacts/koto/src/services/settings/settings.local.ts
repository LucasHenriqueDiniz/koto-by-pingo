import { storageGet, storageSet } from '../../utils/storage';
import type { ReminderTime } from '../../ports/reminders';
import type { LanguagePreference } from '../../strings/locale';

/** The answer to the Android app's one age question, which only picks how ads are requested. */
export type AgeGroup = 'under-18' | 'adult';

/**
 * General app preferences (not to be confused with learning progress).
 * Its own domain, separate from progress.local.ts — not a parallel auth/sync service.
 */
export interface AppSettings {
  theme: 'light' | 'dark' | 'system';
  /** Who reads Japanese aloud: the id of a voice of data/voices.ts, or 'device'. Null until chosen (services/voice/voiceChoice.ts). */
  voice: string | null;
  /** Whether the daily reminder is on. Only the Android app has one (ports/reminders.ts). */
  dailyReminders: boolean;
  /** When the daily reminder arrives. Kept while the reminder is off, for the next time it is on. */
  dailyReminderTime: ReminderTime;
  /** Interface language; 'auto' follows the device (strings/locale.ts). */
  language: LanguagePreference;
  /**
   * The answer to the Android app's age question, null until given. Under 18, or no answer, gets
   * only non-personalised ads (adapters/android/ads.tsx). It never leaves the phone.
   */
  adsAgeGroup: AgeGroup | null;
  /** Whether the age question was put once already, answered or not: it is not put again. */
  adsAgeAsked: boolean;
  /** Whether the Android app put its first question once already, whether the person knows some Japanese (adapters/android/LevelQuestion.tsx). */
  levelAsked: boolean;
}

const KEY = 'app_settings';

const DEFAULT_SETTINGS: AppSettings = {
  // Light, like the rest of the Pingo family; dark is a choice in the settings.
  theme: 'light',
  voice: null,
  dailyReminders: false,
  dailyReminderTime: { hour: 19, minute: 0 },
  // pt-BR until the visitor picks otherwise: a crawler with an English device (Googlebot, the
  // AdSense review) must get the pt-BR page it indexes, not an English render of it.
  language: 'pt-BR',
  adsAgeGroup: null,
  adsAgeAsked: false,
  levelAsked: false,
};

export function getSettings(): AppSettings {
  return { ...DEFAULT_SETTINGS, ...(storageGet<Partial<AppSettings>>(KEY) ?? {}) };
}

/** For the Android app, which no crawler reads: with no language chosen, it follows the phone's. Call it before anything reads the settings. */
export function followDeviceLanguage(): void {
  DEFAULT_SETTINGS.language = 'auto';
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
