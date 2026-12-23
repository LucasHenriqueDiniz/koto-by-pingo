import { describe, expect, it } from 'vitest';
import { matchStroke, resample, type Point } from './strokeMatch';

/** い's first stroke, more or less: down, with a hook. And a finger that follows it a little off. */
const line = (from: Point, to: Point, steps = 12): Point[] =>
  Array.from({ length: steps + 1 }, (_, i) => [from[0] + ((to[0] - from[0]) * i) / steps, from[1] + ((to[1] - from[1]) * i) / steps] as const);
const model = resample(line([25, 25], [35, 80]), 36);

describe('a stroke drawn by hand', () => {
  it('is right when it follows the model, a finger off', () => {
    expect(matchStroke(line([29, 21], [40, 84]), model, false)).toHaveProperty('points');
  });

  it.each([
    ['tooShort', line([25, 25], [26, 27])],
    ['backwards', line([35, 80], [25, 25])],
    ['wrongStart', line([80, 25], [90, 80])],
    ['unfinished', line([25, 25], [29, 48])],
    ['offPath', line([25, 25], [95, 30])],
  ] as const)('is %s', (miss, drawn) => {
    expect(matchStroke(drawn, model, false)).toEqual({ miss });
  });

  it('may start further off from memory', () => {
    const drawn = line([47, 25], [55, 80]);
    expect(matchStroke(drawn, model, false)).toHaveProperty('miss');
    expect(matchStroke(drawn, model, true)).toHaveProperty('points');
  });
});
