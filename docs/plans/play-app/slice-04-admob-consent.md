---
status: todo
kanban: 86e8ab15-57db-4db1-88f7-c081c96f89f9
---

# Slice 4 — AdMob banner behind UMP consent

**Delivers**
- `src/adapters/android/ads.ts` on `@capacitor-community/admob` 8.5;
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
