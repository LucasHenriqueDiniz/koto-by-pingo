## Ecosystem — 3 related repositories

This project is part of an ecosystem of 3 sibling repositories under `E:\Repositories\`, all under
the **Pingo** brand:

| Repo | Role | Stack |
|------|------|-------|
| **concursos-app** | Mobile/web app for practising Brazilian public-exam questions | Expo (React Native) + Expo Router + Zustand + React Query + NativeWind + Supabase |
| **concursos-scrapper** | Local scraper that downloads exams/answer keys and feeds the database (PCI, QConcursos, QSim, QuestoesAqui) | Python (scraping) + Vite/React/TS (ops interface) |
| **koto-by-pingo** (this one) | Japanese-learning web app for Brazilians ("Koto by Pingo") | React 19 + Vite + TS + Cloudflare D1/Workers + Clerk |

The Clerk + Cloudflare D1/Workers pattern in this repo (`cloudflare/api/auth.ts`, the wrangler
config, scoping data with `WHERE user_id = ?` instead of RLS) is the reference concursos-app is
using to migrate off Supabase onto Cloudflare — changes here may be worth mirroring there, and
vice versa.

## Task management — Todoist

Planning and the backlog for this ecosystem (app, scrapper and koto) live in Todoist, in the
**"Pingo — Koto & Concursos"** project, organised into sections by repo/area (e.g. `A Fazer`,
`Feito`, `Ideias` — to do, done, ideas) and by label (`app`, `scrapper`, `koto`). When planning
work or asking "what is left to do", consider checking that project for current context rather than
inferring it from the state of the code alone.

**When you finish something that corresponds to a Todoist item, update Todoist before ending the
session**: mark it complete (`complete-tasks`), or update the description if the work revealed the
task was incomplete or out of date, or create a new task if a finding or loose end came up that did
not exist before. The backlog is only a source of truth while it stays in sync with what was
actually done.
