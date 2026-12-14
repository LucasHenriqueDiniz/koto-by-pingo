---
status: doing
kanban: 8dbc30d5-2936-45c5-b366-d9a147999d0e
---

# Slice 1 — Put the site into Search Console and AdSense

AdSense review and Google indexing both take days to weeks and need no app code, so they start first.

**Delivers**
- `japones.pingoestudos.com` verified in Search Console (it was `koto-by-pingo.pages.dev` until D12);
- the site submitted in AdSense, with the AdSense script in `<head>` and an `ads.txt`;
- a sitemap.

**Needs**
- The owner signs in to Search Console and AdSense; the agent never types credentials.
- The AdSense publisher id `pub-2600827684802809` (from `site-stats`).
- Decision D8: `pages.dev` is on the public suffix list, so AdSense can add it as a site. Superseded for the address by D12: the site is on `pingoestudos.com`, which AdSense adds as a site like any domain.

**Tests**
- `curl -s https://japones.pingoestudos.com/ads.txt` returns the `google.com, pub-2600827684802809, DIRECT, f08c47fec0942fa0` line.
- `curl -s https://japones.pingoestudos.com/ | grep -c adsbygoogle` is at least 1.
- `sitestats sites discover` then `sitestats adsense-sites` lists the site.

**Done when** `sitestats adsense-sites` shows `pingoestudos.com` (or `japones.pingoestudos.com`) as `GETTING_READY` or `READY`, and `sitestats inspect` reports the home page indexed.

## Where it stands, 2026-12-09

**In the branch, not live.** It reaches production when the branch merges to `main`:
- `ads.txt`, the loader in `<head>`, `sitemap.xml` (11 URLs), the `Sitemap:` line in `robots.txt`, and `lang="pt-BR"`;
- the audit fixes that need no fact from the owner (commit `2343ed4`);
- the content work on branch `claude/koto-adsense-content`: every sitemap route prerendered at build, the hub copy, 3 guides, the longer exams, and no "em breve" left.

**Baseline before any of it:**
- `sitestats adsense-sites` lists 4 sites, none of them Koto;
- `sitestats accounts` shows no Search Console property for it;
- live, `/ads.txt` and `/sitemap.xml` answer 200 with the SPA's `index.html`.

**Still blocking approval.** From the `adsense-site-auditor` run of 2026-12-09 (81 IDs: 42 Pass, 29 Fail, 5 Unknown, 5 N/A). The full report sits in the session notes, outside the repo.

| ID | what | who |
|---|---|---|
| ADS-AUTHOR-01 | the About page names no person and no registered company, and `pingoconcursos.com.br` is not registered | owner decides, agent writes |
| ADS-AUTHOR-02 | the fake form is gone, and `/contato` is a `mailto:` to `CONTACT_EMAIL` (`constants/contact.ts`). The address is a **placeholder that bounces** (`pingoconcursos.com.br` is not registered) | waits for the domain; see below |
| ADS-CONTENT-03, ADS-CONTENT-01 | ~~the drill pages have a median of 100 words, and every route's HTML is empty without JS~~ fixed in `claude/koto-adsense-content`: 17 routes prerendered; the 6 hubs measure 569–1,018 main-content words in the built HTML (`analyze_text_depth.py`), against 0 live | done in the branch |
| ADS-COMPLETE-02 | 3 guides of 1,645 / 1,763 / 1,907 words at `/guias/:slug`, in the sitemap. The author byline is a TODO in `GuidePage.tsx` | the owner's identity (ADS-AUTHOR-01) for the byline |
| ADS-COMPLETE-01 | ~~18 "em breve" markers across 7 pages~~ none left: only levels with data are shown, and the dead placeholders are gone | done in the branch |
| ADS-PRIV-04 | no consent message for the EEA, UK and Switzerland | owner, in AdSense |
| ADS-CONTENT-04 | `/entrar` shows Clerk's "Development mode" badge | owner decides: hide sign-in on the web during review, or accept it |

Search Console does not wait on any of these. AdSense should: a review requested now would be judged on the blockers above.

**The contact address waits for a domain (owner, 2026-12-09).** The owner will probably buy a domain for Koto, so no address was created on one of his existing zones. When the domain exists:
1. Add it to Cloudflare, then Email Routing → enable → custom address `contato@` → forward to the owner's inbox. The destination address needs verifying once.
2. Change `CONTACT_EMAIL` in `artifacts/koto/src/constants/contact.ts`, the only place the address is written.
3. Revisit D8: the AdSense site, the Search Console property, `ads.txt`, the sitemap URLs and `robots.txt` then belong on the domain, not on `pages.dev`. Add the site to AdSense on whichever host stays canonical.

## Where it stands, 2026-12-13

**The domain exists (D12).** The site is renamed "Pingo Japonês" and moves to `https://japones.pingoestudos.com`, on the family domain bought that day. On the branch `chore/rename-pingo-japones`:
- `CONTACT_EMAIL` is `suporte@pingoestudos.com`, the family inbox that Email Routing already forwards (step 1 and 2 above, done another way). That clears the bouncing address in ADS-AUTHOR-02.
- `sitemap.xml`, the `Sitemap:` line of `robots.txt`, and a new canonical link and `og:url` on every page name the new host (step 3, the repo half).
- About no longer names "Pingo Concursos"; it describes the Pingo family and links Pingo ENEM and Pingo CNH. ADS-AUTHOR-01 still wants a named person or company.

Left for the owner: the 301 from `koto-by-pingo.pages.dev`, a Search Console property for the new host (plus the Change of Address tool, if the old host is verified there), and the AdSense site for `pingoestudos.com` if it is not there yet.
