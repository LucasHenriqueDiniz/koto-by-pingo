---
tags: [fetch, pingo-platform]
source: https://clerk.com/docs/guides/development/deployment/production
fetched: 2026-12-09
kind: primary
---

# Deploy your Clerk app to production (Clerk Docs)

> Fetched 2026-12-09 · Clerk's production deployment guide (reached via https://clerk.com/docs/deployments/overview); read to settle whether a production instance needs a domain the developer owns.

## What it says

> "Before you begin:
> - You will need to have a domain you own.
> - You will need to be able to add DNS records on your domain."

> "Clerk uses DNS records to provide session management and emails verified from your domain.
> To see what DNS records you need, navigate to the Domains page in the Clerk Dashboard."

> "It can take up to 48hrs for DNS records to fully propagate."

> "Publishable Key: Formatted as pk_test_ in development and pk_live_ in production."

> "Ensure the Native API is enabled for your production instance. Otherwise, requests from your production app fail with a native_api_disabled error."

> "Ensure your Android app exists on the Native applications page. You will need your Package Name and SHA-256 certificate fingerprint."

> "Clerk uses a DNS check to validate this CNAME record. If this subdomain is reverse proxied behind a service that points to generic hostnames, such as Cloudflare, the DNS check will fail. Set the DNS record for this subdomain to a "DNS only" mode on your host to prevent proxying."

## What it does not say

- It does not name `*.workers.dev` or `*.pages.dev`. Only `*.vercel.app` is named explicitly (limits-clerk-production-domain-vercel.md). Inference: since a production instance needs DNS records on "a domain you own", a Cloudflare-owned `*.workers.dev`/`*.pages.dev` hostname cannot satisfy it (you cannot add records to it).
- Whether the domain must also serve the app (it only needs DNS records added).
- A search of https://clerk.com/llms.txt (docs index) for "cloudflare"/"workers" returned nothing.
