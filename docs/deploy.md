# Deploy

Two Cloudflare projects come out of this one repository, and they are wired
differently. Both deploy on a push to `main`; neither needs a secret in CI.

| | project | source | output |
| --- | --- | --- | --- |
| Site | Pages `koto-by-pingo` | repo root, `pnpm run build` | `artifacts/koto/dist/public` |
| API | Worker `koto-by-pingo` | root directory `cloudflare/`, `npx wrangler deploy` | the Worker itself |
| Voices | R2 bucket `pingo-voices`, at `voz.pingoestudos.com` | `scripts/voices/`, by hand | `japones/v1/<voice>/<file>.mp3` |
| Mockup sandbox | **none — deliberately** | `artifacts/mockup-sandbox` | not published |

Same name, different products. The Pages project serves the site; the Worker
answers on `koto-by-pingo.lucas-hdo.workers.dev`. Both names predate the rename
to Pingo Japonês (decision D12) and stay: a Cloudflare project cannot be renamed
in place, and nobody outside sees them.

## The site's address

The canonical address is **`https://japones.pingoestudos.com`**, a custom domain
on the Pages project (2026-12-13). `koto-by-pingo.pages.dev` still answers, and
the owner points it at the new address with a 301, outside this repo.

The origin is written in three files, and the build checks the first two agree:

| file | what it holds |
| --- | --- |
| `artifacts/koto/public/sitemap.xml` | every `<loc>`; each prerendered page's canonical link and `og:url` come from it |
| `artifacts/koto/index.html` | the canonical link and `og:url` of the routes that are not prerendered; `utils/seo.ts` swaps in the path and keeps this origin |
| `artifacts/koto/public/robots.txt` | the `Sitemap:` line |

`scripts/prerender.mjs` fails the build if a sitemap URL is on another origin than
the canonical link in `index.html`. Moving the site again means changing all
three, plus Search Console and AdSense, plus `SITE_ORIGINS` in
`cloudflare/api/auth.ts`: the Worker takes session tokens only from the origins
listed there (below).

## Why the wrangler config is not at the repo root

`cloudflare/wrangler.toml`, not `./wrangler.toml`. The Pages build runs from the
root, and a root config carrying `main` gets read by the Pages builder as its
own — which is how a sibling project's deploy broke. Keeping it one level down
means each builder only ever sees the config meant for it.

`.gitignore` still ignores `wrangler.toml` generally, with an exception for this
one path. The blanket rule sat under a "Environment secrets" heading, which was
the confusion: a wrangler config holds bindings and ids. Secrets go through
`wrangler secret put` and never touch a file.

## The API is cross-origin, and that is a configuration, not an accident

The app fetches `${VITE_API_BASE_URL}/api/...`. That variable is set on the
**Pages project**, not in a file, because Vite inlines it at build time — so
changing it requires a rebuild, not just a redeploy.

CORS keeps no list of allowed origins: `cloudflare/api/cors.ts` echoes the
request's `Origin` back, and every route except the preflight needs a Clerk
token anyway. The token is where the origin is checked. A session token minted
in a browser names the page's origin in its `azp` claim, and `auth.ts` takes
only `https://japones.pingoestudos.com`, `https://koto-by-pingo.pages.dev` and
whatever the optional `EXTRA_AUTHORIZED_PARTIES` var adds (comma-separated). That
list matters because the Clerk instance is shared: without it, a token minted on
pingoestudos.com would be taken here too. A token with no `azp` passes, because a
native app's may come without one.

Leaving it empty is the failure worth knowing about. The request then goes to the
app's own origin, which answers with a page: `404.html` in production, and the
app itself with a `200` on a local server. There `response.ok` is true, and the
only symptom is `Unexpected token '<'` out of `response.json()`. `authedFetch`
checks the content type for exactly this reason and names the cause instead.

## Addresses, and the one header

