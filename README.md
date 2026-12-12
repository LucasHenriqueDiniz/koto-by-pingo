# Koto by Pingo

**"Japonês em pequenos treinos diários."** — Japanese in small daily drills.

Koto by Pingo is a web app for practising Japanese: kana, kanji, vocabulary, listening and
JLPT-style mock exams. It is made for Brazilian beginners: the interface and the learning content
are pt-BR first, with English second.

It works with no account: progress stays in the browser's `localStorage`. Signing in is optional and
adds one thing, sending that progress to the account.

---

## About the brand

Koto is a product of Pingo Concursos, a Brazilian brand for exam and certification prep.

The **Pingo** mascot is a black penguin. In Koto he shows up as **Pingo-sensei**, the guide for the
Japanese studies.

---

## Running locally

```bash
# Install the dependencies
pnpm install

# Start the dev server, at http://localhost:5173
pnpm --filter @workspace/koto run dev
```

The app needs a Clerk publishable key to open, even for someone who never signs in. Put it in
`artifacts/koto/.env.local`, which git ignores:

```
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
```

Without it the page is blank, and the reason is only in the browser console.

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

Property of Pingo Concursos. Personal and educational use permitted.
