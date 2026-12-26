# The Pingo repositories

| Repo | Role | Stack |
|------|------|-------|
| **koto-by-pingo** (this one, public) | Pingo Japonês, the Japanese-learning web app for Brazilians, at `japones.pingoestudos.com` | React 19 + Vite + TS, Cloudflare D1/Workers, Clerk |
| **concursos-app** (private) | The Pingo questions apps (Pingo ENEM, Pingo CNH) and their site, `pingoestudos.com` | Expo (React Native) + Expo Router |
| **concursos-scrapper** | Local scraper that feeds exams and answer keys to the questions database; ships nothing to users | Python, plus a Vite/React ops interface |

## The shell

The bar on top, the area's tag with the menu of the family, the tab bar and the list of the areas are one thing for every
Pingo site. They are written in `concursos-app`, `public/site/family/`, and published at
`https://pingoestudos.com/site/family/`; this repo keeps a copy, so the header is in the first paint and waits for no
other address:

| There | Here |
|---|---|
| `areas.json`: key, name, group ("Provas" or "Idiomas"), text, address and colours of each area | `src/family/areas.json` |
| `shell.css`: every rule of the bars, which read only `--shell-*` and the area's colour | `src/family/shell.css` |
| `head-96.webp`: Pingo's head, cut out | `public/pingo-head-96.webp` |

- **Never edit the copies.** Change the file in `concursos-app`, publish that site, then run
  `pnpm --filter @workspace/koto run family:update` here and look at the header. A new area is one line of `areas.json`;
  with `"status": "soon"`, as Spanish has, the menu says its name and "Em breve", with no link.
- `family:check` fails when the copy is behind. `.github/workflows/family-shell.yml` runs it once a day.
- Before it is published: `node scripts/family-shell.mjs --from <concursos-app>/public/site/family`.
- What is only this area's (the settings in the bar, the narrow screens) is in `src/index.css`, after "The family's bar".
- The markup is written twice, in `components/layout/` here and in `src/features/site/components/` there. So are the
  flame and the icons of the bars (`StreakChip.tsx`, `ShellIcon.tsx`).

## Conventions

They share conventions and the shell, not code. The Clerk + Cloudflare pattern here (`cloudflare/api/auth.ts`, the wrangler
config, scoping data with `WHERE user_id = ?` in place of RLS) is the reference for concursos-app's move from
Supabase to Cloudflare, so a change to it may be worth mirroring there, and vice versa. The full picture is in
`docs/architecture/ARCHITECTURE.md`.
