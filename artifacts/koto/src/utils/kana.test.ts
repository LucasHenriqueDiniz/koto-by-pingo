import { describe, expect, it } from 'vitest';
import { allKana } from '../data/kana';
import { listeningOptions } from './kana';

const kana = (character: string) => allKana.find(k => k.character === character)!;

/** The kana of the course that nobody can tell apart by ear. */
const SAME_SOUND = [
  ['お', 'を'],
  ['じ', 'ぢ'],
  ['ず', 'づ'],
  ['オ', 'ヲ'],
  ['ジ', 'ヂ'],
  ['ズ', 'ヅ'],
];

describe('the options of the listening mode', () => {
  it('are four of one script, with the answer once and no two that sound the same', () => {
    const wrong: string[] = [];
    for (const current of allKana) {
      for (let round = 0; round < 1_000; round++) {
        const options = listeningOptions(current);
        const characters = options.map(k => k.character);
        const good =
          new Set(characters).size === 4 &&
          characters.includes(current.character) &&
          options.every(k => k.script === current.script) &&
          !SAME_SOUND.some(pair => pair.every(character => characters.includes(character)));
        if (!good) wrong.push(`${current.character}: ${characters}`);
      }
    }
    expect(wrong).toEqual([]);
  });

  it('can still show を and ぢ', () => {
    expect(listeningOptions(kana('を')).map(k => k.character)).toContain('を');
    expect(listeningOptions(kana('ぢ')).map(k => k.character)).toContain('ぢ');
  });
});
