---
status: doing
kanban: fd12c899-be9e-4e02-9e1c-d3e2ca258e20
---

# Slice 6 — Daily reminder

**Delivers**
- `src/adapters/android/reminders.ts` on `@capacitor/local-notifications` 8.3;
- settings for reminder on/off and the hour;
- an inexact daily notification that opens `/kana/treinar`.

It does not use `SCHEDULE_EXACT_ALARM`.

**Needs** slice 3.

**Tests**
- Set the reminder two minutes ahead → the notification arrives.
- Tapping it opens `/kana/treinar`.
- Turn it off → nothing arrives the next day.
- Deny the notification permission → the setting says so, and nothing crashes.
- `aapt dump permissions` on the APK lists no `SCHEDULE_EXACT_ALARM`.

**Done when** the four checks pass on a real phone.

**Results so far** (2026-12-16)
- `scripts/android-reminder.mjs` runs the checks above on the Android 16 emulator of the Android workflow, after the smoke test. It answers the system's permission dialog and taps the notification itself. Runs 49857248132, 49860731437 and 49864329850 passed; the numbers below are from the last one.
  - **Two minutes ahead:** set for 17:58:00 with the app's process ended, the notification showed 105 s later (103 s and 126 s in the other two runs). With the app open in the background, 89 s later.
  - **The tap:** opens `/kana/treinar`, both when it starts the app and when it brings it back from `/configuracoes`.
  - **Turned off:** the alarm leaves `dumpsys alarm` at once, and nothing showed in the 90 s after the minute it had been set for.
  - **Permission denied:** the switch stays off, the setting says that Android is blocking the notifications, nothing is scheduled, and the app keeps running. Asked again and allowed, the reminder turns on.
  - **Permissions:** `aapt dump permissions` on the APK lists `INTERNET`, `RECEIVE_BOOT_COMPLETED`, `WAKE_LOCK` and `POST_NOTIFICATIONS`, and no `SCHEDULE_EXACT_ALARM`. The workflow fails if it comes back. The middle three are new with this slice, for the Play listing (slice 8).
- A force-stopped app loses its alarm (checked: `dumpsys alarm` is empty after `am force-stop`), and the next start sets it again.
- The site does not change: the 284 route renders of `scripts/render-routes.mjs` (pt-BR and English) are byte for byte the same as on `main`, and the 128 prerendered pages differ only in the hashed names of the bundle and the stylesheet.
- Not done yet: the check on a real phone.

**Known limits**
- **It can be late.** Android decides when an inexact alarm goes off. The alarm two minutes ahead had a window of about two minutes and went off at the end of it; the alarm for the next day has a window of one hour (`window=+1h0m0s0ms` in `dumpsys alarm`). So "at 19:00" can mean up to 20:00. Only an exact alarm would fix that, which the pitch rules out.
- After a reminder goes off, the plugin sets the next day's itself, as an alarm that does not wake a sleeping phone (`type=RTC`): it then shows when the phone next wakes. Every start of the app replaces it with one that does wake it (`type=RTC_WAKEUP`).
- The notification keeps the language it was scheduled in until the app is opened or the language is changed in the settings.
- Not checked: battery saver and Doze, a reboot (the plugin sets the alarm again on boot), and the reminder actually arriving a day later, only that its alarm is set.
