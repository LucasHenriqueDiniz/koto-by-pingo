---
status: doing
kanban: 8dbc30d5-2936-45c5-b366-d9a147999d0e
---

# Slice 1 — Put the site into Search Console and AdSense

AdSense review and Google indexing both take days to weeks and need no app code, so they start first.

**Delivers**
- `koto-by-pingo.pages.dev` verified in Search Console;
- the site submitted in AdSense, with the AdSense script in `<head>` and an `ads.txt`;
- a sitemap.

**Needs**
- The owner signs in to Search Console and AdSense; the agent never types credentials.
- The AdSense publisher id `pub-2600827684802809` (from `site-stats`).
- Decision D8: `pages.dev` is on the public suffix list, so AdSense can add it as a site.

**Tests**
- `curl -s https://koto-by-pingo.pages.dev/ads.txt` returns the `google.com, pub-2600827684802809, DIRECT, f08c47fec0942fa0` line.
- `curl -s https://koto-by-pingo.pages.dev/ | grep -c adsbygoogle` is at least 1.
- `sitestats sites discover` then `sitestats adsense-sites` lists the site.

**Done when** `sitestats adsense-sites` shows `koto-by-pingo.pages.dev` as `GETTING_READY` or `READY`, and `sitestats inspect` reports the home page indexed.
