/**
 * Draws the scenery of the front page and of the path into public/art/, each picture by day and by night
 * (`<name>.svg`, `<name>-night.svg`). Run it after changing a drawing and commit what it writes:
 *
 *   node scripts/art/build.mjs
 *
 * To look at the pieces while drawing: node scripts/art/sheet.mjs out.svg [night]
 */
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import * as desk from './desk.mjs';
import * as home from './home.mjs';
import { g, svg } from './kit.mjs';
import * as nature from './nature.mjs';
import { DAY, NIGHT } from './palette.mjs';
import { PLACES, planeOf } from './places.mjs';
import { ORDER, island, mark } from './map.mjs';
import { SPRITES } from './sprites.mjs';
import { trip } from './trip.mjs';
import * as words from './words.mjs';
import { GROUNDS, LANTERNS, SIDES, arrival } from './trail.mjs';

const OUT = fileURLToPath(new URL('../../public/art/', import.meta.url));

const pictures = {
  'home-clouds': c => home.clouds(c),
  'home-mountain': c => home.mountain(c),
  'home-hills': (c, night) => home.hills(c, night),
  'home-water': c => home.water(c),
  'home-bank': c => home.bank(c),
  'home-pine': c => svg(560, 460, g(250, 450, 1, nature.pine(c))),
  'home-branch': c => svg(470, 200, nature.sakuraBranch(c)),
  'home-roof': c => home.roof(c),
  'desk-book': c => desk.book(c),
  'word-dog': c => words.dog(c),
  'word-cat': c => words.cat(c),
  'word-book': c => words.book(c),
  'desk-wood': c => desk.planks(c),
  'desk-room': c => desk.room(c),
  'desk-tea': c => desk.piece(210, 212, desk.tea(c), 98, 98),
  'desk-dango': c => desk.piece(250, 252, desk.dango(c), 118, 118),
  'desk-ink': c => desk.piece(170, 172, desk.inkPad(c), 78, 78),
  'desk-stamp': c => desk.piece(210, 104, desk.stamp(c), 94, 46),
  'desk-pencil': c => desk.piece(356, 52, desk.pencil(c), 14, 20),
  'desk-eraser': c => desk.piece(140, 84, desk.eraser(c), 64, 36),
  'arrival-on': c => arrival(c, true),
  'arrival-off': c => arrival(c, false),
};
for (const [name, draw] of Object.entries(PLACES)) pictures[`place-${name}`] = draw;
for (const [name, draw] of Object.entries(GROUNDS)) pictures[`ground-${name}`] = draw;
for (const [name, draw] of Object.entries(LANTERNS)) {
  pictures[`step-${name}-on`] = c => draw(c, true);
  pictures[`step-${name}-off`] = c => draw(c, false);
}
for (const [name, [width, height, draw]] of Object.entries(SIDES)) pictures[`side-${name}`] = (c, night) => svg(width, height, draw(c, night));

for (const name of ORDER) {
  pictures[`far-${name}`] = (c, night) => planeOf(name, 'far', c, night);
  pictures[`near-${name}`] = (c, night) => planeOf(name, 'near', c, night);
  pictures[`mark-${name}`] = (c, night) => mark(name, c, night);
}
for (const [name, draw] of Object.entries(SPRITES)) pictures[`fly-${name}`] = draw;

// The big ones, with where things stand on them, which the page needs to put its links there.
const spots = { map: {} };
for (const view of ['wide', 'narrow']) {
  pictures[`map-${view}`] = (c, night) => { const made = island(view, c, night); spots.map[view] = made.spots; return made.picture; };
  for (const name of ORDER) pictures[`trip-${name}-${view}`] = (c, night) => { const made = trip(name, view, c, night); (spots[name] ??= {})[view] = made.spots; return made.picture; };
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
let total = 0;
for (const [name, draw] of Object.entries(pictures)) {
  for (const [suffix, colours] of [['', DAY], ['-night', NIGHT]]) {
    const picture = draw(colours, colours === NIGHT);
    writeFileSync(`${OUT}${name}${suffix}.svg`, picture);
    const packed = gzipSync(picture).length;
    total += packed;
    if (!suffix && packed > 9000) console.log(name.padEnd(18), `${(picture.length / 1024).toFixed(0)} KB,`, `${(packed / 1024).toFixed(1)} KB packed`);
  }
}
writeFileSync(fileURLToPath(new URL('../../src/components/path/scenes.json', import.meta.url)), `${JSON.stringify(spots)}\n`);
console.log(Object.keys(pictures).length, 'pictures,', (total / 1024).toFixed(0), 'KB packed, day and night');
