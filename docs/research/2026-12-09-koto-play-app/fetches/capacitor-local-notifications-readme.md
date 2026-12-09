---
tags: [fetch, koto-play-app]
source: https://github.com/ionic-team/capacitor-local-notifications (README, via GitHub API) and https://registry.npmjs.org/@capacitor/local-notifications
fetched: 2026-12-09
kind: primary
---

# @capacitor/local-notifications — README and npm metadata

> Fetched 2026-12-09 · read to know whether a Capacitor shell can schedule Koto's daily study reminder without a server.

## What it says

> "The Local Notifications API provides a way to schedule device notifications locally (i.e. without a server sending push notifications)."

> "Android 13 requires a permission check in order to send notifications. You are required to call `checkPermissions()` and `requestPermissions()` accordingly."

> "Starting on Android 12, scheduled notifications won't be exact unless this permission is added to your `AndroidManifest.xml`: `<uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" />`"

npm registry, read the same day: `dist-tags.latest` = `9.0.0`, published 2026-11-30; `repository.url` = `git+https://github.com/ionic-team/capacitor-local-notifications.git`. The plugin is **no longer in `ionic-team/capacitor-plugins`**. That repo's root listing on 2026-12-09 has no `local-notifications` directory, and the old raw README path returns 404.

## What it does not say

- How late an inexact reminder can fire under Doze. A daily "time to practise" nudge does not need exactness, so the extra permission is out of scope.
