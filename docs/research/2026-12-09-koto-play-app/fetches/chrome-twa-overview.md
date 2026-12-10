---
tags: [fetch, koto-play-app]
source: https://developer.chrome.com/docs/android/trusted-web-activity/overview
fetched: 2026-12-09
kind: primary
---

# Trusted Web Activity — Overview (Chrome for Developers)

> Fetched 2026-12-09 · Google's own TWA overview; read to know what a TWA can and cannot do for Koto compared with a native shell.

## What it says

> "Content in a Trusted Web activity is trusted -- the app and the site it opens are expected to come from the same developer. (This is verified using Digital Asset Links.)"

> "The content rendered in a Trusted Web Activity comes from the web: they're rendered by the user's browser, in exactly the same way as a user would see it in their browser except they are run fullscreen."

> "The host app doesn't have direct access to web content in a Trusted Web Activity or any other kind of web state, like cookies and localStorage."

> "Note: Trusted Web Activity is available in Chrome on Android, version 72 and above."

> "You can expect, however, that Trusted Web activities will need to meet the same Add to Home Screen requirements."

## What it does not say

- Nothing on notifications (daily reminders) from a TWA.
- Nothing on offline beyond what the site's own service worker provides. Koto has no service worker today.
