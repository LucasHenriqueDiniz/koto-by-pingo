import { expect, it } from 'vitest';
import { voiceFile } from './voiceFile';

it('keeps the names of the files already recorded', () => {
  expect(voiceFile({ say: 'あ' })).toBe('1jzgni2s1kk');
  expect(voiceFile({ say: 'あめ', written: '雨' })).toBe('1rftscvb8y7');
});

it('tells words written the same way or read the same way apart', () => {
  const names = [{ say: 'あめ', written: '雨' }, { say: 'あめ', written: '飴' }, { say: 'あめ' }].map(voiceFile);
  expect(new Set(names).size).toBe(3);
});

it('gives a kana the same file in both scripts, and a word its own', () => {
  expect(voiceFile({ say: 'ア' })).toBe(voiceFile({ say: 'あ' }));
  expect(voiceFile({ say: 'キャ' })).toBe(voiceFile({ say: 'きゃ' }));
  expect(voiceFile({ say: 'アイス' })).not.toBe(voiceFile({ say: 'あいす' }));
  expect(voiceFile({ say: 'コウ' })).not.toBe(voiceFile({ say: 'こう' }));
});

it('does not mind the spaces between phrases', () => {
  expect(voiceFile({ say: 'わたしは ねこが すきです。' })).toBe(voiceFile({ say: 'わたしはねこがすきです。' }));
});