An address answers `200` when it has a file: every page in `public/sitemap.xml` is
prerendered, and the routes only the browser can draw, such as `/kana/treinar`, are
listed in `scripts/browser-routes.mjs`. Any other gets `404.html` with a `404`. A new
route needs to be in one of the two: `src/routes.test.ts` fails without it.

`public/_headers` sends `Strict-Transport-Security` for a year, without
`includeSubDomains`: it binds the host that answered and no other. A browser that
saw it refuses plain HTTP until then, so taking the line out is not enough to undo
it: send `max-age=0` instead.

## The site's build variables

They live on the **Pages project**, not in a file, because Vite inlines
`import.meta.env.VITE_*` at build time — so changing one requires a rebuild,
not a redeploy of the same artefact.

| variable | value | what is missing without it |
| --- | --- | --- |
| `VITE_CLERK_PUBLISHABLE_KEY` | the `pk_live_…` of the family's production Clerk app "Pingo" | accounts: no "Entrar", no sync |
| `VITE_API_BASE_URL` | the Worker's URL | progress sync only |
| `VITE_PINGO_ACCOUNT_API_URL` | the URL of the Pingo account's API, another Worker | an account with no ads still gets them. **Not set yet**: that API has no `/api/me/plan` in production. Before setting it, sign in with an account that has no ads and look at the page: Google's help says `pauseAdRequests` stops the requests of its tag, and names no exception for Auto ads, the only ones this site shows, but nobody here has seen it |

A build without the Clerk key is the site with no accounts
(`ACCOUNTS_ENABLED` in `src/services/auth/auth.clerk.ts`): Clerk is not mounted,
no page offers sign-in, `/entrar` goes to the front page, and every drill works
on localStorage. That is how a Pages preview builds, since the key is set for
Production only. The pingoestudos.com site treats a build without its key the
same way.

It used to be load-bearing. Until 2026-12-15 `src/main.tsx` threw
`Missing VITE_CLERK_PUBLISHABLE_KEY` before rendering, and every deployment
between 2026-06-12 and 2026-09-02 published a blank page because the variable
was never set; it was found by opening the site. The failure is now quieter:
a production build that loses the key still works, but shows no "Entrar". If
the button disappears from the live site, check this variable first.

The Clerk key is *publishable*: it ships in client JavaScript by design and is
not a secret. Since December 2026 it is the key of the family's production Clerk
app "Pingo" (Frontend API `https://clerk.pingoestudos.com`), the same key
pingoestudos.com uses, so Pingo Japonês and pingoestudos.com share accounts: one
sign-up works on both. Before that the site ran on "Koto", a Clerk development
instance (`pk_test_…`). Its accounts do not carry over: progress synced under one
stays in D1 under that old user id. The progress is still in the browser's
localStorage, and goes to the new account on the next sign-in.

The key is set on the Pages project, never in a file. The Worker needs nothing
from Clerk but public values (below).

## The Android release

The Android app (plan play-app) does not go to Play from here. `.github/workflows/android.yml` builds a debug APK on
every pull request; `.github/workflows/android-release.yml`, started by hand, builds the signed bundle (AAB) that the
owner uploads in the Play Console. It checks the bundle first (`artifacts/koto/scripts/check-aab/`): package, version
code, target SDK, key, permissions, pages of 16 KB, and that the ads are the ones asked for.

| `ads` | for | what is in it |
| --- | --- | --- |
| `test` (default) | the internal and the closed test | only Google's test ads. Strangers tap everything there, and a stranger's tap on a real ad is invalid traffic |
| `real` | production, and nothing else | the owner's AdMob app and banner |

A bundle with test ads is never promoted to production: build another one with `real`. The version code is the number of
the run, so it rises on its own, and a run that failed only skips a number. **Never rename or recreate the workflow
file:** its run number would go back to 1, and Play refuses a number it has seen.

### What only the owner can do, once

