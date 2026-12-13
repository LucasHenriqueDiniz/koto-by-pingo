# Open data sources

Files copied from public repositories, read by `scripts/src/jlpt-data/`. Nothing here is code;
nothing here is run. Each folder keeps the licence it came with and a `SOURCE.md` saying where it
came from and which commit.

| folder | what | licence |
|---|---|---|
| `yomitan-jlpt-vocab/` | Jonathan Waller's JLPT N5 to N1 word lists, matched to JMdict entries | CC BY-SA 4.0 (data from Waller, CC BY; JMdict, CC BY-SA 4.0) |
| `jlpt-kanji-waller/` | Jonathan Waller's JLPT N5 to N1 kanji lists, as CSV | data CC BY (Waller); repository MIT |
| `kanjidic2/` | stroke counts, readings and English meanings for those kanji | CC BY-SA 4.0 (EDRDG) |
| `jmdict/` | which words on those lists JMdict marks "usually written in kana" | CC BY-SA 4.0 (EDRDG) |

What the app builds from them is CC BY-SA 4.0 and lives in `artifacts/koto/src/data/open/`, with
its own `LICENSE.md`. The app credits every source on `/creditos`.

## Monthly update

The EDRDG licence asks for "a procedure for regular updating of the data from the most recent
versions available" (§4, https://www.edrdg.org/edrdg/licence.html; once a month for a web
server). Once a month, on the first working day:

1. Check https://github.com/stephenmk/yomitan-jlpt-vocab for new commits. If there are any, copy
   the changed files over the ones in `yomitan-jlpt-vocab/` and update the commit in its `SOURCE.md`.
2. Download the newest `kanjidic2-all-*.json.zip` and `jmdict-eng-*.json.zip` from
   https://github.com/scriptin/jmdict-simplified/releases, unzip them outside the repo and run
   `node scripts/src/jlpt-data/extract-kanjidic.ts <path to kanjidic2-all-*.json>` and
   `node scripts/src/jlpt-data/extract-jmdict.ts <path to jmdict-eng-*.json>`.
3. Run `node scripts/src/jlpt-data/build.ts`. It stops and lists every word that lost its pt-BR
   meaning or changed kana; fix `scripts/src/jlpt-data/glosses/` and run it again.
4. Run `node scripts/src/jlpt-data/build.ts --spellings` and read the spellings that changed.
5. Update the dates in the `SOURCE.md` files, build the app (`pnpm run build`) and open a PR
   titled "chore(data): monthly JMdict and KANJIDIC2 update".

Waller's lists have not changed in years; their copies only change if he publishes a new version.
