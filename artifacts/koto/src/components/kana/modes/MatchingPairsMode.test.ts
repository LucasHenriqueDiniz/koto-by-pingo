import { describe, expect, it } from 'vitest';
import { getKanaByType, KANA_GROUPS } from '../../../data/kana';
import { KANJI_LEVELS_AVAILABLE, getKanjiByLevel } from '../../../data/kanji';
import { vocabulary } from '../../../data/vocabulary';
import type { KanaGroup, KanaType } from '../../../types/kana';
import { buildBatch } from './MatchingPairsMode';

const SCRIPTS: KanaType[] = ['hiragana', 'katakana', 'mixed'];

/** Every combination of the group filter: basic, basic + dakuten, dakuten alone… */
const GROUP_CHOICES: KanaGroup[][] = Array.from({ length: 2 ** KANA_GROUPS.length - 1 }, (_, i) =>
  KANA_GROUPS.filter((_group, bit) => ((i + 1) >> bit) & 1),
);

const texts = (column: { displayText: string }[]) => column.map(tile => tile.displayText);

describe('a round of matching pairs', () => {
  it('has six pairs, or all there are, and no two tiles alike, whatever the settings', () => {
    const wrong: string[] = [];
    for (const script of SCRIPTS) {
      for (const groups of GROUP_CHOICES) {
        const items = getKanaByType(script).filter(k => groups.includes(k.group));
        const pairs = Math.min(6, new Set(items.map(k => k.romaji)).size);
        for (let round = 0; round < 1_000; round++) {
          const { left, right } = buildBatch(items);
          const sizes = [left.length, new Set(texts(left)).size, new Set(texts(right)).size];
          if (sizes.some(size => size !== pairs)) wrong.push(`${script}, ${groups}: ${texts(left)} | ${texts(right)}`);
        }
      }
    }
    expect(wrong).toEqual([]);
  });

  it('still comes up when the only kana left share a romaji, and shows each of them in turn', () => {
    const items = getKanaByType('mixed').filter(k => k.romaji === 'ya');
    expect(items).toHaveLength(2);
    const shown = new Set<string>();
    for (let round = 0; round < 200; round++) {
      const { left, right } = buildBatch(items);
      expect(left).toHaveLength(1);
      expect(right).toHaveLength(1);
      shown.add(left[0].kanaId);
    }
    expect(shown).toEqual(new Set(['h-ya', 'k-ya']));
  });
});

// The kanji and the vocabulary boards pick their rounds without looking at the meaning, which is safe
// only while this holds. If a new item breaks it, give those boards `pickDistinct` too.
describe('the meanings on the other matching boards', () => {
  it.each(['meaningPt', 'meaningEn'] as const)('are all different (%s)', field => {
    for (const level of KANJI_LEVELS_AVAILABLE) {
      const meanings = getKanjiByLevel(level).map(k => k[field]);
      expect(new Set(meanings).size).toBe(meanings.length);
    }
    const words = vocabulary.map(w => w[field]);
    expect(new Set(words).size).toBe(words.length);
  });
});