1. **Make the upload key**, on his own computer. The password is asked for twice and never typed in a command. For the
   name and the other questions any answer does, since nobody sees it; the last one wants `yes` (or `sim`).

   ```bash
   mkdir -p ~/pingo-chaves && chmod 700 ~/pingo-chaves
   keytool -genkeypair -v -storetype PKCS12 -keystore ~/pingo-chaves/pingo-japones-upload.keystore \
     -alias upload -keyalg RSA -keysize 2048 -validity 10000
   ```

   The alias has to be `upload`. Keep the file and the password in two safe places (a password manager and a copy off
   this computer). If the key is lost, the app is not: with Play App Signing, which every new app uses, Google holds the
   key that signs what people install, and the owner asks for a new upload key in the Console, which takes some days.
2. **Store the two secrets.** The second command asks for the password; nothing is left in the shell's history.

   ```bash
   base64 < ~/pingo-chaves/pingo-japones-upload.keystore | gh secret set UPLOAD_KEYSTORE_BASE64 -R LucasHenriqueDiniz/koto-by-pingo
   gh secret set UPLOAD_KEYSTORE_PASSWORD -R LucasHenriqueDiniz/koto-by-pingo
   ```

3. **Only before production:** create the app and a banner in the AdMob console, and store the two ids. The app's has a `~` in it, the
   banner's a `/`; each command asks for its own.

   ```bash
   gh secret set ADMOB_APP_ID -R LucasHenriqueDiniz/koto-by-pingo
   gh secret set VITE_ADMOB_BANNER_UNIT -R LucasHenriqueDiniz/koto-by-pingo
   ```

### Each release

```bash
gh workflow run android-release.yml -R LucasHenriqueDiniz/koto-by-pingo -f ads=test -f key=upload
```

It takes about ten minutes. When the run is green in the Actions tab, download the bundle of the newest one:

```bash
RUN=$(gh run list -R LucasHenriqueDiniz/koto-by-pingo --workflow android-release.yml --limit 1 --json databaseId --jq '.[0].databaseId')
gh run download "$RUN" -R LucasHenriqueDiniz/koto-by-pingo --dir ~/Downloads/pingo-japones-$RUN
```

To build again, start a new run: "Re-run" keeps the version code, so the job refuses it. The bundle stays 14 days, and
one with the real ads a single day: the repository is public, so anyone signed in to GitHub can download it. The summary of the run has the SHA-256 of the key: from the second upload on, it has to be
the same as in the Console (**App integrity → Upload key certificate**).

`-f key=throwaway` needs no secret: it signs with a key made in the run and lost with it, to test the job itself. Its
file is named `NOT-FOR-PLAY`, and it never takes the real ads. Do not upload it: the first upload decides which key Play
takes from then on.

**Secrets and a public repository.** The job runs only by hand, which takes write access. The keystore reaches one step
and is erased at its end, the password never goes on a command line, and the third-party actions are pinned by commit.
Without a key, Gradle refuses to build a release; it never falls back to the debug key.

### The AdMob ids

| variable | read by | value | without it |
| --- | --- | --- | --- |
| `ADMOB_APP_ID` | `android/app/build.gradle`, into the manifest | `ca-app-pub-…~…` | Google's test app |
| `VITE_ADMOB_BANNER_UNIT` | `src/main.android.tsx`, inlined by Vite | `ca-app-pub-…/…` | Google's test banner |

Every build but a production one serves Google's **test** ads, and must: a real ad in a test build is invalid traffic,
the quickest way to get the AdMob account suspended. Both ids are checked for the right shape; anything else falls back
to the test id. A debug build takes the test app id whatever is set. Neither is a secret in the strict sense (both end
up in the APK), but they stay out of the repo so that no other build can pick them up. A build with only one of them
fails to show ads, since a unit only serves its own app; the check of the bundle fails it.

`VITE_ADMOB_TEST_DEVICE_IDS` (hashed ids, comma-separated) is for a test build on a real phone:
UMP's EEA simulation, which shows the consent form, only applies to a registered test device. An
emulator is one already. Logcat prints a phone's hashed id when UMP is asked.

## Bindings and secrets

