import { expect, it } from 'vitest';
import { path as en } from '../../strings/en/path';
import { path as pt } from '../../strings/pt-BR/path';
import { PATH_OUTLINE } from './outline';

it('says in the title of a level how many lessons it has', () => {
  for (const { id, steps } of PATH_OUTLINE) {
    for (const strings of [pt, en]) expect(strings.level.seoTitle[id], id).toContain(` ${steps.length} `);
  }
});
