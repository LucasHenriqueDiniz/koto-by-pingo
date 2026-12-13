# KANJIDIC2 extract

- Dictionary: KANJIDIC2, https://www.edrdg.org/wiki/index.php/KANJIDIC_Project
- Licence: CC BY-SA 4.0, Electronic Dictionary Research and Development Group
  (https://www.edrdg.org/edrdg/licence.html). Apps that use it must credit it on a screen of their
  own and keep it reasonably current.
- File read: `kanjidic2-all-3.6.2.json` from https://github.com/scriptin/jmdict-simplified/releases
  (dictionary date 2026-12-07).

`jlpt-kanji.json` is a cut of that file, made by `scripts/src/jlpt-data/extract-kanjidic.ts`: only
the kanji on the lists in `../jlpt-kanji-waller`, and only stroke count, on and kun readings and
English meanings. It is refreshed monthly (`../README.md`, "Monthly update"): download a newer
`kanjidic2-all` file and run

    node scripts/src/jlpt-data/extract-kanjidic.ts <path to kanjidic2-all-*.json>
