---
tags: [fetch, pingo-platform]
source: https://developers.cloudflare.com/workers/platform/pricing/
fetched: 2026-12-09
kind: primary
---

# Pricing (Cloudflare Workers docs)

> Fetched 2026-12-09 · Cloudflare's Workers pricing page; read for the Workers Free plan allowance.

## What it says

> "By default, users have access to the Workers Free plan. The Workers Free plan includes limited usage of Workers, Pages Functions, Workers KV and Hyperdrive."

> "The Workers Paid plan includes Workers, Pages Functions, Workers KV, Hyperdrive, and Durable Objects usage for a minimum charge of $5 USD per month for an account."

| | Requests | Duration | CPU time |
|---|---|---|---|
| Free | "100,000 per day" | "No charge for duration" | "10 milliseconds of CPU time per invocation" |
| Standard | "10 million included per month +$0.30 per additional million" | "No charge or limit for duration" | "30 million CPU milliseconds included per month +$0.02 per additional million CPU milliseconds" |

> "Inbound requests to your Worker. Cloudflare does not bill for subrequests you make from your Worker."

> "D1 is available on both the Workers Free and Workers Paid plans."

## What it does not say

- Free-plan D1 numbers are on the D1 pricing page (limits-cloudflare-d1-pricing.md), not here.
