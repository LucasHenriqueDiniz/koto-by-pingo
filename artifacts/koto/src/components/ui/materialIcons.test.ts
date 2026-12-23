import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { MATERIAL_ICONS } from './materialIcons';

it('asks Google Fonts for every icon the site draws, and no other', () => {
  const css = readFileSync(new URL('../../fonts.web.css', import.meta.url), 'utf8');
  const asked = /icon_names=([a-z0-9_,]+)/.exec(css)?.[1]?.split(',');
  expect(asked).toEqual([...MATERIAL_ICONS].sort());
});
