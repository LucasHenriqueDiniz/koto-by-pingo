/**
 * node scripts/icon-font.mjs: downloads the icons of src/components/ui/materialIcons.ts, and no other, from Google
 * Fonts into public/fonts, where the site and the app read them. Run it when the list changes, and look at a new icon
 * on the page: Google answers 200 to a name that does not exist, and the page then shows an empty space.
 */
import { writeFileSync } from 'node:fs';
import { MATERIAL_ICONS } from '../src/components/ui/materialIcons.ts';

const icons = [...MATERIAL_ICONS].sort();
// Google picks the format by the browser: without this it answers with TTF.
const headers = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36' };
const sheet = await fetch(`https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400..700,0..1,0&icon_names=${icons.join(',')}`, { headers });
const url = /url\((https:[^)]+)\) format\('woff2'\)/.exec(await sheet.text())?.[1];
if (!url) throw new Error(`Google Fonts answered ${sheet.status} with no woff2`);
const font = Buffer.from(await (await fetch(url, { headers })).arrayBuffer());
if (font.toString('latin1', 0, 4) !== 'wOF2') throw new Error('not a woff2 file');

const at = path => new URL(`../${path}`, import.meta.url);
writeFileSync(at('public/fonts/material-symbols.woff2'), font);
// What is in the file, for the test beside the list.
writeFileSync(at('src/components/ui/materialIcons.font.json'), `${JSON.stringify(icons, null, 2)}\n`);
console.log(`${icons.length} icons, ${(font.length / 1024).toFixed(1)} KB`);
