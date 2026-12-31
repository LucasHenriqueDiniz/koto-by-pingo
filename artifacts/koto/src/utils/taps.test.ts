import { describe, expect, it } from 'vitest';
import { DOUBLE_TAP_MS, isSameGesture, isSecondTap, type Press } from './taps';

describe('a second tap', () => {
  it('is one that comes inside the window', () => {
    expect(isSecondTap(1_000, 1_000)).toBe(true);
    expect(isSecondTap(1_000, 1_000 + DOUBLE_TAP_MS - 1)).toBe(true);
  });

  it('is not one at the end of the window, or after it', () => {
    expect(isSecondTap(1_000, 1_000 + DOUBLE_TAP_MS)).toBe(false);
    expect(isSecondTap(1_000, 60_000)).toBe(false);
  });
});

describe('the other half of a gesture', () => {
  const tap = (x: number, y: number, at: number, button = 'one'): Press => ({ x, y, at, byKey: false, button });
  const key = (at: number, button = 'one'): Press => ({ x: 0, y: 0, at, byKey: true, button });

  it('is a tap at the same spot, on what came up there', () => {
    expect(isSameGesture(tap(250, 700, 0), tap(262, 691, 120, 'two'))).toBe(true);
  });

  it('is not a tap somewhere else, nor a later one', () => {
    expect(isSameGesture(tap(90, 700, 0), tap(250, 700, 120, 'two'))).toBe(false);
    expect(isSameGesture(tap(250, 700, 0), tap(250, 700, DOUBLE_TAP_MS, 'two'))).toBe(false);
  });

  it('is not a quick tap on the button that is still there', () => {
    expect(isSameGesture(tap(250, 700, 0), tap(250, 700, 120))).toBe(false);
    expect(isSameGesture(key(0), key(120))).toBe(false);
  });

  it('is the same key again, on the button that took the focus', () => {
    expect(isSameGesture(key(0), key(120, 'two'))).toBe(true);
    expect(isSameGesture(key(0), key(DOUBLE_TAP_MS, 'two'))).toBe(false);
  });

  it('is never a tap after a key', () => {
    expect(isSameGesture(key(0), tap(0, 0, 120, 'two'))).toBe(false);
    expect(isSameGesture(tap(0, 0, 0), key(120, 'two'))).toBe(false);
  });
});
