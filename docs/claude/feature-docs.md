# Feature documentation

The `TODO_*.md` files are planning notes and some predate the code. Where one disagrees with the code or with
this table, the code wins.

| File | Subject | Where it stands |
|------|---------|--------|
| `docs/TODO_CLERK_AUTH.md` | Sign-in with Clerk | built |
| `docs/TODO_CLOUDFLARE_D1.md` | D1 + Workers backend | built and deployed (`docs/deploy.md`) |
| `docs/TODO_GAMIFICATION.md` | Streak, XP/level, achievements | **not built**. The placeholders were removed on 2026-12-09, because the AdSense audit counts "coming soon" UI as thin content: add the UI back only with real data |
| `docs/TODO_TRACING.md` | Stroke tracing | partly built: animated stroke order on `/kana/aprender`, a free drawing canvas in the tracing mode, and the notebook's board (`components/notebook/WritingBoard.tsx`: lessons, landing, kana dialog), which checks each stroke's place and direction against KanjiVG |
| `docs/TODO_EXAMS.md` | JLPT mock exams | Five minis are live, N5 to N1: 16 questions in N5 and N4, 12 in the others |
| `docs/TODO_AULAS_EXTRAS.md` | Video lessons | **not built**. `/aulas` redirects to `/guias` |

Do not start an unbuilt part without being asked.
