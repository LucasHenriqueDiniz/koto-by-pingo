---
status: done
kanban: d69cc6b3-910c-4099-9134-9e2863fbe36d
---

# Slice 4 — Make the Worker check what it is given

`cloudflare/api/index.ts` cast every request body and trusted the result:
`body as SyncPayload`, `body as KanaAttemptInput`, `body as WordAttemptInput`,
`body as ExamAttemptInput`. `as` is erased at compile time, so every field the
handlers read was whatever the client chose to send, and the interfaces in
`types.ts` described an intent nothing enforced. `zod` was not a dependency.

Filed out of `slice-02-scaffolding.md`, which deleted four orval packages built
from a 36-line `openapi.yaml` describing a single `/healthz` route the Worker
has never served. The idea underneath them — one description generating a
server-side validator and a typed client — was the only thing worth keeping.

**Delivers** — the five routes that carry a body reject a malformed one with a
400 before any handler runs, and the request types are inferred from the check
rather than written twice.

## Spec-first, or schemas next to the code

**Hand-written Zod in `api/schemas.ts`, with `z.infer` producing the types.** No
OpenAPI, no codegen step.

What OpenAPI buys is a contract publishable to consumers you do not control, in
languages you do not compile. Here there is one consumer, `progress.remote.ts`,
in the same repo, in the same language, deployed from the same `pnpm run build`.
None of the cost lands on someone the spec would have helped.

What it costs is the thing this repo just deleted: a YAML file that is a second
source of truth, a generator between it and the code, generated files in the
tree, and a toolchain to keep alive. 524 of those 559 lines described a health
check. Nobody noticed for three months, because nothing read them.

Zod-first also inverts the dependency the right way round. The schema is the
definition and the type falls out of it, so `types.ts` cannot drift from what
runs — the exact failure mode of the interfaces it replaces. Spec-first makes
both the schema and the type generated artefacts, and neither can be
hand-corrected without editing the generator's input.

It does not close the door. If these routes ever need a published contract,
`zod-to-openapi` emits one from the schemas that already exist. Going the other
way — recovering hand-written schemas from a spec — is the direction that costs.

Cost paid, measured with `wrangler deploy --dry-run`:

| | Total Upload | gzip |
|---|---|---|
| before | 63.26 KiB | 15.79 KiB |
| after | 190.42 KiB | 36.90 KiB |

`zod@3.25.76` was already in the pnpm catalog and the lockfile — `artifacts/koto`
and `artifacts/mockup-sandbox` both depend on it — so `catalog:` added nothing to
download and waited on no `minimumReleaseAge`. The Worker size limit is 3 MB
gzipped; this uses 1.2% of it.

## How strict each field is

One rule decides it: **a value is an enum only when the Worker itself branches on
it.** That is exactly one field.

- `weakReason` selects a column name in `handlers/vocab.ts` that is interpolated
  into the SQL text, so an open set there is a defect (below).
- `module`, `mode` and `group` are stored and handed back, nothing more. They stay
  bounded strings so the app can ship a new training mode — or a whole new study
  module — without this Worker being redeployed first.
- Ids cannot be empty, except `selectedOptionId` in an exam answer: there an empty
  string is a question left unanswered. Only the exam pages of 2026-06-10 to
  2026-06-24 saved it, through `submitExam` in `services/exams/exams.local.ts`,
  which nothing has called since. The attempts are still in those browsers, and one
  refused answer refuses the whole sync.
- Unknown keys are stripped, not rejected: `.strict()` would turn any additive
  client change into a sync outage until the Worker caught up.
- Counts are non-negative integers because `user_progress_summary` accumulates
  them with `+` and never subtracts. Timestamps are ISO 8601 because the app sorts
  and parses them. Every string is bounded, and each collection caps at 10,000 —
  `syncProgress` turns each element into its own statement in a single `DB.batch`.

## What the probes found that reading the code did not

Both of these were wrong in the first version of this slice, and a local
`wrangler dev` corrected them.

### The `weakReason` lookup does reach the SQL text

