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
import { GLOSSES, JLPT_LEVELS, REPO, SOURCES, kanjiOf, readKanjiList, readPipeFile, readSpellings, readWordRows } from './sources.ts';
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

/** What JMdict says about the words on the lists (scripts/sources/jmdict, made by extract-jmdict.ts). */
function readJmdictExtract(): { usuallyKana: Set<string>; dictionarySpellings: Map<string, string> } {
  const extract = JSON.parse(readFileSync(join(SOURCES, 'jmdict', 'jlpt-usually-kana.json'), 'utf8')) as UsuallyKanaExtract;
  const rows = JLPT_LEVELS.flatMap((level) => readWordRows(level)).filter((row) => row.kanji);
  if (rows.length !== extract.rowsChecked) {
    throw new Error(`The word lists changed since scripts/sources/jmdict/jlpt-usually-kana.json was made; rerun extract-jmdict.ts`);
  }
  return {
    usuallyKana: new Set(extract.usuallyKana.map((entry) => usuallyKanaKey(entry))),
    dictionarySpellings: new Map(extract.dictionarySpellings.map((entry) => [usuallyKanaKey(entry), entry.written])),
  };
}

const JMDICT = readJmdictExtract();

/** Which rule of spelling.ts picked a word's spelling; only `kana` and `dictionary` are undone for a clash. */
type SpellingRule = 'hand' | 'kana' | 'dictionary' | 'list';

/**
 * Rules 1 to 6 of spelling.ts. With `literal`, rules 3 and 5 are skipped for a word that has a kanji
 * spelling: settleSpellings uses it when those rules made two words look the same.
 */
function chooseSpelling(
  level: JlptLevel,
  row: WordRow,
  rows: WordRow[],
  spellings: Map<string, string[]>,
  literal = false,
): { written: string; rule: SpellingRule } {
  const correction = CORRECTIONS[row.id];
  if (correction) return { written: correction.written, rule: 'hand' };
  const byHand = SPELLINGS[`${level} ${row.id}`] ?? SPELLINGS[`${row.id} ${row.kana}`] ?? SPELLINGS[row.id];
  if (byHand) return { written: byHand, rule: 'hand' };
  if (!row.kanji) return { written: row.kana, rule: 'list' };
  if (!literal) {
    if (JMDICT.usuallyKana.has(usuallyKanaKey(row)) || KANA_WORDS.has(row.id)) return { written: row.kana, rule: 'kana' };
    const dictionary = JMDICT.dictionarySpellings.get(usuallyKanaKey(row));
    if (dictionary) return { written: dictionary, rule: 'dictionary' };
  }
  const listed = spellings.get(row.kana) ?? [];
  if (listed.includes(row.kanji)) return { written: row.kanji, rule: 'list' };
  const otherWords = new Set(rows.filter((other) => other.kana === row.kana && other.id !== row.id).map((other) => other.kanji));
  const others = listed.filter((spelling) => spelling !== row.kana && !otherWords.has(spelling));
  if (others.length === 1) return { written: others[0], rule: 'list' };
  if (!literal && listed.includes(row.kana)) return { written: row.kana, rule: 'list' };
  return { written: row.kanji, rule: 'list' };
}

interface Built {
  level: JlptLevel;
  row: WordRow;
  word: Word;
  rule: SpellingRule;
  rows: WordRow[];
  spellings: Map<string, string[]>;
}

/**
 * Rule 7 of spelling.ts. Words of one level that rule 3 or 5 made look the same, with one spelling and
 * reading (つける for 着ける and 点ける), go back to Waller's kanji.
 */
function settleSpellings(built: Built[]): void {
  const clashes = new Map<string, Built[]>();
  for (const item of built) {
    const key = `${item.level} ${item.word.written} ${item.word.kana}`;
    clashes.set(key, [...(clashes.get(key) ?? []), item]);
  }
  for (const items of clashes.values()) {
    if (items.length < 2) continue;
    for (const item of items) {
      if (item.rule !== 'kana' && item.rule !== 'dictionary') continue;
      const literal = chooseSpelling(item.level, item.row, item.rows, item.spellings, true);
      item.word.written = literal.written;
      item.rule = literal.rule;
    }
  }
}

/**
 * The spelling checks: no two words of a level with the same spelling and reading, and one dictionary word
 * on two levels never spelled with the same kanji but different okurigana or 々 (答 and 答え).
 */
function checkSpellings(built: Built[], problems: string[]): void {
  const seen = new Map<string, Built>();
  for (const item of built) {
    const key = `${item.level} ${item.word.written} ${item.word.kana}`;
    const other = seen.get(key);
    if (other) problems.push(`${item.level}: ${other.row.id} and ${item.row.id} are both shown as ${item.word.written} (${item.word.kana})`);
    seen.set(key, item);
  }
  const byWord = new Map<string, Built[]>();
  for (const item of built) {
    const key = `${item.row.id.split('-')[0]} ${item.word.kana}`;
    byWord.set(key, [...(byWord.get(key) ?? []), item]);
  }
  for (const items of byWord.values()) {
    for (const a of items) {
      for (const b of items) {
        if (a.level < b.level && a.word.written !== b.word.written && kanjiOf(a.word.written) === kanjiOf(b.word.written) && kanjiOf(a.word.written)) {
          problems.push(`${a.row.id} ${a.word.kana} is ${a.word.written} on ${a.level} but ${b.word.written} on ${b.level}`);
        }
      }
    }
  }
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

function buildWords(level: JlptLevel, problems: string[]): Built[] {
  const rows = readWordRows(level);
  const spellings = readSpellings(level);
  const glosses = readGlosses(level);
  const words: Built[] = [];
  for (const row of rows) {
    if (LEFT_OUT[`${level} ${row.id}`]) continue;
    const gloss = glosses.get(row.id);
    if (!gloss) {
      problems.push(`${level}: no pt-BR meaning for ${row.id} ${row.kana} (${row.kanji || 'kana'})`);
      continue;
    }
    if (gloss.kana !== row.kana) problems.push(`${level}: ${row.id} is ${row.kana} in the source, ${gloss.kana} in the glosses`);
    glosses.delete(row.id);
    const { written, rule } = chooseSpelling(level, row, rows, spellings);
    const word: Word = {
      id: row.id,
      written,
      kana: row.kana,
      romaji: kanaToRomaji(row.kana),
      meaningPt: gloss.pt,
      meaningEn: CORRECTIONS[row.id]?.meaningEn ?? gloss.en ?? row.definition,
    };
    words.push({ level, row, word, rule, rows, spellings });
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

const built = JLPT_LEVELS.flatMap((level) => buildWords(level, problems));
settleSpellings(built);
checkSpellings(built, problems);

for (const level of JLPT_LEVELS) {
  const levelWords = built.filter((item) => item.level === level);
  const words = levelWords.map((item) => item.word);
  checkWords(level, words, problems);
  const kanji = buildKanji(level, problems);
  files.set(join(OUT, level, 'words.json'), toJson(words));
  files.set(join(OUT, level, 'kanji.json'), toJson(kanji));
  summary.push({ level, words: words.length, kanji: kanji.length });

  if (args.has('--spellings')) {
    for (const { row, word } of levelWords) {
      const original = row.kanji || word.kana;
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
