---
tags: [research, pingo-platform]
measured: 2026-12-09
---

# What the Concursos question bank actually holds (measured)

Measured 2026-12-09 with read-only queries:

- `wrangler d1 execute concursos-app-spike --remote` (koto's `cloudflare/node_modules/.bin/wrangler`, already authenticated);
- `GET https://concursos-app-spike.lucas-hdo.workers.dev/api/{questions,contests,concursos}`.

Nothing was written.

## Totals

| measure | value |
|---|---|
| questions | 10,155 |
| questions with a correct option flagged (`question_options.is_correct = 1`) | 10,154 |
| questions with an explanation | **0** |
| exams | 171 |
| `concursos` rows (open notices, salaries, dates) | **0** |
| users / attempts | 0 / 0 |
| questions whose statement or an option holds `src="#"` (image lost) | 1,251 (12%) |
| near-duplicate statements (first 200 alphanumerics equal) | 31 |

## By kind

The kind is derived from `exams.organization` and title. ENEM is `ENEM` or `INEP`, DETRAN is `DETRAN`, and Vestibular means the title contains "Vestibular".

| kind | exams | questions | broken image | years |
|---|---|---|---|---|
| ENEM | 32 | 3,830 | 666 (17%) | 2009–2024 |
| Concurso / others | 62 | 3,584 | 341 (10%) | to 2025 |
| Vestibular | 51 | 2,300 | 206 (9%) | 2015–2025 |
| DETRAN | 26 | 441 | 38 (9%) | 2023 |

ENEM per year: 179–185 questions a year for 2009–2014 and 2020–2024, and 361–365 for 2015–2019 (two applications). One ENEM edition has 180 questions, so the bank holds **every ENEM from 2009 to 2024**. ENEM 2025 is missing.

The 26 DETRAN exams are "Simulado DETRAN <UF>" with about 17 questions each, so they are **not** an official question bank.

## Why images are broken

The ENEM import (`concursos-scrapper/scripts/import-enem.mjs`) reads the layout of the public `yunger7/enem-api` dataset. That dataset already has the hole: its live API serves `![](https://enem.dev/broken-image.svg)` where an image is missing (see `fetches/enem-api-dataset.md`). Recovering the images means extracting them from INEP's PDFs.

## What the app already does with it

The `concursos-app` main branch (last commit 2026-08-16, "Point the app at the D1 API and drop Supabase"):

- reads everything through `src/lib/api/client.ts` → the Worker;
- has screens for org → years → parts → questions, question detail, favourites (server-side), history, performance, onboarding, login (Clerk Expo) and a `premium` screen whose copy promises offline, unlimited questions, analytics, timed mock exams and priority support;
- has no ads SDK and no billing SDK in `package.json`.
