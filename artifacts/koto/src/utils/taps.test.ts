import { describe, expect, it } from 'vitest';
import { DOUBLE_TAP_MS, isSameGesture, isSecondTap, type Click } from './taps';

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
  const tap = (clientX: number, clientY: number): Click => ({ clientX, clientY, detail: 1 });
  const key: Click = { clientX: 0, clientY: 0, detail: 0 };

  it('is a tap at the same spot, wherever it lands', () => {
    expect(isSameGesture(tap(250, 700), tap(262, 691), 120, true)).toBe(true);
    expect(isSameGesture(tap(250, 700), tap(262, 691), 120, false)).toBe(true);
  });

  it('is not a tap on another button, nor a later one', () => {
    expect(isSameGesture(tap(90, 700), tap(250, 700), 120, true)).toBe(false);
    expect(isSameGesture(tap(250, 700), tap(250, 700), DOUBLE_TAP_MS, true)).toBe(false);
  });

  it('is the same key again on the bar, and nowhere else', () => {
    expect(isSameGesture(key, key, 120, true)).toBe(true);
    expect(isSameGesture(key, key, 120, false)).toBe(false);
    expect(isSameGesture(key, key, DOUBLE_TAP_MS, true)).toBe(false);
  });

  it('is never a tap after a key', () => {
    expect(isSameGesture(key, tap(0, 0), 120, true)).toBe(false);
    expect(isSameGesture(tap(0, 0), key, 120, true)).toBe(false);
  });
});
