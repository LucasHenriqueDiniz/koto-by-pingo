import { createRoot } from "react-dom/client";
import { ClerkProvider } from "@clerk/react";
import App from "./App";
import { createWebAccounts } from "./adapters/web/accounts";
import { createWebAds } from "./adapters/web/ads";
import { createWebReminders } from "./adapters/web/reminders";
import { createWebSpeech } from "./adapters/web/speech";
import { LocaleProvider } from "./contexts/LocaleContext";
import { PlatformProvider } from "./contexts/PlatformContext";
import { getSettings } from "./services/settings/settings.local";
import { pickLocale } from "./strings/locale";
import type { Platform } from "./ports/platform";
import "./fonts.web.css";
import "./index.css";

// Composition root of the site. The Android app has its own, main.android.tsx, so neither bundle
// carries the other's adapters.
const platform: Platform = {
  accounts: createWebAccounts(),
  ads: createWebAds({ showPlaceholders: import.meta.env.DEV }),
  reminders: createWebReminders(),
  speech: createWebSpeech(window.speechSynthesis),
  hasLanding: true,
};

// The interface language. createRoot below replaces the prerendered pt-BR markup instead of
// hydrating it, so rendering English from the first frame cannot cause a hydration mismatch.
const deviceLanguages = navigator.languages?.length ? navigator.languages : [navigator.language];
const initialLocale = pickLocale(getSettings().language, deviceLanguages);

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  throw new Error("Missing VITE_CLERK_PUBLISHABLE_KEY");
}

createRoot(document.getElementById("root")!).render(
  <ClerkProvider publishableKey={PUBLISHABLE_KEY} afterSignOutUrl="/">
    <PlatformProvider platform={platform}>
      <LocaleProvider initialLocale={initialLocale} deviceLanguages={deviceLanguages}>
        <App />
      </LocaleProvider>
    </PlatformProvider>
  </ClerkProvider>,
);
