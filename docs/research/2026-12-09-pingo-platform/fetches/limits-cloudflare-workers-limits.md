---
tags: [fetch, pingo-platform]
source: https://developers.cloudflare.com/workers/platform/limits/
fetched: 2026-12-09
kind: primary
---

# Limits (Cloudflare Workers docs)

> Fetched 2026-12-09 · Cloudflare's Workers limits page; read for hard limits on the Free plan and what happens when exceeded.

## What it says

| Feature | Workers Free | Workers Paid |
|---|---|---|
| Requests | 100,000/day | No limit |
| CPU time | 10 ms | 5 min |
| Memory | 128 MB | 128 MB |
| Subrequests | 50/request | 10,000/request |
| Worker size | 64 MiB | 64 MiB |
| Number of Workers | 100 | 500 |
| Number of Cron Triggers per account | 5 | 1,000 |

(Table cells copied from the page; the Paid "Number of Workers" cell reads "5001" on the page, i.e. 500 with footnote 1.)

> "Accounts on the Workers Free plan have a daily request limit of 100,000 requests, resetting at midnight UTC. When a Worker exceeds this limit, Cloudflare returns Error 1027."

> "Fail open | Bypasses the Worker. Requests behave as if no Worker is configured."
> "Fail closed | Returns a Cloudflare 1027 error page. Use this for security-critical Workers."

> "When a Worker exceeds its CPU time limit, Cloudflare returns Error 1102 to the client with the message Worker exceeded resource limits."

## What it does not say

- Whether static asset requests count against the 100,000/day (the Static Assets section was not read).
