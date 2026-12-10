import { createRoot } from "react-dom/client";
import { ClerkProvider } from "@clerk/react";
import App from "./App";
import { createWebAds } from "./adapters/web/ads";
import { createWebReminders } from "./adapters/web/reminders";
import { createWebSpeech } from "./adapters/web/speech";
import { PlatformProvider } from "./contexts/PlatformContext";
import type { Platform } from "./ports/platform";
import "./index.css";

// Composition root: the only place that knows which adapters exist. The Android build
// (plan play-app, slice 3) adds its set here, picked by Capacitor.isNativePlatform().
const platform: Platform = {
  ads: createWebAds({ showPlaceholders: import.meta.env.DEV }),
  reminders: createWebReminders(),
  speech: createWebSpeech(window.speechSynthesis),
};

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  throw new Error("Missing VITE_CLERK_PUBLISHABLE_KEY");
}

createRoot(document.getElementById("root")!).render(
  <ClerkProvider publishableKey={PUBLISHABLE_KEY} afterSignOutUrl="/">
    <PlatformProvider platform={platform}>
      <App />
    </PlatformProvider>
  </ClerkProvider>,
);
