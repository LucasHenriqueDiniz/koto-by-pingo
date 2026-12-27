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
import * as cloth from './cloth.mjs';
import * as desk from './desk.mjs';
import { inkOnTop, past } from './ink.mjs';
import { g, svg } from './kit.mjs';
import { DAY, NIGHT } from './palette.mjs';
import { PLACES, planeOf } from './places.mjs';
import { ORDER, island, mark } from './map.mjs';
import { SPRITES } from './sprites.mjs';
import { trip } from './trip.mjs';
import { VOICES } from './voices.mjs';
import * as words from './words.mjs';
import { LANTERNS, SIDES, arrival, ground } from './trail.mjs';

const OUT = fileURLToPath(new URL('../../public/art/', import.meta.url));

const pictures = {
  'desk-book': c => desk.book(c),
  'word-dog': c => words.dog(c),
  'word-cat': c => words.cat(c),
  'word-book': c => words.book(c),
  'desk-wood': c => desk.planks(c),
  'desk-wood-narrow': c => desk.planks(c, 700),
  'desk-tea': c => desk.piece(210, 212, desk.tea(c), 98, 98),
  'desk-dango': c => desk.piece(250, 252, desk.dango(c), 118, 118),
  'desk-ink': c => desk.piece(170, 172, desk.inkPad(c), 78, 78),
  'desk-letter': c => desk.piece(372, 252, desk.letter(c), 6, 6),
  'desk-stamp': c => desk.piece(210, 104, desk.stamp(c), 94, 46),
  'desk-pencil': c => desk.piece(356, 52, desk.pencil(c), 14, 20),
  'desk-eraser': c => desk.piece(140, 84, desk.eraser(c), 64, 36),
  'tile-wall': c => cloth.wall(c),
  'tile-hemp': c => cloth.hemp(c),
  'tile-tatami': c => cloth.tatami(c),
  'tile-cherry': c => cloth.cherry(c),
  'kit-window': c => cloth.roundWindow(c),
  'kit-peg': c => cloth.peg(c),
  'kit-ring': c => cloth.ring(c),
  'arrival-on': c => arrival(c, true),
  'arrival-off': c => arrival(c, false),
};
for (const [name, draw] of Object.entries(VOICES)) pictures[`voice-${name}`] = draw;
for (const [name, draw] of Object.entries(PLACES)) pictures[`place-${name}`] = draw;
pictures['ground-village'] = ground;
for (const [name, draw] of Object.entries(LANTERNS)) {
  pictures[`step-${name}-on`] = c => draw(c, true);
  pictures[`step-${name}-off`] = c => draw(c, false);
}
const [width, height, boat] = SIDES.boat;
pictures['side-boat'] = c => svg(width, height, boat(c));

for (const name of ORDER) {
  pictures[`far-${name}`] = (c, night) => planeOf(name, 'far', c, night);
  pictures[`near-${name}`] = (c, night) => planeOf(name, 'near', c, night);
  pictures[`mark-${name}`] = (c, night) => mark(name, c, night);
}
for (const [name, draw] of Object.entries(cloth.tapes)) pictures[`tape-${name}`] = draw;
for (const [name, draw] of Object.entries(SPRITES)) pictures[`fly-${name}`] = draw;

// The big ones, with where things stand on them, which the page needs to put its links there.
const spots = { map: {} };
for (const view of ['wide', 'narrow']) {
  pictures[`map-${view}`] = (c, night) => { const made = island(view, c, night); spots.map[view] = made.spots; return made.picture; };
  for (const name of ORDER) pictures[`trip-${name}-${view}`] = (c, night) => { const made = trip(name, view, c, night); (spots[name] ??= {})[view] = made.spots; return made.picture; };
}

/**
 * The desk and the wall are the first thing on every page: they go inside the stylesheet, so that no page waits for
 * them on a plain colour.
 */
const INLINE = { 'desk-wood': '--k-wood', 'tile-wall': '--k-wall', 'desk-wood-narrow': '--k-wood' };
const inlined = { '': [], '-night': [], '-narrow': [], '-narrow-night': [] };
const dataUri = picture => `url("data:image/svg+xml,${picture.replaceAll('"', "'").replace(/[%#<>\n]/g, encodeURIComponent)}")`;

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
let total = 0;
for (const [name, draw] of Object.entries(pictures)) {
  for (const [suffix, colours] of [['', DAY], ['-night', NIGHT]]) {
    const picture = inkOnTop(draw(colours, colours === NIGHT));
    // A picture that stands on its own is whole inside its frame. The scenes run off theirs on purpose.
    if (!suffix && /^(step|mark|side|fly|arrival|word|desk-(?!wood))/.test(name)) { const [far, what] = past(picture); if (far > 0.6) console.log(`${name} is cut by ${far.toFixed(1)}: ${what}`); }
    if (INLINE[name]) inlined[(name.endsWith('-narrow') ? '-narrow' : '') + suffix].push(`  ${INLINE[name]}: ${dataUri(picture)};`);
    else writeFileSync(`${OUT}${name}${suffix}.svg`, picture);
    const packed = gzipSync(picture).length;
    total += packed;
    if (!suffix && packed > 9000) console.log(name.padEnd(18), `${(picture.length / 1024).toFixed(0)} KB,`, `${(packed / 1024).toFixed(1)} KB packed`);
  }
}
writeFileSync(fileURLToPath(new URL('../../src/styles/tiles.css', import.meta.url)), `/* Written by scripts/art/build.mjs. Do not edit. */
:root {
${inlined[''].join('\n')}
  --k-wood-size: 1500px 675px;
}
.dark {
${inlined['-night'].join('\n')}
}
@media (max-width: 767px) {
  :root {
${inlined['-narrow'].join('\n')}
  --k-wood-size: 525px 675px;
  }
  .dark {
${inlined['-narrow-night'].join('\n')}
  }
}
/* The ground each place's panorama ends in. */
${Object.entries(DAY.soil).map(([place, [front]]) => `[data-place='${place}'] { --land: ${front}; }`).join('\n')}
${Object.entries(NIGHT.soil).map(([place, [front]]) => `.dark [data-place='${place}'] { --land: ${front}; }`).join('\n')}
`);
writeFileSync(fileURLToPath(new URL('../../src/components/path/scenes.json', import.meta.url)), `${JSON.stringify(spots)}\n`);
console.log(Object.keys(pictures).length, 'pictures,', (total / 1024).toFixed(0), 'KB packed, day and night');
