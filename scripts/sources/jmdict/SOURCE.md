# JMdict extract

- Dictionary: JMdict, https://www.edrdg.org/wiki/index.php/JMdict-EDICT_Dictionary_Project
- Licence: CC BY-SA 4.0, Electronic Dictionary Research and Development Group
  (https://www.edrdg.org/edrdg/licence.html). Apps that use it must credit it on a screen of their
  own and keep it reasonably current.
- File read: `jmdict-eng-3.6.2+20261208010459.json.zip` (11.6 MB; 118.5 MB unzipped) from
  https://github.com/scriptin/jmdict-simplified/releases (dictionary date 2026-12-07).

`jlpt-usually-kana.json` is a cut of that file, made by `scripts/src/jlpt-data/extract-jmdict.ts`:
for every word on the lists in `../yomitan-jlpt-vocab` that has a kanji spelling, whether JMdict
marks its main sense "uk" (word usually written using kana alone). Only the words it marks are
kept, with their id, kana and Waller's spelling. The generator shows them in kana.

It is refreshed monthly (`../README.md`, "Monthly update"): download a newer `jmdict-eng` file (not
`jmdict-eng-common`) and run

    node scripts/src/jlpt-data/extract-jmdict.ts <path to jmdict-eng-*.json>
