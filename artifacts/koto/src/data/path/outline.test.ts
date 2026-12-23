import { expect, it } from 'vitest';
import { PATH_LEVELS } from './index';
import { PATH_OUTLINE } from './outline';
import { outlineOf } from './outlineOf';

it('is the path as it is today (run scripts/path-outline.mjs after changing a step)', () => {
  expect(PATH_OUTLINE).toEqual(outlineOf(PATH_LEVELS));
});
