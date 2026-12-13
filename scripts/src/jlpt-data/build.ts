/**
 * Generates the JLPT word and kanji lists the app loads per level, from the open data vendored in
 * scripts/sources and the pt-BR meanings in ./glosses. Output: artifacts/koto/src/data/open/jlpt/.
 *
 *   node scripts/src/jlpt-data/build.ts              write the files
 *   node scripts/src/jlpt-data/build.ts --check      fail if the files on disk are not what this would write
 *   node scripts/src/jlpt-data/build.ts --spellings  list the words shown with a spelling other than Waller's
 *
 * The two extracts in scripts/sources come from extract-kanjidic.ts and extract-jmdict.ts; scripts/sources/README.md
 * says how to refresh them each month.
 *
 * The output is CC BY-SA 4.0, like JMdict and KANJIDIC2 (decision D10 in docs/architecture/ARCHITECTURE.md).
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { UsuallyKanaExtract } from './extract-jmdict.ts';
import type { KanjiExtract } from './extract-kanjidic.ts';
import { kanaToRomaji } from './romaji.ts';
import { GLOSSES, JLPT_LEVELS, REPO, SOURCES, readKanjiList, readPipeFile, readSpellings, readWordRows } from './sources.ts';
import type { JlptLevel, WordRow } from './sources.ts';
import { CORRECTIONS, KANA_WORDS, LEFT_OUT, SPELLINGS } from './spelling.ts';

const OUT = join(REPO, 'artifacts', 'koto', 'src', 'data', 'open', 'jlpt');

interface Word {
  id: string;
  written: string;
  kana: string;
  romaji: string;
  meaningPt: string;
  meaningEn: string;
}

interface Kanji {
  character: string;
  strokes: number;
  onyomi: string[];
  kunyomi: string[];
  meaningPt: string;
  meaningEn: string;
}

const HAS_KANJI = /[㐀-鿿豈-﫿々]/;

/** One JMdict entry can be on two levels with different readings, so a row is its id, kana and spelling. */
const usuallyKanaKey = (row: { id: string; kana: string; kanji: string }) => `${row.id} ${row.kana} ${row.kanji}`;

/** The words JMdict marks "usually written in kana", by row id (scripts/sources/jmdict, made by extract-jmdict.ts). */
function readUsuallyKana(): Set<string> {
  const extract = JSON.parse(readFileSync(join(SOURCES, 'jmdict', 'jlpt-usually-kana.json'), 'utf8')) as UsuallyKanaExtract;
  const rows = JLPT_LEVELS.flatMap((level) => readWordRows(level)).filter((row) => row.kanji);
  if (rows.length !== extract.rowsChecked) {
    throw new Error(`The word lists changed since scripts/sources/jmdict/jlpt-usually-kana.json was made; rerun extract-jmdict.ts`);
  }
  return new Set(extract.usuallyKana.map((entry) => usuallyKanaKey(entry)));
}

const USUALLY_KANA = readUsuallyKana();

function chooseSpelling(row: WordRow, rows: WordRow[], spellings: Map<string, string[]>): string {
  const correction = CORRECTIONS[row.id];
  if (correction) return correction.written;
  if (SPELLINGS[row.id]) return SPELLINGS[row.id];
  if (USUALLY_KANA.has(usuallyKanaKey(row)) || KANA_WORDS.has(row.id) || !row.kanji) return row.kana;
  const listed = spellings.get(row.kana) ?? [];
  if (listed.includes(row.kanji)) return row.kanji;
  const otherWords = new Set(rows.filter((other) => other.kana === row.kana && other.id !== row.id).map((other) => other.kanji));
  const others = listed.filter((spelling) => spelling !== row.kana && !otherWords.has(spelling));
  if (others.length === 1) return others[0];
  if (listed.includes(row.kana)) return row.kana;
  return row.kanji;
}

function readGlosses(level: JlptLevel): Map<string, { kana: string; pt: string; en?: string }> {
  const glosses = new Map<string, { kana: string; pt: string; en?: string }>();
  for (const [id, kana, pt, en] of readPipeFile(join(GLOSSES, `${level}.txt`))) {
    if (!id || !kana || !pt) throw new Error(`glosses/${level}.txt: incomplete line for ${id}`);
    if (glosses.has(id)) throw new Error(`glosses/${level}.txt: ${id} appears twice`);
    glosses.set(id, { kana, pt, en: en || undefined });
  }
  return glosses;
}

