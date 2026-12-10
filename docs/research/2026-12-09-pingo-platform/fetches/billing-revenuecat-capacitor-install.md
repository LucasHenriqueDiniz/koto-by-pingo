---
tags: [fetch, pingo-platform]
source: https://www.revenuecat.com/docs/getting-started/installation/capacitor
fetched: 2026-12-09
kind: primary
---

# Set up in-app purchases in Capacitor (RevenueCat Docs)

> Fetched 2026-12-09 · RevenueCat's official Capacitor install guide; read to confirm an official SDK exists for the Capacitor-wrapped web app.

## What it says

> "RevenueCat provides a backend and a wrapper around StoreKit and Google Play Billing to make implementing in-app purchases and subscriptions easy."

> "npm install @revenuecat/purchases-capacitor
> npx cap sync"

> "Depending on your user's payment method, they may be asked by Google Play to verify their purchase in their (banking) app. This means they will have to background your app and go to another app to verify the purchase. If your Activity's launchMode is set to anything other than standard or singleTop, backgrounding your app can cause the purchase to get cancelled."

## What it does not say

- Minimum Capacitor version is not on the page; the npm registry lists peer `@capacitor/core >=8.0.0` (see billing-npm-revenuecat-purchases-capacitor.md).
