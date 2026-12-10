---
tags: [fetch, pingo-platform]
source: https://expo.dev/pricing
fetched: 2026-12-09
kind: primary
---

# Expo Services pricing

> Fetched 2026-12-09 · Expo's official pricing page, read both as rendered HTML text and via its plain-text twin `https://expo.dev/pricing.md` (same figures). Read for the Free-tier build quota, queue priority, and the price of the next tier.

## What it says

> "Every plan includes Expo Build, Expo Submit, Expo Update, and CI/CD Workflows. Plans differ in included credit, queue priority, concurrency, included monthly active users (MAUs) for updates, and support."

> "Expo services were formerly called EAS (Expo Application Services), and each service dropped the EAS prefix: EAS Build is now Expo Build, EAS Update is now Expo Update, and so on. The CLI (`eas`), the `eas.json` config file, and docs URLs keep the `eas` name."

> "### Free — $0/month
>
> For solo developers working on a passion project.
>
> - 15 Android and 15 iOS builds
> - Low-priority queue
> - 60 min. on CI/CD Workflows
> - Submit to app stores
> - Send updates to 1K MAUs"

> "### Starter — $19/month plus additional usage cost
>
> For developers ready to launch real-world apps.
>
> - $45 of build credit
> - High-priority queue
> - Access to large workers
> - Send updates to 3K MAUs"

> "### Production — $199/month plus additional usage cost" / "- $225 of build credit"

Builds comparison table (Free / Starter columns):

> "| Build credit | Up to 15 Android and 15 iOS builds | $45 of credit, then usage-based pricing |"

> "Queue priority _(At peak times, you may experience wait times of 90+ minutes with the low-priority queue depending on demand. We strive for zero wait time on the high-priority queue. [...])_ | Low priority | High priority"

> "| Build timeout | 45-minute build timeout | 2-hour build timeout |"

> "| Concurrencies [...] | 5 concurrencies, up to 1 on macOS | 5 concurrencies, up to 2 on macOS ($50/extra, up to 5 extra) |"

> "| Submit to the Google Play Store and the Apple App Store | ✓ | ✓ |"

> "| Access to large workers | — | ✓ |"

Usage-based build rates:

> "### Expo Build jobs
>
> Flat rate per build, by platform and worker size."

> "| Android builds | Medium worker | $1 |
> | Android builds | Large worker | $2 |
> | iOS builds | Medium worker | $2 |
> | iOS builds | Large worker | $4 |"

Updates:

> "The Free plan has no update overage pricing; it is limited to its included monthly active users."

## What it does not say

- The build line on this page does not literally say "per month"; the monthly reset is stated in the billing docs (`expo-billing-plans.md`, `expo-billing-faq.md`).
- Which worker size the Free tier's builds run on (it only marks "Access to large workers" as "—" for Free).
- Current real queue wait times (it links a status page, not read).
- No FAQ about Free-tier limits on this page.
