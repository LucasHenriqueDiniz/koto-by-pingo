---
tags: [fetch, pingo-platform]
source: https://developers.cloudflare.com/d1/platform/pricing/
fetched: 2026-12-09
kind: primary
---

# Pricing (Cloudflare D1 docs)

> Fetched 2026-12-09 · Cloudflare's D1 pricing page; read for Free plan rows read/written per day and storage.

## What it says

| | Workers Free | Workers Paid |
|---|---|---|
| Rows read | "5 million / day" | "First 25 billion / month included + $0.001 / million rows" |
| Rows written | "100,000 / day" | "First 50 million / month included + $1.00 / million rows" |
| Storage (per GB stored) | "5 GB (total)" | "First 5 GB included + $0.75 / GB-mo" |
| Databases | "10" | "First 100,000 included + $0.10 per additional database per month." |

> "Free daily usage limits reset at 00:00 UTC."

> "When your account hits the daily read and/or write limits, you will not be able to run queries against D1. D1 API will return errors to your client indicating that your daily limits have been exceeded. Once you have reached your included storage limit, you will need to delete unused databases or clean up stale data before you can insert new data, create or alter tables or create indexes and triggers."

> "Yes, the Workers Free plan will always include the ability to prototype and experiment with D1 for free."

## What it does not say

- Per-database size cap on Free (it is on the limits page: 500 MB).
