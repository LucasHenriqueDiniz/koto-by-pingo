import { describe, expect, it } from 'vitest';
import { allKana } from '../data/kana';
import { checkAnswer, listeningOptions, romajiOptions, spellingsOf } from './kana';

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

describe('the options of the quick choice', () => {
  it('are four different romaji, with the answer among them', () => {
    const wrong: string[] = [];
    for (const current of allKana) {
      for (let round = 0; round < 200; round++) {
        const options = romajiOptions(current);
        if (options.length !== 4 || new Set(options).size !== 4 || !options.includes(current.romaji)) wrong.push(`${current.character}: ${options}`);
      }
    }
    expect(wrong).toEqual([]);
  });
});

describe('what the typing mode accepts', () => {
  /** The two official systems where they differ from the Hepburn the app shows. ぢゃ, ぢゅ and ぢょ are not in the course. */
  const KUNREI = 'し si, ち ti, つ tu, ふ hu, を o, じ zi, ぢ zi, づ zu, しゃ sya, しゅ syu, しょ syo, ちゃ tya, ちゅ tyu, ちょ tyo, じゃ zya, じゅ zyu, じょ zyo';
  const NIHON = 'し si, ち ti, つ tu, ふ hu, を wo, じ zi, ぢ di, づ du, しゃ sya, しゅ syu, しょ syo, ちゃ tya, ちゅ tyu, ちょ tyo, じゃ zya, じゅ zyu, じょ zyo';
  const katakana = (text: string) => text.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60));

  it.each([['Kunrei-shiki', KUNREI], ['Nihon-shiki', NIHON]])('has the whole of %s', (_system, table) => {
    for (const entry of [...table.split(', '), ...katakana(table).split(', ')]) {
      const [character, spelling] = entry.split(' ');
      expect(checkAnswer(spelling, kana(character)), entry).toBe(true);
    }
  });

  it('has the romaji of every kana, in capitals and with spaces too', () => {
    for (const item of allKana) expect(checkAnswer(` ${item.romaji.toUpperCase()} `, item)).toBe(true);
  });

  it('takes no spelling that belongs to a kana with another sound', () => {
    const together = [...SAME_SOUND, ...SAME_SOUND.map(([a, b]) => [b, a])];
    for (const item of allKana) {
      for (const other of allKana.filter(k => k.script === item.script && k.id !== item.id)) {
        if (together.some(([a, b]) => a === item.character && b === other.character)) continue;
        const shared = spellingsOf(item).filter(spelling => checkAnswer(spelling, other));
        expect(shared, `${item.character} and ${other.character}`).toEqual([]);
      }
    }
  });

  it('keeps `di` for ぢ, `du` for づ and `wo` for を', () => {
    expect(checkAnswer('di', kana('じ'))).toBe(false);
    expect(checkAnswer('du', kana('ず'))).toBe(false);
    expect(checkAnswer('wo', kana('お'))).toBe(false);
    expect(checkAnswer('dya', kana('じゃ'))).toBe(false);
  });
});
