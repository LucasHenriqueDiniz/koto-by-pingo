import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import inTheFont from './materialIcons.font.json';
import { MATERIAL_ICONS } from './materialIcons';

const read = (file: string) => readFileSync(new URL(file, import.meta.url), 'utf8');

it('has in the font the icons of the list, and no other', () => {
  expect(inTheFont).toEqual([...MATERIAL_ICONS].sort());
});

it('serves the font from the site, before the styles ask for it', () => {
  expect(read('../../../index.html')).toMatch(/<link rel="preload" href="\/fonts\/material-symbols\.woff2"/);
  expect(read('../../../index.html')).not.toMatch(/fonts\.(googleapis|gstatic)\.com/);
});
