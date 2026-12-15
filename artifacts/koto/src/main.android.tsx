import { createRoot } from 'react-dom/client';
import { App as CapacitorApp } from '@capacitor/app';
import App from './App';
import { createAndroidAccounts } from './adapters/android/accounts';
import { createAndroidSpeech } from './adapters/android/speech';
import { createWebAds } from './adapters/web/ads';
import { createWebReminders } from './adapters/web/reminders';
import { LocaleProvider } from './contexts/LocaleContext';
import { PlatformProvider } from './contexts/PlatformContext';
import { getSettings } from './services/settings/settings.local';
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
  // No ads and no reminder yet: the web adapters do nothing. Slices 4 and 6 of plan play-app bring
  // the Android ones.
  ads: createWebAds({ showPlaceholders: false }),
  reminders: createWebReminders(),
  speech: createAndroidSpeech(),
  hasLanding: false,
};

const deviceLanguages = navigator.languages?.length ? navigator.languages : [navigator.language];
const initialLocale = pickLocale(getSettings().language, deviceLanguages);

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
