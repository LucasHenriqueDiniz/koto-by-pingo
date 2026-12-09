---
tags: [fetch, pingo-platform]
source: https://cdn.jsdelivr.net/npm/react-native-iap@17.6.2/android/build.gradle
fetched: 2026-12-09
kind: primary
---

# react-native-iap@17.6.2 android/build.gradle (published package file)

> Fetched 2026-12-09 · read to find the Play Billing Library version react-native-iap pins.

## What it says

> `def googleVersion = (openiapVersions instanceof Map) ? openiapVersions.google : null`
> `throw new GradleException("react-native-iap: 'google' version missing or invalid in openiap-versions.json")`

## What it does not say

- No `com.android.billingclient:billing` line: the billing dependency is indirect, via openiap-google. Not settled from this file.
