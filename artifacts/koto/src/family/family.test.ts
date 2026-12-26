import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { FAMILY_FRONT, FAMILY_GROUPS, OTHER_AREAS, THIS_AREA } from './family';

/**
 * The copy of the family's shell. That it is the one on the air is `family:check`, once a day
 * (.github/workflows/family-shell.yml): the tests need no network.
 */
const read = (file: string) => readFileSync(new URL(file, import.meta.url), 'utf8');

it('has this site and the others, each in a group of the menu', () => {
  const canonical = /<link rel="canonical" href="([^"]+)"/.exec(read('../../index.html'))![1];
  expect(THIS_AREA?.url).toBe(canonical);
  expect(OTHER_AREAS.length).toBeGreaterThanOrEqual(3);
  expect(FAMILY_GROUPS.flatMap(group => group.areas).filter(area => area.status !== 'soon')).toHaveLength(OTHER_AREAS.length + 1);
  for (const place of [FAMILY_FRONT, THIS_AREA, ...OTHER_AREAS]) {
    expect(place.url).toMatch(/^https:\/\/([a-z]+\.)?pingoestudos\.com\//);
    expect(place.about && place.aboutEn).toBeTruthy();
    expect([place.color, place.edge, place.on].join()).toMatch(/^#[0-9a-f]{6},#[0-9a-f]{6},#[0-9a-f]{6}$/);
  }
});

it('has the font of the bar before the first paint', () => {
  expect(read('../../index.html')).toContain('<link rel="preload" href="/fonts/nunito.woff2" as="font"');
  expect(read('../styles/kit.css')).toContain('url(/fonts/nunito.woff2)');
});

it('keeps the height of the bar in one place', () => {
  expect(read('./shell.css')).toMatch(/--shell-bar: \d+px;/);
  expect(read('../index.css')).toContain('--app-header-h: calc(var(--shell-bar) + 2px);');
});
