---
status: doing
kanban: 86e8ab15-57db-4db1-88f7-c081c96f89f9
---

# Slice 4 — AdMob banner behind UMP consent

**Delivers**
- `src/adapters/android/ads.tsx` on `@capacitor-community/admob` 8.5;
- the UMP consent form on first start;
- banners only in the slots CLAUDE.md §4 allows, and no interstitials during drills.

**Needs**
- Slice 3.
- A Pingo Japonês app entry (the app was "Koto" until D12) and banner unit in the existing AdMob account. **The owner creates them**, as for the QI app (`QI-TEST-APP/store/ADMOB.md`).
- Google's test ad unit id for development.

**Tests**
- Fresh install with test ads: no banner before consent, a banner after it.
- No banner on any screen while a drill card is shown. Check `/kana/treinar` in every mode and `/vocabulario/treinar`.
- `adb logcat | grep -i "Ads"` shows test ads served, not real ones, in debug builds.

**Done when** a debug build on a real phone shows the consent form once, then test banners in the allowed slots only, and the release build is configured with the real unit id from an Actions secret.

**How it was built** (2026-12-16)
- One anchored adaptive banner, fixed to the bottom of the screen above the tab bar, on a band that pads the page (`index.css`, `[data-ad-band]`). A native view cannot follow the page as it scrolls, so the Android `Slot` draws nothing where the page puts it: an `<AdSlot>` on the screen asks for the banner, and its unmount lets go. On a drill route (`/kana/treinar`, `/kanji/treinar`, `/vocabulario/treinar`, `/vocabulario/jlpt/:level/estudar`, `/trilha/nivelamento`, a path step), or while a page marks a session as running (a mock exam), it asks for nothing.
- UMP first; a test build makes it act as in the EEA, so the form shows wherever the test runs. Then the age is asked once: under 18, or no answer, gets only non-personalised ads (`npa`), as Pingo ENEM does; nobody is kept out. The settings show the age and, where UMP requires it, the way back to the consent choices.
- Test builds use Google's test app id and test banner. The real ones come in only through `ADMOB_APP_ID` and `VITE_ADMOB_BANNER_UNIT` (`docs/deploy.md`).

**Results** (2026-12-16)
- `scripts/android-ads.mjs` runs on the Android 16 emulator of the Android workflow, after the smoke and reminder checks, with the network on. Run 49914481514 (second attempt) passed. It read 56 screens: 32 showed the banner they should, and 24 showed none as they should. Those 24 were 17 drills (`/kana/treinar` in each of its 7 modes, `/vocabulario/treinar` on its mode picker and in each of its 4 modes, `/kanji/treinar`, `/vocabulario/jlpt/n5/estudar`, `/trilha/nivelamento`, a path step and a mock exam in progress), 6 screens with no slot, and `/kana` while the consent form was open. 0 failed. Each drill was entered from `/kana` with its banner showing, so a banner that stayed on would have been caught. On every screen it read both sides: the band in the page and the native `AdView` in `dumpsys activity top`.
- The consent form showed on the first start and not on the second. The age question showed once, after consent, and the banner waited for it to close.
- Logcat says the requests come from a test device, and the banner shows Google's "Test Ad" label. 2 banner loads, 0 failures: one per start, then hide and resume.
- **On a real phone** (2026-12-17, Galaxy J6, Android 10, the APK of run 49920493227, on `main` at `f2e2a77`, installed over the debug build of 2026-12-15): UMP answered `NOT_REQUIRED` with `canRequestAds` true, as it should in Brazil with no test device id, so no consent form showed. The age question showed once, after the SDK started; the answer was "Prefiro não dizer". `/progresso` then showed Google's test banner above the tab bar, labelled "Anúncio de teste", with the band under it (`--app-ad-h: 84px`). `/kana/treinar` showed none and took the band away. The test creative's picture did not load on the J6 and logcat had "Error while pinging URL" for its tracking pings; the label and the slot were right.
- Not checked: the consent form on a real phone, which needs its hashed id in `VITE_ADMOB_TEST_DEVICE_IDS`, and the release build with the real ids, which slice 8 builds.
- Differs from what was planned: the release build reads the real ids from the environment, but no workflow sets them yet. The release job and its two secrets belong to slice 8, which now lists them.
