/**
 * Writes src/data/path/outline.json: the levels and steps of the path without the lessons, for the pages
 * outside /trilha (the home, the landing), which must not bring over half a megabyte of lessons with them.
 * outline.test.ts fails when it is out of date. Run it by hand: node scripts/path-outline.mjs
 */
import { writeFile } from 'node:fs/promises';
import { PATH_LEVELS } from '../src/data/path/index.ts';
import { outlineOf } from '../src/data/path/outlineOf.ts';

await writeFile(new URL('../src/data/path/outline.json', import.meta.url), `${JSON.stringify(outlineOf(PATH_LEVELS), null, 1)}\n`);