`WEAK_REASON_COLUMNS[body.weakReason]` resolves through `Object.prototype`, so
`weakReason: "constructor"` returned the `Object` constructor — truthy, and
interpolated into `UPDATE word_progress SET ... ${weakColumn} = ...`:

```
D1_ERROR: near "Object": syntax error at offset 74: SQLITE_ERROR
```

Not arbitrary injection — the reachable keys are `Object.prototype`'s, none of
which are attacker-authored text — but client input reaching SQL as an
identifier is the primitive, not the payload. It fires only on the branch for a
word that **already has a `word_progress` row**, which is why the first probe,
against a fresh `wordId`, returned `200 {"ok":true}` and looked fine.

### `schema.sql` is not the database, and building an enum on it broke kanji

`module` was first written as `z.enum(['kana','vocabulary','listening','exam'])`,
on the strength of the `CHECK (module IN (...))` in `cloudflare/schema.sql`. The
probe that was supposed to confirm D1 rejecting `'kanji'` returned `200`.

The applied migrations contain **no CHECK constraint at all** —
`grep -c CHECK migrations/0001_initial.sql` is `0`, and `sqlite_master` agrees.
Every `CHECK` in `schema.sql` — on `study_sessions.module` and on all four
`is_correct` columns — exists only in that file, which the README calls "the
complete database schema (reference)".

The app writes `'kanji'` sessions today: `components/kanji/modes/*.tsx` call
`endSession('kanji')`, and `StudySessionRecord['module']` has five values against
`schema.sql`'s four. That enum would have 400'd every sync from anyone who had
opened `/kanji/treinar` — a regression introduced by validating against a file
instead of against the database. `schema.sql` now carries a warning saying so.

## Tests

Against `wrangler dev --local` on a migrated local D1, with the `X-Test-Bypass`
identity from `cloudflare/README.md`. `--local`, not `--remote`: none of this
touches the real `koto_by_pingo`.

| request | before | after |
|---|---|---|
| `weakReason: "constructor"` (word has a row) | 500 `near "Object": syntax error` | 400 `weakReason` |
| `timestamp: "'; DROP TABLE users; --"` | 200, written to `attempted_at` and `last_study_at` | 400 `timestamp` |
| `totalQuestions: "abc"` | 200, row stored with a string in an INTEGER column | 400 `totalQuestions` |
| `attempts: -5, correct: 99` | 200, summary incremented by both | 400, four issues named |
| `correctAnswers: 9999` of `totalQuestions: 1` | 200 | 400 `correctAnswers` |
| `kana: {}` instead of `[]` | 500 `kana is not iterable` | 400 `kana` |
| body `null` | 500 `Cannot read properties of null` | 400 |
| ~100 KB preferences blob | 200, stored | 400, 64 KiB cap |
| `mode` / `module` at 10,000 chars | 200, stored | 400, 64-char cap |
| `module: "kanji"` | 200 | **200** — still syncs |
| a valid body on each of the five routes | 200 | 200 |

Afterwards, `bad_timestamps`, `bad_counters` and `bad_totals` are all 0 in the
local database, and the only `study_sessions` rows are the legitimate ones.

**Done when** `pnpm run typecheck` and `pnpm run build` both exit 0, and no
`as SyncPayload`-style assertion remains in `api/`:

```
grep -c 'body as ' cloudflare/api/index.ts
```

is 0. It was 4.

## Left undone, deliberately

- **The sync is still unbounded in principle.** 10,000 per collection is a cap,
  not pagination. A client that legitimately outgrows it needs `syncProgressToRemote`
  to send in chunks; a bigger number here only moves the wall.
- **`schema.sql` still disagrees with `migrations/`.** It now says so at the top
  rather than being quietly wrong, but reconciling them — either regenerating the
  file from `sqlite_master` or adding the constraints as `0003` — is its own slice
  with its own migration risk.
- **No unit tests.** This package has no test runner and the repo has no test
  infrastructure; adding one is a larger change than this slice. The evidence
  above is an end-to-end run against a real D1 rather than an assertion about one.
