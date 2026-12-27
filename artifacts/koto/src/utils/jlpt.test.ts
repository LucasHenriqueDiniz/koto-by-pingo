import { expect, it } from 'vitest';
import type { JlptKanji } from '../types/jlpt';
import { kanjiSpoken } from './jlpt';

const kanji = (character: string, kunyomi: string[], onyomi: string[]): JlptKanji => ({ character, kunyomi, onyomi, strokes: 1, meaningPt: '', meaningEn: '' });

it.each([
  [kanji('雨', ['あめ', 'あま-'], ['ウ']), { say: 'あめ', written: '雨' }],
  [kanji('食', ['く(う)', 'た(べる)'], ['ショク']), { say: 'くう', written: '食う' }],
  [kanji('一', ['ひと-', 'ひと(つ)'], ['イチ']), { say: 'ひと', written: '一' }],
  [kanji('込', ['-こ(む)'], []), { say: 'こむ', written: '込む' }],
  [kanji('粉', ['デシメートル', 'こ', 'こな'], ['フン']), { say: 'こ', written: '粉' }],
  [kanji('校', [], ['コウ', 'キョウ']), { say: 'コウ' }],
])('says a word the kanji writes, else its on reading', (item, spoken) => {
  expect(kanjiSpoken(item)).toEqual(spoken);
});