`DB` binds the `koto_by_pingo` D1 database, declared in the config with its id.
Migrations are applied by hand (`npx wrangler d1 migrations apply koto_by_pingo --remote`, from
`cloudflare/`), before the merge that needs them: they only add, so the Worker on the air keeps working.
Write down the way back first: `npx wrangler d1 time-travel info koto_by_pingo`.

No Clerk secret is needed in production. `cloudflare/api/auth.ts` verifies each
session token against the public JWKS of the Pingo instance, picking the key by
the token's `kid`, and checks RS256, `iss`, `exp` and `nbf` (5 seconds of clock
skew) and `azp`. Two vars in `[vars]` in `cloudflare/wrangler.toml` drive it, both
public and in git:

| var | value |
| --- | --- |
| `CLERK_ISSUER` | `https://clerk.pingoestudos.com` |
| `CLERK_JWKS_URL` | `https://clerk.pingoestudos.com/.well-known/jwks.json` |

The Worker fetches the JWKS once per isolate and keeps it for ten minutes; a
token with a `kid` it does not hold makes it fetch again, which is how a rotated
key is picked up. A `CLERK_SECRET_KEY` left on the Worker from the Koto days is
never read while `CLERK_ISSUER` is set, and can be deleted. Only when
`CLERK_ISSUER` is empty does `auth.ts` fall back to `CLERK_SECRET_KEY`, which is
how a local `wrangler dev` checks tokens of the Koto development instance
(`cloudflare/README.md`).

Every failure answers 401, indistinguishable from a missing Authorization
header: a token from another instance, an expired one, one minted on an origin
not in the list above, or a JWKS the Worker cannot reach. When the client sends a
token and still gets 401, decode the token (its payload is plain base64) and
compare `iss` and `azp` with the lists above before debugging the client.

## The recorded voices

The mp3 files the app reads aloud with are in R2, in the bucket `pingo-voices`, which answers at
`https://voz.pingoestudos.com` (a custom domain of the bucket; the `r2.dev` address stays off). A push does not
touch them: they are made and sent by hand, and `scripts/voices/README.md` says how. They are not in the Pages
project because they pass its 20,000 files, nor in git because nobody reads a diff of audio.

```bash
cd .voices/site                       # what pack.py wrote; upload.json lists each file and its key
../../cloudflare/node_modules/.bin/wrangler r2 bulk put pingo-voices --remote --filename upload.json \
  --content-type audio/mpeg --cache-control "public, max-age=31536000, immutable"
```

- **Cost:** R2 gives 10 GB and 10 million reads a month for free on the whole account, and reading out of it costs
  nothing. Cloudflare's cache answers most of the reads before R2 does.
- **If the bucket is gone or down**, the voice of the device reads. Nothing else depends on it.
- **To go back to the voice of the device for everybody**, make `withVoices` return the device's speech
  (`adapters/recorded/withVoices.ts`), or revert the pull request that added it.

## The mockup sandbox is not published, and that is a decision

`artifacts/mockup-sandbox` is a second Vite app with its own build. It is a gallery of shadcn/ui
components — 70 files, no API call anywhere in `src/`, no key, no secret, nothing that reads or
writes real data. Checked 2026-09-04 before deciding, which is the order the slice asked for:
whether it holds anything not meant to be seen is a question you answer *first*, not after the URL
exists.

It stays local because publishing it would buy nothing and cost something. Nothing outside this
repo links to a component gallery, so it would earn no visitors; it would add a second Pages
project to watch, a public URL showing unfinished design, and one more deploy that can break
without anyone noticing. This project is a POC with one owner — the scarce resource is attention,
not hosting.

It cannot rot unnoticed. `pnpm run typecheck` covers `./artifacts/**`, so the sandbox is
typechecked on every CI run exactly like the site is. That is the whole reason "not published" is
safe to write down rather than a way of forgetting about it.

To publish it later: a Pages project with `artifacts/mockup-sandbox` as the root directory, and a
row in the table above. Delete this section when that happens — a file that says both things is
worse than one that says neither.
