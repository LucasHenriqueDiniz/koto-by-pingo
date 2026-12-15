# Pingo Japonês

**"Japonês em pequenos treinos diários."** — Japanese in small daily drills.

Pingo Japonês is a web app for practising Japanese: kana, kanji, vocabulary, listening and
JLPT-style mock exams, at **https://japones.pingoestudos.com**. It is made for Brazilian beginners:
the interface and the learning content are pt-BR first, with English second.

It works with no account: progress stays in the browser's `localStorage`. Signing in is optional and
adds one thing, sending that progress to the account.

---

## About the brand

Pingo Japonês is part of **Pingo**, a Brazilian family of free study apps at
[pingoestudos.com](https://pingoestudos.com), beside Pingo ENEM and Pingo CNH. Until 2026-12-13 it
was called "Koto" (or "Koto by Pingo"), which is why the repository, the Cloudflare projects and
the code still say `koto` (decision D12 in `docs/architecture/ARCHITECTURE.md`).

The **Pingo** mascot is a navy penguin drawn as a sticker, the same in every Pingo app. Here he shows
up as **Pingo-sensei**, the guide for the Japanese studies.

---

## Running locally

```bash
# Install the dependencies
pnpm install

# Start the dev server, at http://localhost:5173
pnpm --filter @workspace/koto run dev
```

The app runs without any key: it is then the site with no accounts, which is all a drill needs. To
work on sign-in, put the publishable key of the Koto development instance in
`artifacts/koto/.env.local`, which git ignores (the production instance, "Pingo", refuses `localhost`):

```
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
```

The API is optional; `cloudflare/README.md` says how to run it.

---

## Production build

```bash
pnpm --filter @workspace/koto run build
```

The build lands in `artifacts/koto/dist/public`. A push to `main` publishes both the site and the
API: see `docs/deploy.md`.

---

## Project structure

| Folder | What it is |
|---|---|
| `artifacts/koto/` | the app: React 19, Vite, TypeScript, Tailwind CSS, Wouter |
| `cloudflare/` | the API (Workers + D1) that stores the progress of signed-in users |
| `artifacts/mockup-sandbox/` | a gallery of components, not published |
| `docs/` | architecture and decisions, plans, deploy |

`docs/claude/stack-and-layout.md` goes one level deeper, and `CLAUDE.md` holds the rules of the code.

---

## License

Property of Pingo Estudos. Personal and educational use permitted.
