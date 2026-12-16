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
