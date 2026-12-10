import type { Ads } from './ads';
import type { Reminders } from './reminders';
import type { Speech } from './speech';

/** Every port the app reaches the platform through. The composition root (main.tsx) builds one. */
export interface Platform {
  ads: Ads;
  reminders: Reminders;
  speech: Speech;
}
