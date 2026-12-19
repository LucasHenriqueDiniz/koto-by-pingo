---
status: doing
kanban: fd12c899-be9e-4e02-9e1c-d3e2ca258e20
---

# Slice 6 — Daily reminder

**Delivers**
- `src/adapters/android/reminders.ts` on `@capacitor/local-notifications` 8.3;
- settings for reminder on/off and the hour;
- a daily notification that opens `/kana/treinar`: inexact from Android 12, exact below it, where an exact alarm needs no permission.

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
- **On a real phone** (2026-12-17, Galaxy J6, Android 10, the APK of run 49920493227, on `main` at `f2e2a77`): set for 09:09 at 09:05 from `/configuracoes`, with the app in the background, the notification showed at 09:10 ("Bora treinar japonês hoje?"). Tapping it opened `/kana/treinar`. Turned off, the alarm left `dumpsys alarm` at once. Android 10 has no notification permission to deny, so that check stays on the emulator's run; the phone was left with the reminder off, as it was.
- Found on the phone: the drill opened from the notification kept the scroll of the settings page, so the question and the audio button were above the screen. Fixed in #56: every new page opens at its top (`components/layout/ScrollToTop.tsx`), on the site too, where a link from far down a long page did the same. Back and forward still leave the scroll to the browser.
- **Again on the J6, after #56** (2026-12-17, `koto-teste-25.apk` of run 50062376838): turned on at 10:32 for 10:36 from `/configuracoes`, the alarm was `RTC_WAKEUP` with `window=0` (exact). The notification showed at 10:36:00 (seen by 10:36:04), and the next day's alarm had no window either (`maxWhenElapsed` equal to `whenElapsed`, where it had been 17 h 59 min). With the app in the background on `/configuracoes` scrolled 2,672 px down, the tap brought it back on `/kana/treinar` at the top, the question and the four answers on screen. The reminder was turned off again, with no alarm left.
- **The site after #56**, on the preview: from `/configuracoes` scrolled 828 px down, the footer's link opened `/` at the top, and back returned to `/configuracoes` at 828 px. `/trilha#path-level-n4`, linked from the JLPT N4 list, still opens at that level.

**Known limits**
- **From Android 12 it can be late.** Android decides when an inexact alarm goes off. The alarm two minutes ahead had a window of about two minutes and went off at the end of it; the alarm for the next day has a window of one hour (`window=+1h0m0s0ms` in `dumpsys alarm`). So "at 19:00" can mean up to 20:00. Only an exact alarm would fix that, and from Android 12 that needs `SCHEDULE_EXACT_ALARM`, which the pitch rules out.
- **On Android 11 and older it was much later, until #56.** There the window of an inexact alarm is three quarters of the time until it is due, not one hour. On the J6, a reminder for 19:00 set at 09:05 had a window of 7 h 26 min, and the next day's alarm, set when the 09:09 reminder went off, had one of 17 h 59 min (`dumpsys alarm`, `maxWhenElapsed`). So "at 09:09" could come the next morning. There an exact alarm needs no permission, so the adapter now asks the plugin (`checkExactNotificationSetting`, "granted" only where no asking is needed) and sets an exact one.
- After a reminder goes off, the plugin sets the next day's itself, as an alarm that does not wake a sleeping phone (`type=RTC`): it then shows when the phone next wakes. Every start of the app replaces it with one that does wake it (`type=RTC_WAKEUP`).
- The notification keeps the language it was scheduled in until the app is opened or the language is changed in the settings.
- Not checked: battery saver and Doze, a reboot (the plugin sets the alarm again on boot), and the reminder actually arriving a day later, only that its alarm is set.
