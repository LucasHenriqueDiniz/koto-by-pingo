---
tags: [fetch, pingo-platform]
source: https://registry.npmjs.org/cordova-plugin-purchase
fetched: 2026-12-09
kind: primary
---

# cordova-plugin-purchase (npm registry metadata + README)

> Fetched 2026-12-09 · the long-standing OSS in-app purchase plugin; read to see if it supports Capacitor and non-consumables without RevenueCat.

## What it says

> `"dist-tags": { "latest": "13.20.0" }`
> `"time"["13.20.0"]: "2026-10-27T05:42:31.977Z"`
> `"license": "MIT"`
> `"repository": "git+https://github.com/j3k0/cordova-plugin-purchase.git"`

From the README:

> "This plugin allows **In-App Purchases** to be made from **Capacitor**, **Cordova** and **Ionic** applications."

> "The plugin provides **native implementations** for both Capacitor and Cordova — no compatibility layer needed."

> "| non consumables | ✅ | ✅ |  |" (columns: AppStore, Google Play, Braintree)

> "npm install capacitor-plugin-cdv-purchase
> npx cap sync"

> "| [receipt validation](https://www.iaptic.com) | ✅ | ✅ | ✅ |"

## What it does not say

- Whether receipt validation requires the paid iaptic service; the README links validation to iaptic.com but the plugin's local validation options were not read.
