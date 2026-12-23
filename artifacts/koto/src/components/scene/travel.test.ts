import { describe, expect, it } from 'vitest';
import { tripBetween } from './travel';

describe('tripBetween', () => {
  it('knows the way in and out of a place', () => {
    expect(tripBetween('/trilha', '/trilha/n5')).toBe('enter');
    expect(tripBetween('/trilha/n5', '/trilha')).toBe('leave');
  });
  it('knows which way the next place is', () => {
    expect(tripBetween('/trilha/nivel-1', '/trilha/n5')).toBe('next');
    expect(tripBetween('/trilha/n5', '/trilha/nivel-1')).toBe('previous');
  });
  it('leaves every other navigation alone', () => {
    expect(tripBetween('/trilha', '/trilha/nivelamento')).toBeUndefined();
    expect(tripBetween('/trilha/n5', '/trilha/n5/adjetivos-na')).toBeUndefined();
    expect(tripBetween('/trilha/n5', '/trilha/n5')).toBeUndefined();
    expect(tripBetween('/', '/kana')).toBeUndefined();
  });
});
