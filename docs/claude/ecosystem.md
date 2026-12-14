# The Pingo repositories

| Repo | Role | Stack |
|------|------|-------|
| **koto-by-pingo** (this one, public) | Pingo Japonês, the Japanese-learning web app for Brazilians, at `japones.pingoestudos.com` | React 19 + Vite + TS, Cloudflare D1/Workers, Clerk |
| **concursos-app** (private) | The Pingo questions apps (Pingo ENEM, Pingo CNH) and their site, `pingoestudos.com` | Expo (React Native) + Expo Router |
| **concursos-scrapper** | Local scraper that feeds exams and answer keys to the questions database; ships nothing to users | Python, plus a Vite/React ops interface |

They share conventions, not code. The Clerk + Cloudflare pattern here (`cloudflare/api/auth.ts`, the wrangler
config, scoping data with `WHERE user_id = ?` in place of RLS) is the reference for concursos-app's move from
Supabase to Cloudflare, so a change to it may be worth mirroring there, and vice versa. The full picture is in
`docs/architecture/ARCHITECTURE.md`.
