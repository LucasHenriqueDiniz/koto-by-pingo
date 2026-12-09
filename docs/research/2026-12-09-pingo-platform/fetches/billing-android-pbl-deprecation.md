---
tags: [fetch, pingo-platform]
source: https://developer.android.com/google/play/billing/deprecation-faq?hl=en
fetched: 2026-12-09
kind: primary
---

# Google Play Billing Library version deprecation (Android Developers)

> Fetched 2026-12-09 · read to know the minimum PBL version a new app or update must ship with today.

## What it says

> "Reminder: By Aug 31, 2026, all new apps and updates to existing apps must use Billing Library version 8 or later. If you need more time to update your app, you can request an extension until Nov 1, 2026."

> "All versions of the Google Play Billing Library have a two-year deprecation cycle."

| Version | New app and update deadline | Extension deadline |
|---|---|---|
| 7 | August 31, 2026 | November 1, 2026 |
| 8 | August 31, 2027 | November 1, 2027 |
| 9 | August 31, 2028 | November 1, 2028 |

> "Unmaintained APKs don't need updates; existing apps still work, but new apps and updates must use supported versions."

## What it does not say

- Nothing about wrappers (RevenueCat, react-native-iap, cordova-plugin-purchase). Inference: as of 2026-12-09 (past Nov 1, 2026), a new app needs PBL 8 or 9; both OSS wrappers checked ship 9.x.
