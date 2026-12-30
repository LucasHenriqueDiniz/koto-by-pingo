# CLAUDE.md — Pingo Japonês

**Pingo Japonês** is a Japanese-learning web app for Brazilian beginners: kana, kanji, vocabulary and
JLPT-style mock exams. Tagline: _"Japonês em pequenos treinos diários."_ (Japanese in small daily drills.)
It is one of the Pingo apps (https://pingoestudos.com), and its site is **https://japones.pingoestudos.com**.

It was called "Koto" (or "Koto by Pingo") until 2026-12-13 (decision D12 in
`docs/architecture/ARCHITECTURE.md`). Everything a visitor sees says "Pingo Japonês"; the repo, the
Cloudflare projects, the D1 database, the `@workspace/koto` package, the `artifacts/koto/` folder and
the `koto:` storage prefix keep the old name on purpose. Never call the product "Koto" in UI copy (the
Japanese word こと, _koto_, in learning content is another matter), and do not rename those
identifiers without a migration.

- `artifacts/koto/` is the app: React 19 + Vite + TypeScript, prerendered to static HTML at build.
- The product name is in `src/constants/brand.ts`. The header, the tab bar and the list of the other Pingo apps are the
  family's: `src/family/` is a copy, never edited here (`docs/claude/ecosystem.md`, "The shell").
- `cloudflare/` is an optional backend (Workers + D1) that syncs progress to a signed-in account.
- Progress lives in `localStorage`. Every drill works with no account and no backend; signing in
  (Clerk) only adds the sync, which is automatic and goes both ways.
- A push to `main` deploys both the site and the API to production (`docs/deploy.md`).

## Commands

```bash
pnpm --filter @workspace/koto run dev     # Vite dev server
pnpm --filter @workspace/koto run build   # tsc, client bundle, SSR bundle, prerender
pnpm --filter @workspace/koto run serve   # serve the build
pnpm run build                            # what CI runs: typecheck and build of every package
pnpm run test                             # also in CI: the app's and the API's tests
```

There is no linter. A change is done when the app's `build` passes and, if it shows on screen, you have
seen it: the site in the browser, the app on a phone with the `screens` skill. `pnpm run test` and CI run the tests, which need no network: the API's
(`cloudflare/api/*.test.ts`, on Node's test runner) and the app's (`artifacts/koto/src/**/*.test.ts`, on
Vitest), which cover how progress is stored and sent, not the screens. A change to a stored format needs
a test with data in the old one (`src/test/progress-2026-12.json`). Changes to learning data have their
own check, in the `learning-content` skill.

`VITE_CLERK_PUBLISHABLE_KEY` turns accounts on. Without it (a local checkout, a Pages preview, CI) the
app runs with no account at all: no "Entrar", no Clerk script, every drill working. The switch is
`ACCOUNTS_ENABLED` in `services/auth/auth.clerk.ts`.

## Language

Code, comments, docs, commit messages and branch names are in English. The **product** speaks pt-BR
first and English second, because the UI copy and the learning content are the artefact itself:

- Interface strings live in `src/strings/pt-BR/<namespace>.ts` (the source), with the English in
  `src/strings/en/`, typed against it, so a missing key fails the build. Never write UI copy inline
  in a component. How-to: `artifacts/koto/src/strings/README.md`.
- Learning content carries both languages (`meaningPt` + `meaningEn`, `LocalizedText` in the mock
  exams). Never drop or "clean up" the pt-BR side.
- The guides, hub guides, About/Privacy/Terms and the API error strings stay pt-BR only.

The reasons are decision D9 in `docs/architecture/ARCHITECTURE.md`.

## Rules

Code comments and other docs cite these by number ("CLAUDE.md §4"), so keep the numbering.

### 1. localStorage only through the services
Components and pages never call `localStorage` directly. `utils/storage.ts` is the only file that
does; it adds the `koto:` prefix. On top of it:
- learning progress: `services/progress/progress.local.ts`
- app settings: `services/settings/settings.local.ts`
- a page's UI preference (mode, filter): the `useLocalStorage` hook

### 2. Routing is Wouter
`import { Link, useLocation } from 'wouter'`. Do not add `react-router-dom`. The base path is already set
in `App.tsx` from `import.meta.env.BASE_URL`; do not read it for that anywhere else.

### 3. One auth service, one sync service
Auth is `services/auth/auth.clerk.ts` on `@clerk/react` (its predecessor `@clerk/clerk-react` is
discontinued: do not install it). Sync is `services/progress/progress.remote.ts`, calling the Workers API
in `cloudflare/api/`; how two devices are joined is `progress.merge.ts`. Extend these instead of adding a second one beside them.

### 4. AdSense placement
Every ad goes through `<AdSlot>` (`components/ads/AdSlot.tsx`), never an ad component directly. The page
decides where a slot goes; these rules decide where it may.

**Never put `<AdSlot>`:**
- inside an exercise card (flashcard, question, matching pair)
- next to action buttons (`Verificar`, `Próximo`, `Acertei`, `Errei`, `Confirmar`: check, next, got it
  right, got it wrong, confirm)
- between answer options

**It may go:**
- before a session starts (above the trainer)
- after a session ends (on the result screen)
- in the right sidebar (desktop), with ≥ 16px spacing
- between editorial blocks (About page, between paragraphs)

### 5. Strict TypeScript
No implicit `any`; the build must pass with no errors.

### 6. Navigation belongs to `AppLayout`
It already handles the top bar, the bottom nav and the footer. Do not rebuild nav inside a page.

## Todoist

The backlog is the Todoist project "Pingo — Koto & Concursos" (label `koto`); check it when planning or
asked what is left. When you finish something that matches an item there, update it before ending the
session: complete it, correct its description if the work showed it was out of date, or add a task for a
loose end. It is only useful while it matches what was done.

## House conventions

The `hexagram` plugin's skills (architecture, naming, git, testing, workflow and others) are the house
conventions across the owner's repos. Use the matching one when the plugin is installed. When it is not,
this file and `docs/claude/` are the whole standard; the absence of `.claude/rules/` is deliberate.

## Read on demand

- [recurring-defects.md](docs/claude/recurring-defects.md): planning, writing or reviewing a change: what has already broken here twice, how to avoid it and the test that catches it
- [stack-and-layout.md](docs/claude/stack-and-layout.md): choosing a library, or finding where something lives
- [patterns.md](docs/claude/patterns.md): pages, guides, layout, progress functions, training modes, filters, hooks
- [lesson-style.md](docs/claude/lesson-style.md): writing or changing a grammar lesson of the path
- [storage-keys.md](docs/claude/storage-keys.md): reading, adding or renaming a `koto:` key
- [feature-docs.md](docs/claude/feature-docs.md): auth, D1 sync, gamification, tracing, exams, lessons
- [art-standard.md](docs/claude/art-standard.md): drawing or changing a page: materials, paper, buttons, places, Pingo, movement
- [brand.md](docs/claude/brand.md): colors, fonts, the mascot
- [ecosystem.md](docs/claude/ecosystem.md): the sibling repos and the Clerk + D1 pattern they share
- [commit-hook.md](docs/claude/commit-hook.md): what the commit-msg hook removes, and why it may not run
- [docs/deploy.md](docs/deploy.md): deploys, build variables, secrets, the API's failure modes
