import { createRoot } from "react-dom/client";
import { ClerkProvider } from "@clerk/react";
import App from "./App";
import { createWebAds } from "./adapters/web/ads";
import { createWebReminders } from "./adapters/web/reminders";
import { createWebSpeech } from "./adapters/web/speech";
import { LocaleProvider } from "./contexts/LocaleContext";
import { PlatformProvider } from "./contexts/PlatformContext";
import { isPathRoute, loadPathPages } from "./pages/PathRoutes";
import { getSettings } from "./services/settings/settings.local";
import { pickLocale } from "./strings/locale";
import type { Platform } from "./ports/platform";
import "./index.css";

// Composition root: the only place that knows which adapters exist. The Android build
// (plan play-app, slice 3) adds its set here, picked by Capacitor.isNativePlatform().
const platform: Platform = {
  ads: createWebAds({ showPlaceholders: import.meta.env.DEV }),
  reminders: createWebReminders(),
  speech: createWebSpeech(window.speechSynthesis),
};

// The interface language. createRoot below replaces the prerendered pt-BR markup instead of
// hydrating it, so rendering English from the first frame cannot cause a hydration mismatch.
const deviceLanguages = navigator.languages?.length ? navigator.languages : [navigator.language];
const initialLocale = pickLocale(getSettings().language, deviceLanguages);

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  throw new Error("Missing VITE_CLERK_PUBLISHABLE_KEY");
}

/**
 * Code a prerendered page shows that the bundle loads on demand. createRoot replaces the static
 * markup, so without this a /trilha page would flash a loading line before its content came back.
 * A failed load is left to the page, which shows its own error and retry.
 */
async function loadPrerenderedData(pathname: string): Promise<void> {
  if (isPathRoute(pathname)) await loadPathPages().catch(() => undefined);
}

void loadPrerenderedData(window.location.pathname).then(() => {
  createRoot(document.getElementById("root")!).render(
    <ClerkProvider publishableKey={PUBLISHABLE_KEY} afterSignOutUrl="/">
      <PlatformProvider platform={platform}>
        <LocaleProvider initialLocale={initialLocale} deviceLanguages={deviceLanguages}>
          <App />
        </LocaleProvider>
      </PlatformProvider>
    </ClerkProvider>,
  );
});
