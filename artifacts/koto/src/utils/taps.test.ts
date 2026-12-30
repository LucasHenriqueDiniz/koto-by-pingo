import { describe, expect, it } from 'vitest';
import { DOUBLE_TAP_MS, isSecondTap } from './taps';

describe('a second tap', () => {
  it('is one that comes inside the window', () => {
    expect(isSecondTap(1_000, 1_000)).toBe(true);
    expect(isSecondTap(1_000, 1_000 + DOUBLE_TAP_MS - 1)).toBe(true);
  });

  it('is not one at the end of the window, or after it', () => {
    expect(isSecondTap(1_000, 1_000 + DOUBLE_TAP_MS)).toBe(false);
    expect(isSecondTap(1_000, 60_000)).toBe(false);
  });

  it('is never the first of all', () => {
    expect(isSecondTap(-Infinity, 0)).toBe(false);
  });
});
