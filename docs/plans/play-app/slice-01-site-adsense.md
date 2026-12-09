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

## Where it stands, 2026-12-09

**In the branch, not live.** It reaches production when the branch merges to `main`:
- `ads.txt`, the loader in `<head>`, `sitemap.xml` (11 URLs), the `Sitemap:` line in `robots.txt`, and `lang="pt-BR"`;
- the audit fixes that need no fact from the owner (commit `2343ed4`).

**Baseline before any of it:**
- `sitestats adsense-sites` lists 4 sites, none of them Koto;
- `sitestats accounts` shows no Search Console property for it;
- live, `/ads.txt` and `/sitemap.xml` answer 200 with the SPA's `index.html`.

**Still blocking approval.** From the `adsense-site-auditor` run of 2026-12-09 (81 IDs: 42 Pass, 29 Fail, 5 Unknown, 5 N/A). The full report sits in the session notes, outside the repo.

| ID | what | who |
|---|---|---|
| ADS-AUTHOR-01 | the About page names no person and no registered company, and `pingoconcursos.com.br` is not registered | owner decides, agent writes |
| ADS-AUTHOR-02, ADS-PUB-06 | `/contato`'s form throws the message away and says it was received; `contato@pingoconcursos.com.br` has no mail server | owner gives a mailbox he reads |
| ADS-CONTENT-03, ADS-CONTENT-01 | the drill pages have a median of 100 words, and every route's HTML is empty without JS | prerender the sitemap's routes; 300+ original words on the 6 hub pages; exams to 10+ questions |
| ADS-COMPLETE-02 | no guide or article; the reference wants 3 of 1,200+ words | content, signed with the owner's identity |
| ADS-COMPLETE-01 | 18 "em breve" markers across 7 pages | code |
| ADS-PRIV-04 | no consent message for the EEA, UK and Switzerland | owner, in AdSense |
| ADS-CONTENT-04 | `/entrar` shows Clerk's "Development mode" badge | owner decides: hide sign-in on the web during review, or accept it |

Search Console does not wait on any of these. AdSense should: a review requested now would be judged on the blockers above.
