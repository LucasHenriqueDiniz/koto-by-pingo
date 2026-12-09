---
tags: [fetch, pingo-platform]
source: https://publicsuffix.org/list/public_suffix_list.dat
fetched: 2026-12-09
kind: primary
---

# Public Suffix List (raw data file)

> Fetched 2026-12-09 · AdSense accepts a subdomain as a site when its platform is on this list.

## What it says

`grep -nE "^(pages\.dev|workers\.dev|vercel\.app|netlify\.app)$"` over the file returned, measured:

```
12867:pages.dev
12869:workers.dev
15273:netlify.app
16788:vercel.app
```

## What it does not say

- Nothing about AdSense approval rates for these hosts.
