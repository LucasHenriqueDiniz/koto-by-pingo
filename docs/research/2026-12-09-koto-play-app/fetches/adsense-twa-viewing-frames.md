---
tags: [fetch, koto-play-app]
source: https://support.google.com/adsense/answer/48182?hl=en
fetched: 2026-12-09
kind: primary
---

# AdSense Program policies — web content viewing frames for apps

> Fetched 2026-12-09 (page "Last updated: August 4, 2026") · read to know whether a TWA could keep the AdSense account the owner already has.

## What it says

> "App developers who want to monetize by publishing AdSense and Ad Manager ads through a web content viewing frame must use one of the following integration options: WebView API for Ads [...]"

> "Other supported viewing frames: Android: Chrome Custom Tabs and Trusted Web Activities"

## What it does not say

- AdSense RPM inside a TWA. The only measured AdSense RPM the owner has is US$ 0.59, from heartopia.guide on the web.
- A plain Capacitor WebView is **not** in the "other supported viewing frames" list. AdSense inside Capacitor would need the WebView API for Ads, which is why the proposal uses AdMob there.
