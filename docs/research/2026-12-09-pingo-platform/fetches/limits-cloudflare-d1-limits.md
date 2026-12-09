---
tags: [fetch, pingo-platform]
source: https://developers.cloudflare.com/d1/platform/limits/
fetched: 2026-12-09
kind: primary
---

# Limits (Cloudflare D1 docs)

> Fetched 2026-12-09 · Cloudflare's D1 limits page; read for per-database size and per-invocation query caps on Free.

## What it says

> "Databases per account | Workers Paid: 1,000,000. The first 100,000 databases are included. Each database above 100,000 costs $0.10 per month. Free: 10."

> "Maximum database size | 10 GB (Workers Paid) / 500 MB (Free)"

> "Maximum storage per account | 1 TB (Workers Paid) 1 / 5 GB (Free)"

> "Time Travel duration (point-in-time recovery) | 30 days (Workers Paid) / 7 days (Free)"

> "Queries per Worker invocation (read subrequest limits) | 1000 (Workers Paid) / 50 (Free)"

> "The Queries per Worker invocation limit is an exception: a db.batch() call counts as a single query against it, not one query per statement."

## What it does not say

- Nothing new on rows read/written; those are on the pricing page.
