import { describe, expect, it } from 'vitest';
import { isShowingMiss, judgePair } from './pairs';

const column = (...states: string[]) => states.map((state, i) => ({ id: 'abc'[i], state }));
const tap = (left: string | null, right: string, states = ['idle', 'idle', 'idle']) => judgePair(left, right, column(...states), tile => tile.id);

describe('a tap on the right column', () => {
  it('makes a pair, or misses', () => {
    expect(tap('a', 'a')).toBe(true);
    expect(tap('a', 'b')).toBe(false);
  });

  it('does not count with nothing picked on the left', () => {
    expect(tap(null, 'a')).toBeNull();
  });

  it('does not count on a tile that is not there, or is already matched', () => {
    expect(tap('a', 'z')).toBeNull();
    expect(tap('a', 'b', ['idle', 'correct', 'idle'])).toBeNull();
  });

  // The left one stays picked while the miss is shown.
  it('does not count again on the same wrong tile', () => {
    expect(tap('a', 'b', ['idle', 'wrong', 'idle'])).toBeNull();
  });

  it('does not count on another tile while the miss is shown, the right one included', () => {
    expect(tap('a', 'c', ['idle', 'wrong', 'idle'])).toBeNull();
    expect(tap('a', 'a', ['idle', 'wrong', 'idle'])).toBeNull();
  });
});

describe('a miss on screen', () => {
  it('is a tile still marked wrong', () => {
    expect(isShowingMiss(column('idle', 'wrong'))).toBe(true);
    expect(isShowingMiss(column('idle', 'correct'))).toBe(false);
  });
});
