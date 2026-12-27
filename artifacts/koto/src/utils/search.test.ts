import { describe, expect, it } from 'vitest';
import { vocabulary } from '../data/vocabulary';
import { searchKey } from './search';

const find = (query: string) =>
  vocabulary
    .filter(w => [w.japanese, w.kana, w.romaji, w.meaningPt].some(field => searchKey(field).includes(searchKey(query))))
    .map(w => w.japanese);

describe('a search', () => {
  it.each(['agua', 'água', 'AGUA', 'Água'])('finds 水 for "%s"', query => {
    expect(find(query)).toEqual(['水']);
  });

  it('keeps apart kana that differ only in the marks', () => {
    expect(searchKey('がっこう').includes(searchKey('か'))).toBe(false);
    expect(searchKey('パン').includes(searchKey('ハ'))).toBe(false);
    expect(searchKey('がっこう').includes(searchKey('が'))).toBe(true);
  });
});
