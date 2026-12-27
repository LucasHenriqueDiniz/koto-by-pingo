/** Every piece on one sheet, to look at while drawing: node scripts/art/sheet.mjs out.svg [night] */
import { writeFileSync } from 'node:fs';
import * as N from './nature.mjs';
import * as B from './built.mjs';
import { DAY, NIGHT } from './palette.mjs';
import { g, rect, svg } from './kit.mjs';

const c = process.argv[3] === 'night' ? NIGHT : DAY;
const at = (x, y, body, s = 1) => g(x, y, s, body);
const body = rect(0, 0, 1600, 1500, c === DAY ? '#A9DDF5' : '#1B2550')
  + at(20, 0, N.fuji(c)) + N.mist(560, 60, 340, c.mist) + N.mist(620, 220, 240, c.mistWarm, 0.8)
  + at(1000, 0, N.sakuraBranch(c)) + at(1250, 440, N.pine(c)) + at(960, 430, N.greatWave(c), 0.8)
  + at(70, 640, N.tree(c)) + at(180, 640, N.tree(c, c.leaf, c.leafShade, c.leafLight, 4)) + at(290, 640, N.cedar(c)) + at(390, 640, N.cedar(c, c.cedar, c.cedarShade, 4))
  + at(480, 640, N.stone(c, 90, 60)) + at(560, 640, N.tuft(c.grassDeep)) + at(600, 640, N.tuft(c.grass, 4)) + at(660, 600, N.blossom(c), 2)
  + N.bamboo(730, 420, 680, 34, c, c.bamboo, 4) + N.bamboo(790, 420, 680, 22, c, c.bambooMid) + at(740, 520, N.bambooLeaves(c.bamboo[0], c.bamboo[1]))
  + at(1450, 640, B.boat(c)) + at(150, 940, B.torii(c)) + at(420, 940, B.farmhouse(c, c === NIGHT)) + at(640, 940, B.townhouse(c, 120, 90, c.wall, c === NIGHT))
  + at(800, 940, B.pagoda(c, 5, c === NIGHT)) + at(1100, 1120, B.castle(c, c === NIGHT)) + at(1380, 740, B.lantern(c)) + at(1460, 740, B.lantern(c, false))
  + at(1400, 940, B.stoneLantern(c)) + at(1500, 940, B.stoneLantern(c, false)) + at(400, 1180, B.bridge(c, 420, 60))
  + at(0, 1300, N.sea(1600, 3, 46, [c.waveLight, c.wave, c.waveDeep], c.foam));
writeFileSync(process.argv[2], svg(1600, 1500, body));
