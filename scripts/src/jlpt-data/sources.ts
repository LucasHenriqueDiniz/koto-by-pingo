/** Readers for the files vendored in scripts/sources. Each folder there carries its own licence. */
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const JLPT_LEVELS = ['n5', 'n4', 'n3', 'n2', 'n1'] as const;
export type JlptLevel = (typeof JLPT_LEVELS)[number];

export const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
export const SOURCES = join(REPO, 'scripts', 'sources');
export const GLOSSES = join(REPO, 'scripts', 'src', 'jlpt-data', 'glosses');

/** One row of Waller's word list, as stephenmk/yomitan-jlpt-vocab publishes it. */
export interface WordRow {
  /** JMdict sequence number, with -2, -3 added when the list has the same entry more than once. */
  id: string;
  kana: string;
  /** Waller's spelling. Empty when he wrote the word in kana. */
  kanji: string;
  definition: string;
}

/** Parses RFC 4180 CSV: quoted fields may hold commas, and "" is a literal quote. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (char === '"') {
        quoted = false;
      } else {
        field += char;
      }
    } else if (char === '"') {
      quoted = true;
    } else if (char === ',') {
      row.push(field);
      field = '';
    } else if (char === '\n' || char === '\r') {
      if (char === '\r' && text[i + 1] === '\n') i++;
      row.push(field);
      if (row.some((value) => value !== '')) rows.push(row);
      row = [];
      field = '';
    } else {
      field += char;
    }
  }
  row.push(field);
  if (row.some((value) => value !== '')) rows.push(row);
  return rows;
}

export function readWordRows(level: JlptLevel): WordRow[] {
  const [header, ...rows] = parseCsv(readFileSync(join(SOURCES, 'yomitan-jlpt-vocab', `${level}.csv`), 'utf8'));
  const expected = ['jmdict_seq', 'kana', 'kanji', 'waller_definition'];
  if (header.join() !== expected.join()) throw new Error(`Unexpected header in ${level}.csv: ${header.join()}`);
  const seen = new Map<string, number>();
  // A row with no JMdict number is one the yomitan list could not match to a word: in the N1 list these
  // are single kanji with one reading (い 依, なん 南), not words, so they are left out.
  return rows.filter(([seq]) => seq !== '').map(([seq, kana, kanji, definition]) => {
    const count = (seen.get(seq) ?? 0) + 1;
    seen.set(seq, count);
    return { id: count === 1 ? seq : `${seq}-${count}`, kana: kana.trim(), kanji: kanji.trim(), definition: definition.trim() };
  });
}

/**
 * The spellings yomitan-jlpt-vocab tags with the level, grouped by reading. Its author checked
 * every word against JMdict and replaced Waller's rare spellings (歯磨 → 歯磨き).
 */
export function readSpellings(level: JlptLevel): Map<string, string[]> {
  type Entry = [string, string, { reading?: string }];
  const bank = JSON.parse(readFileSync(join(SOURCES, 'yomitan-jlpt-vocab', `term_meta_bank_${level}.json`), 'utf8')) as Entry[];
  const byReading = new Map<string, string[]>();
  for (const [term, , meta] of bank) {
    const reading = meta.reading ?? term;
    byReading.set(reading, [...(byReading.get(reading) ?? []), term]);
  }
  return byReading;
}

export function readKanjiList(level: JlptLevel): string[] {
  const [header, ...rows] = parseCsv(readFileSync(join(SOURCES, 'jlpt-kanji-waller', `${level}_kanji.csv`), 'utf8'));
  if (header[0].replace(/^﻿/, '') !== 'Kanji') throw new Error(`Unexpected header in ${level}_kanji.csv`);
  return rows.map(([kanji]) => kanji.trim());
}

/** Lines of `a | b | c` with # comments, as the gloss files are written. */
export function readPipeFile(path: string): string[][] {
  return readFileSync(path, 'utf8')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line !== '' && !line.startsWith('#'))
    .map((line) => line.split('|').map((part) => part.trim()));
}

/** The kanji of a spelling, with 々 written out: 先々月 and 先先月 both give 先先月, 答え gives 答. */
export function kanjiOf(spelling: string): string {
  let out = '';
  for (const char of spelling) {
    if (char === '々') out += out.slice(-1);
    else if (!/[ぁ-ゟ゠-ヿ]/.test(char)) out += char;
  }
  return out;
}
