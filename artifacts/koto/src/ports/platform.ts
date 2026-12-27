import type { Accounts } from './accounts';
import type { Ads } from './ads';
import type { Reminders } from './reminders';
import type { Speech } from './speech';

/**
 * Every port the app reaches the platform through. The composition roots build one each:
 * main.tsx for the site, main.android.tsx for the Android app, entry-server.tsx for the prerender.
 */
export interface Platform {
  accounts: Accounts;
  ads: Ads;
  reminders: Reminders;
  speech: Speech;
  /**
   * Whether `/` is the landing page, which presents Koto to a visitor. Someone who installed the
   * app is past that, so there `/` is the study home.
   */
  hasLanding: boolean;
  /**
   * Whether this is the installed app rather than the site. The app has no footer, so the pages the footer leads to
   * are on the home and in the settings, and its privacy page is its own.
   */
  isApp: boolean;
}
