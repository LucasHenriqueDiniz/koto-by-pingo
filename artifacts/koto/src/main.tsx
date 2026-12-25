import { createRoot } from "react-dom/client";
import App from "./App";
import { withVoices } from "./adapters/recorded/withVoices";
import { createWebAccounts, WebAccountsProvider } from "./adapters/web/accounts";
import { createWebAds } from "./adapters/web/ads";
import { createWebReminders } from "./adapters/web/reminders";
import { createWebSpeech } from "./adapters/web/speech";
import { LocaleProvider } from "./contexts/LocaleContext";
import { PlatformProvider } from "./contexts/PlatformContext";
import { isJlptListLevel, loadJlptList } from "./data/jlptLists";
import { isPathRoute, loadPathPages } from "./pages/PathRoutes";
import { getSettings } from "./services/settings/settings.local";
import { pickLocale } from "./strings/locale";
import type { Platform } from "./ports/platform";
import "./fonts.web.css";
import "./index.css";

// The kanji of the handwriting font: a long list of slices that nothing on the first screen waits for.
void import("./fonts.kanji.css");

// Composition root of the site. The Android app has its own, main.android.tsx, so neither bundle
// carries the other's adapters.
const platform: Platform = {
  accounts: createWebAccounts(),
  ads: createWebAds({ showPlaceholders: import.meta.env.DEV }),
  reminders: createWebReminders(),
  speech: withVoices(createWebSpeech(window.speechSynthesis)),
  hasLanding: true,
};

// The interface language. createRoot below replaces the prerendered pt-BR markup instead of
// hydrating it, so rendering English from the first frame cannot cause a hydration mismatch.
const deviceLanguages = navigator.languages?.length ? navigator.languages : [navigator.language];
const initialLocale = pickLocale(getSettings().language, deviceLanguages);

/**
 * What a prerendered page shows that the bundle loads on demand: the list of a /vocabulario/jlpt/<level>
 * URL, and the pages and lessons of a /trilha one. createRoot replaces the static markup, so without
 * this the page would vanish behind "Carregando…" and come back. A failed load is left to the page,
 * which shows its own error and retry.
 */
async function loadPrerenderedData(pathname: string): Promise<void> {
  const level = /^\/vocabulario\/jlpt\/([^/]+)/.exec(pathname)?.[1];
  if (isJlptListLevel(level)) await loadJlptList(level).catch(() => undefined);
  if (isPathRoute(pathname)) await loadPathPages().catch(() => undefined);
}

void loadPrerenderedData(window.location.pathname).then(() => {
  createRoot(document.getElementById("root")!).render(
    <WebAccountsProvider locale={initialLocale}>
      <PlatformProvider platform={platform}>
        <LocaleProvider initialLocale={initialLocale} deviceLanguages={deviceLanguages}>
          <App />
        </LocaleProvider>
      </PlatformProvider>
    </WebAccountsProvider>,
  );
  // The app is about to paint: the skeleton index.html put over the invitation goes.
  requestAnimationFrame(() => delete document.documentElement.dataset.studied);
});
