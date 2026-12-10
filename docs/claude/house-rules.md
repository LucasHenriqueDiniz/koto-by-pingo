## Where the house rules come from

The conventions this repo follows are **skills in the `hexagram` plugin, not files on disk**. The
plugin is installed once per machine, and the repo picks up whatever version the person who cloned
it has installed. `hexagram` ships these skills, and they are the rules for this repo:

| skill | covers |
|---|---|
| `architecture` | the Deterministic Hexagon — where a file goes, ports, use cases |
| `naming` | what to call a folder, repo, resource, state key, slug |
| `git` | commits, branches, submodules, history |
| `language` | everything in the repo is written in English (see the note below) |
| `testing` | what to test at which layer, fakes vs. real infrastructure |
| `clean-code` | naming, function and file size, error handling |
| `diagrams` | C4 notation, Excalidraw, generator vs. hand-owned files |
| `workflow` | pitch → research → decision → plan → implement → postmortem |
| `terraform` | stack layout, remote state, when a resource earns a module |
| `setup-machine` | machine-level setup |
| `research` | how to look something up before deciding on it |
| `postmortem` | the record written when work closes out |
| `lint` | formatting, lint rules and types across the stack |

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
