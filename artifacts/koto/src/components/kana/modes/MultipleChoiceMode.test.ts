import { describe, expect, it } from 'vitest';
import { allKana } from '../../../data/kana';
import { buildKanaOptions } from './MultipleChoiceMode';

describe('buildKanaOptions', () => {
  it('always returns 4 distinct romaji options including the target', () => {
    for (let i = 0; i < 2000; i++) {
      const target = allKana[i % allKana.length];
      const options = buildKanaOptions(target);
      expect(options).toHaveLength(4);
      expect(new Set(options).size).toBe(4);
      expect(options).toContain(target.romaji);
    }
  });

  it('never duplicates romaji when multiple kana share the same reading', () => {
    const be = allKana.find(k => k.character === 'べ');
    expect(be).toBeDefined();
    const sharedPool = allKana.filter(k =>
      k.script === be!.script && ['べ', 'じ', 'ぢ', 'ず', 'づ', 'あ'].includes(k.character),
    );

    for (let i = 0; i < 200; i++) {
      const options = buildKanaOptions(be!, sharedPool);
      expect(options).toHaveLength(4);
      expect(new Set(options).size).toBe(4);
      expect(options).toContain('be');
    }
  });
});
