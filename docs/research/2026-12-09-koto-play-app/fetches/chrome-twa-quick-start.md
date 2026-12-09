---
tags: [fetch, koto-play-app]
source: https://developer.chrome.com/docs/android/trusted-web-activity/quick-start
fetched: 2026-12-09
kind: primary
---

# Trusted Web Activity — Quick Start Guide (Chrome for Developers)

> Fetched 2026-12-09 · read for the toolchain and the verification step a TWA needs.

## What it says

- Prerequisites include "Node.js 10 or higher" and knowing "how to create a basic Digital Asset Links file".
- `bubblewrap init --manifest=https://my-twa.com/manifest.json` — "Bubblewrap reads the Web Manifest". A TWA starts from a web manifest, which Koto does not have.
- > "When opening the application, you'll notice that your website is launched as a Custom Tab, not a Trusted Web Activity. This is because we haven't set up our Digital Asset Links validation yet."
- > "Digital Asset Links take into account the key that an APK has been signed with and a common cause for verification failing is to use the wrong signature. [...] when you publish your app in Google Play, another key may be created for you"
- > "upload it to your website at .well-known/assetlinks.json"

## What it does not say

- Whether Play review treats a TWA of a drill app differently from a native app (not covered).
