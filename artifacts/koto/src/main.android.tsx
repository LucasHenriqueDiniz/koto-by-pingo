import { createRoot } from 'react-dom/client';
import { App as CapacitorApp } from '@capacitor/app';
import App from './App';
import { navigate } from 'wouter/use-browser-location';
import { createAndroidAccounts } from './adapters/android/accounts';
import { createAndroidAds, resolveBannerUnit, TEST_BANNER_UNIT } from './adapters/android/ads';
import { LevelQuestion } from './adapters/android/LevelQuestion';
import { createAndroidReminders } from './adapters/android/reminders';
import { createAndroidSpeech } from './adapters/android/speech';
import { withVoices } from './adapters/recorded/withVoices';
import { travel } from './components/scene/travel';
import { LocaleProvider } from './contexts/LocaleContext';
import { PlatformProvider } from './contexts/PlatformContext';
import { restoreDailyReminder } from './services/reminders/dailyReminder';
import { followDeviceLanguage, getSettings } from './services/settings/settings.local';
import { appCatalogues } from './strings/app';
import { pickLocale } from './strings/locale';
import type { Platform } from './ports/platform';
// The kanji, bundled: the app has to open with no network. The interface font, the icons and the
// kana are in public/fonts, declared in index.css, so they are in the app already.
import './fonts.kanji.css';
import './index.css';

// Composition root of the Android app. `vite build --mode android` starts here instead of main.tsx
// (scripts/vite-android-shell.ts), which keeps Clerk and AdSense out of the APK.

// The real banner unit comes only into the release build, from an Actions secret (docs/deploy.md).
// Every other build serves Google's test ads.
const bannerUnit = resolveBannerUnit(import.meta.env.VITE_ADMOB_BANNER_UNIT);
const ads = createAndroidAds({
  bannerUnit,
  testing: bannerUnit === TEST_BANNER_UNIT,
  testDeviceIds: (import.meta.env.VITE_ADMOB_TEST_DEVICE_IDS ?? '').split(',').filter(Boolean),
});

const platform: Platform = {
  accounts: createAndroidAccounts(),
  ads,
  // A tap on the reminder opens the kana trainer, the shortest way into a drill. Through `travel`, as the
  // router's own links go: a bare navigate keeps the scroll of the page the app was left on.
  reminders: createAndroidReminders({ onOpen: () => travel(navigate, '/kana/treinar') }),
  speech: withVoices(createAndroidSpeech()),
  hasLanding: false,
  isApp: true,
};

followDeviceLanguage();

const deviceLanguages = navigator.languages?.length ? navigator.languages : [navigator.language];
const initialLocale = pickLocale(getSettings().language, deviceLanguages);

void ads.start();

void restoreDailyReminder(platform.reminders, appCatalogues[initialLocale].app.reminder).catch(error =>
  console.error('could not restore the daily reminder', error),
);

// Without this, the back button on the first screen does nothing at all. What is open over the page closes first, as
// everywhere in Android: a dialog, a drawer and the menu of the bar all close on Esc.
void CapacitorApp.addListener('backButton', ({ canGoBack }) => {
  if (document.querySelector('[role="dialog"][data-state="open"], [role="alertdialog"][data-state="open"], details.pg-switch[open]')) {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
  } else if (canGoBack) window.history.back();
  else void CapacitorApp.minimizeApp();
});

createRoot(document.getElementById('root')!).render(
  <PlatformProvider platform={platform}>
    <LocaleProvider initialLocale={initialLocale} deviceLanguages={deviceLanguages} catalogues={appCatalogues}>
      <App>
        {/* First: the consent form and the age question wait for its answer. */}
        <LevelQuestion>
          <ads.DrillWatch />
          <ads.AgeQuestion />
        </LevelQuestion>
      </App>
    </LocaleProvider>
  </PlatformProvider>,
);