function buildWords(level: JlptLevel, problems: string[]): Word[] {
  const rows = readWordRows(level);
  const spellings = readSpellings(level);
  const glosses = readGlosses(level);
  const words: Word[] = [];
  for (const row of rows) {
    if (LEFT_OUT[`${level} ${row.id}`]) continue;
    const gloss = glosses.get(row.id);
    if (!gloss) {
      problems.push(`${level}: no pt-BR meaning for ${row.id} ${row.kana} (${row.kanji || 'kana'})`);
      continue;
    }
    if (gloss.kana !== row.kana) problems.push(`${level}: ${row.id} is ${row.kana} in the source, ${gloss.kana} in the glosses`);
    glosses.delete(row.id);
    words.push({
      id: row.id,
      written: chooseSpelling(row, rows, spellings),
      kana: row.kana,
      romaji: kanaToRomaji(row.kana),
      meaningPt: gloss.pt,
      meaningEn: CORRECTIONS[row.id]?.meaningEn ?? gloss.en ?? row.definition,
    });
  }
  for (const id of glosses.keys()) problems.push(`${level}: glosses/${level}.txt has ${id}, which the source does not`);
  return words;
}

function readKanjiSource(): Map<string, KanjiExtract['characters'][number]> {
  const extract = JSON.parse(readFileSync(join(SOURCES, 'kanjidic2', 'jlpt-kanji.json'), 'utf8')) as KanjiExtract;
  return new Map(extract.characters.map((character) => [character.literal, character]));
}

/** KANJIDIC2 marks okurigana with a dot (ひと.つ); the app shows them in brackets (ひと(つ)). */
function formatKunyomi(reading: string): string {
  const [stem, okurigana] = reading.split('.');
  return okurigana ? `${stem}(${okurigana})` : stem;
}

function buildKanji(level: JlptLevel, problems: string[]): Kanji[] {
  const source = readKanjiSource();
  const meanings = new Map(readPipeFile(join(GLOSSES, 'kanji.txt')).map(([character, pt]): [string, string] => [character, pt]));
  return readKanjiList(level).map((character) => {
    const entry = source.get(character);
    if (!entry) throw new Error(`${character} is missing from scripts/sources/kanjidic2/jlpt-kanji.json; rerun extract-kanjidic.ts`);
    const meaningPt = meanings.get(character);
    if (!meaningPt) problems.push(`${level}: no pt-BR meaning for the kanji ${character}`);
    return {
      character,
      strokes: entry.strokes,
      onyomi: entry.onyomi,
      kunyomi: entry.kunyomi.map(formatKunyomi),
      meaningPt: meaningPt ?? '',
      meaningEn: entry.meaningsEn.filter((meaning) => !meaning.includes('radical (no.')).slice(0, 3).join(', '),
    };
  });
}

/** One entry per line, so a change to one word is a one-line diff. */
function toJson(entries: object[]): string {
  return `[\n${entries.map((entry) => JSON.stringify(entry)).join(',\n')}\n]\n`;
}

function checkWords(level: JlptLevel, words: Word[], problems: string[]): void {
  for (const word of words) {
    if (!/^[a-z' ]+$/.test(word.romaji)) problems.push(`${level}: odd romaji "${word.romaji}" for ${word.kana}`);
    if (word.written !== word.kana && !HAS_KANJI.test(word.written) && !/[ァ-ヶ]/.test(word.written)) {
      problems.push(`${level}: ${word.id} is shown as ${word.written}, which is neither kanji nor its kana ${word.kana}`);
    }
  }
}

const args = new Set(process.argv.slice(2));
const problems: string[] = [];
const files = new Map<string, string>();
const summary: Array<{ level: JlptLevel; words: number; kanji: number }> = [];

for (const level of JLPT_LEVELS) {
  const words = buildWords(level, problems);
  checkWords(level, words, problems);
  const kanji = buildKanji(level, problems);
  files.set(join(OUT, level, 'words.json'), toJson(words));
  files.set(join(OUT, level, 'kanji.json'), toJson(kanji));
  summary.push({ level, words: words.length, kanji: kanji.length });

  if (args.has('--spellings')) {
    const rows = new Map(readWordRows(level).map((row) => [row.id, row]));
    for (const word of words) {
      const original = rows.get(word.id)!.kanji || word.kana;
      if (word.written !== original) console.log(`${level} ${word.id} ${word.kana}: ${original} → ${word.written}`);
    }
  }
}

files.set(join(OUT, 'summary.json'), toJson(summary));

if (problems.length > 0) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} problem(s); nothing written.`);
  process.exit(1);
}

if (args.has('--spellings')) process.exit(0);

if (args.has('--check')) {
  const stale = [...files].filter(([path, content]) => !existsSync(path) || readFileSync(path, 'utf8') !== content);
  if (stale.length > 0) {
    console.error(`Out of date, run node scripts/src/jlpt-data/build.ts:\n${stale.map(([path]) => path).join('\n')}`);
    process.exit(1);
  }
  console.log(`JLPT data is up to date (${files.size} files).`);
} else {
  for (const [path, content] of files) {
    mkdirSync(join(path, '..'), { recursive: true });
    writeFileSync(path, content);
  }
  console.log(`Wrote ${files.size} files to ${OUT}`);
}
