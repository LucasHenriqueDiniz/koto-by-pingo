# CLAUDE.md — Koto by Pingo

A guide for AI agents working on this project. Read it before editing any file.

---
## What this project is

**Koto by Pingo** is a Japanese-learning web app for Brazilian students.
Tagline: _"Japonês em pequenos treinos diários."_ (Japanese in small daily drills.)

- **localStorage is the primary source.** All progress keeps working fully offline, signed in or not.
- **Real authentication through Clerk** (`@clerk/react`). Signing in is optional — anonymous
  visitors use the app normally.
- **An optional backend on Cloudflare D1 + Workers** (`cloudflare/`) — it syncs local progress to
  the user's account once they sign in (on-demand sync, see `docs/TODO_CLOUDFLARE_D1.md`).
- **Works fully offline** after the first load, signed in or not.

Main artifact: `artifacts/koto/` — a React + Vite + TypeScript app.

---

## Scripts

```bash
# Development
pnpm --filter @workspace/koto run dev

# Production build (must pass with no TS errors)
pnpm --filter @workspace/koto run build

# Preview the build
pnpm --filter @workspace/koto run preview
```

Layout: `artifacts/koto/src/` (app), `cloudflare/` (Workers + D1), `docs/`. Full tree in [docs/claude/stack-and-layout.md](docs/claude/stack-and-layout.md).

---

## House rules

⚠️ **`.claude/rules/` does not exist here, and that is deliberate.** Nothing was forgotten and
nothing needs to be copied in. If you go looking for a local rules directory and find none, the
rules are in the plugin — invoke the skill (`/hexagram:<skill>`) rather than concluding this repo
has no standard.

**On `language` specifically:** code, comments, docstrings, test names, docs, README, commit
messages and branch names are all English. The **product** speaks pt-BR first and English second,
and that is not an exception to the rule — the UI copy and the learning content are the artefact
being described. pt-BR is the source: every interface string lives in
`src/strings/pt-BR/<namespace>.ts`, with its English in `src/strings/en/` (typed, so a missing key
fails the build), and learning content carries both (`meaningPt` + `meaningEn`, `LocalizedText` in
the mock exams). Never write UI copy inline in a component, and never drop or "clean up" the pt-BR
side. The guides, hub guides, About/Privacy/Terms and the API error strings stay pt-BR only.
Decision D9 in `docs/architecture/ARCHITECTURE.md`; how-to in `src/strings/README.md`.

---

## Absolute rules — never violate

### 1. localStorage only through the service
```
✅ import { recordWordAttempt } from '../services/progress/progress.local';
❌ localStorage.setItem(...)   ← forbidden in components and pages
```
Every read and write of persistent state goes through `services/progress/progress.local.ts`.
All keys are prefixed `koto:` — defined in `utils/storage.ts`.

### 2. Routing is Wouter, not React Router
```tsx
✅ import { Link, useLocation } from 'wouter';
❌ import { Link } from 'react-router-dom';
```
The base path comes from `import.meta.env.BASE_URL` (already configured in App.tsx).

### 3. Clerk + Cloudflare D1 are already wired
- Auth: `src/services/auth/auth.clerk.ts` (`@clerk/react`, `<ClerkProvider>` in `main.tsx`)
- Remote sync: `src/services/progress/progress.remote.ts` (the Workers API in `cloudflare/api/`)

Signing in is **optional**: without it, everything stays in `localStorage`. With it, the user can
sync local progress to the account (the `SyncProgressBanner` banner on the dashboard).
Do not add a second auth or sync service alongside these — extend the existing ones.

### 4. AdSense rules
Every ad goes through `<AdSlot>` (`components/ads/AdSlot.tsx`), which renders whatever the platform's ads
adapter puts there. The page decides where a slot goes; these rules decide where it may.

**Never put `<AdSlot>` inside:**
- An exercise card (flashcard, question, matching pair)
- Next to action buttons (`Verificar`, `Próximo`, `Acertei`, `Errei`, `Confirmar` — check, next,
  got it right, got it wrong, confirm)
- Between answer options

**It may go:**
- Before a session starts (above the trainer)
- After a session ends (on the result screen)
- In the right sidebar (desktop), with ≥ 16px spacing
- Between editorial blocks (About page, between paragraphs)

### 5. Strict TypeScript — no implicit `any`
```bash
pnpm --filter @workspace/koto run build   # must pass with no errors
```

---

## Task management — Todoist

**When you finish something that corresponds to a Todoist item, update Todoist before ending the
session**: mark it complete (`complete-tasks`), or update the description if the work revealed the
task was incomplete or out of date, or create a new task if a finding or loose end came up that did
not exist before. The backlog is only a source of truth while it stays in sync with what was
actually done.

---

## What NOT to do

- ❌ `localStorage.getItem/setItem` directly in a component
- ❌ Install `react-router-dom` (this repo uses Wouter)
- ❌ Install `@clerk/clerk-react` (discontinued — use `@clerk/react`, already wired in)
- ❌ Add a second auth or sync service alongside `auth.clerk.ts`/`progress.remote.ts`
- ❌ Use implicit `any` in TypeScript
- ❌ Put `<AdSlot>` inside an exercise card, or render an ad component directly instead of `<AdSlot>`
- ❌ Duplicate nav logic (AppLayout already handles all of it)
- ❌ Reach for `import.meta.env` outside `main.tsx` or `App.tsx` for the base URL

---

## Read on demand

- [docs/claude/house-rules.md](docs/claude/house-rules.md) — read when you need the `hexagram` skill list
- [docs/claude/stack-and-layout.md](docs/claude/stack-and-layout.md) — read when choosing a library or finding where a file lives
- [docs/claude/patterns.md](docs/claude/patterns.md) — read when touching pages, layout, kana/vocab/kanji progress, kana modes, filters, hooks or the mascot
- [docs/claude/how-to-add-content.md](docs/claude/how-to-add-content.md) — read when adding a page, vocabulary words or mock-exam questions
- [docs/claude/storage-keys.md](docs/claude/storage-keys.md) — read when reading, adding or renaming a `koto:` localStorage key
- [docs/claude/feature-docs.md](docs/claude/feature-docs.md) — read when working on auth, D1 sync, gamification, tracing, exams or `/guias`
- [docs/claude/brand.md](docs/claude/brand.md) — read when touching colors, fonts or the mascot's look
- [docs/claude/ecosystem-and-todoist.md](docs/claude/ecosystem-and-todoist.md) — read when planning work or changing the Clerk + D1 pattern (mirrored in concursos-app)
- [docs/claude/commit-hook.md](docs/claude/commit-hook.md) — read when committing, or when the commit-msg hook does not run
