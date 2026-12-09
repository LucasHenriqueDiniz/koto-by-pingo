---
tags: [fetch, pingo-platform]
source: https://developers.cloudflare.com/pages/platform/limits/index.md
fetched: 2026-12-09
kind: primary
---

# Pages limits (Cloudflare docs)

> Fetched 2026-12-09 · the questions site would pre-render one HTML page per question; the bank has 10,155 questions.

## What it says

> "Cloudflare Pages sites can contain up to 20,000 files on the Free plan."

> "Paid plans (such as Pro, Business, and Enterprise plans) can have up to 100,000 files per site."

> "The maximum file size for a single Cloudflare Pages site asset is 25 MiB."

Builds per month, from the plan table: "| Builds per month | 500 | 5,000 | 20,000 |".

## What it does not say

- How many files Expo's static export emits per route on top of the HTML (JS chunks are shared, so it is roughly one file per page plus the bundle; that is an inference, not measured). 10,155 question pages plus index pages fit under 20,000; adding the whole bank again in another layout would not.
