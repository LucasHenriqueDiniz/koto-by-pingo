# Open data sources

Files copied from public repositories, read by `scripts/src/jlpt-data/`. Nothing here is code;
nothing here is run. Each folder keeps the licence it came with and a `SOURCE.md` saying where it
came from and which commit.

| folder | what | licence |
|---|---|---|
| `yomitan-jlpt-vocab/` | Jonathan Waller's JLPT N5, N4 and N3 word lists, matched to JMdict entries | CC BY-SA 4.0 (data from Waller, CC BY; JMdict, CC BY-SA 4.0) |
| `jlpt-kanji-waller/` | Jonathan Waller's JLPT N5, N4 and N3 kanji lists, as CSV | data CC BY (Waller); repository MIT |
| `kanjidic2/` | stroke counts, readings and English meanings for those kanji | CC BY-SA 4.0 (EDRDG) |

What the app builds from them is CC BY-SA 4.0 and lives in `artifacts/koto/src/data/open/`, with
its own `LICENSE.md`. The app credits every source on `/creditos`.
