import { createRoot } from 'react-dom/client';
import { App as CapacitorApp } from '@capacitor/app';
import App from './App';
import { navigate } from 'wouter/use-browser-location';
import { createAndroidAccounts } from './adapters/android/accounts';
import { createAndroidReminders } from './adapters/android/reminders';
import { createAndroidSpeech } from './adapters/android/speech';
import { createWebAds } from './adapters/web/ads';
import { LocaleProvider } from './contexts/LocaleContext';
import { PlatformProvider } from './contexts/PlatformContext';
import { restoreDailyReminder } from './services/reminders/dailyReminder';
import { getSettings } from './services/settings/settings.local';
import { catalogues } from './strings';
import { pickLocale } from './strings/locale';
import type { Platform } from './ports/platform';
// The site's fonts (fonts.web.css), bundled: the app has to open with no network. Nunito, the
// interface font, is self-hosted in public/fonts and declared in index.css, so it is bundled already.
import '@fontsource-variable/noto-sans-jp/wght.css';
import '@fontsource-variable/material-symbols-outlined/fill.css';
import './index.css';

// Composition root of the Android app. `vite build --mode android` starts here instead of main.tsx
// (scripts/vite-android-shell.ts), which keeps Clerk and AdSense out of the APK.
const platform: Platform = {
  accounts: createAndroidAccounts(),
  // No ads yet: the web adapter does nothing. Slice 4 of plan play-app brings the Android one.
  ads: createWebAds({ showPlaceholders: false }),
  // A tap on the reminder opens the kana trainer, the shortest way into a drill.
  reminders: createAndroidReminders({ onOpen: () => navigate('/kana/treinar') }),
  speech: createAndroidSpeech(),
  hasLanding: false,
};

const deviceLanguages = navigator.languages?.length ? navigator.languages : [navigator.language];
const initialLocale = pickLocale(getSettings().language, deviceLanguages);

void restoreDailyReminder(platform.reminders, catalogues[initialLocale].app.reminder).catch(error =>
  console.error('could not restore the daily reminder', error),
);

// Without this, the back button on the first screen does nothing at all.
void CapacitorApp.addListener('backButton', ({ canGoBack }) => {
  if (canGoBack) window.history.back();
  else void CapacitorApp.minimizeApp();
});

createRoot(document.getElementById('root')!).render(
  <PlatformProvider platform={platform}>
    <LocaleProvider initialLocale={initialLocale} deviceLanguages={deviceLanguages}>
      <App />
    </LocaleProvider>
  </PlatformProvider>,
);
