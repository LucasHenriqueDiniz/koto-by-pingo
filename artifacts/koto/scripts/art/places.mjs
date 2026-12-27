/**
 * The seven places of the path, one per level: what is seen on arriving (a panorama of 2000 × 460 whose landmark
 * stands in the middle 600, all that a phone shows), the ground under the steps, and the lantern of each step.
 */
import { INK, circle, crown, dice, fade, g, inked, line, n, path, puff, range, rect, smooth, svg } from './kit.mjs';
import * as N from './nature.mjs';
import * as B from './built.mjs';
import { litTree, street } from './city.mjs';
import * as S from './snow.mjs';
import { paddy } from './props.mjs';

const W = 2000;
const H = 460;
/** Where a panorama is cut in two planes, for a page that moves one behind the other. */
const CUT = '<!--cut-->';
let plane = 'whole';
const scene = (sky, body, defs = '') => {
  const [far, near] = body.split(CUT);
  if (plane === 'near') return svg(W, H, near, defs);
  return svg(W, H, rect(0, 0, W, H, 'url(#sky)') + far + (plane === 'far' ? '' : near), fade('sky', sky) + defs);
};
/** The near edge of the ground, inked, where the steps begin. */
const shore = (points, tone) => inked(smooth(points, `V${H + 20}H-10Z`), tone, 4.5);
const many = (list, make) => list.map(([x, y, s, k]) => g(x, y, s, make(k))).join('');
const blossomTree = (c, ink = 0) =>
  line('M0 0C4 -26 -6 -44 2 -70M0 -40C14 -52 22 -58 30 -70M0 -30C-14 -44 -22 -48 -30 -58', ink ? 15 : 10, ink ? INK : c.bark) + (ink ? line('M0 0C4 -26 -6 -44 2 -70M0 -40C14 -52 22 -58 30 -70M0 -30C-14 -44 -22 -48 -30 -58', 8, c.bark) : '')
  + crown([[0, -98, 58, 40], [-44, -72, 34, 26], [46, -78, 36, 28]].map(([x, y, w, h], i) => puff(x, y, w, h, 9 - (i ? 2 : 0), 0.16, i)), c.sakuraDeep, ink,
    [[-4, -106, 50, 31], [-48, -78, 27, 18], [44, -85, 29, 20]].map(([x, y, w, h], i) => path(puff(x, y, w, h, 9 - (i ? 2 : 0), 0.16, i + 1), c.sakura)).join('')
    + many([[-22, -112, 0.7], [16, -98, 0.8], [-50, -80, 0.62], [44, -88, 0.66], [2, -124, 0.6]], () => N.blossom(c, c.sakuraLight)));
const maple = (c, tone, shade, light, ink = 0) =>
  (ink ? inked : path)('M-8 0C-6 -20 -6 -36 -7 -54H8C6 -36 8 -18 11 0Z', c.trunk, ink || '')
  + crown([[0, -88, 54, 42], [-36, -66, 32, 26], [38, -70, 34, 28]].map(([x, y, w, h], i) => puff(x, y, w, h, 10 - (i ? 2 : 0), 0.13, i)), tone, ink,
    path(puff(14, -72, 44, 26, 8, 0.12, 2), shade) + path(puff(-12, -104, 32, 16, 7, 0.14, 1), light) + path(puff(-6, -84, 38, 22, 8, 0.12, 0.5), tone));

/** 0. A village at the foot of the mountain, in the morning. */
function village(c, night) {
  const paddies = smooth([[-10, 330], [300, 316], [700, 338], [1100, 330], [1500, 314], [2010, 332]], `V${H}H-10Z`);
  return scene(night ? [[0, '#101842'], [0.6, '#2B3B7F'], [1, '#53508F']] : [[0, '#5DBBEF'], [0.55, '#B5E6F8'], [0.85, '#FFEFC9']],
    circle(1240, 96, 58, c.sun) + g(548, -20, 1.18, N.fuji(c)) + N.mist(330, 226, 300, c.mist) + N.mist(1180, 200, 340, c.mist, 1.05) + N.mist(120, 70, 240, c.mist, 0.9) + N.mist(1560, 60, 260, c.mistWarm, 0.9)
    + path(smooth([[-10, 300], [200, 250], [420, 288], [640, 310], [1000, 326], [1300, 306], [1560, 258], [1800, 290], [2010, 250]], `V${H}H-10Z`), c.hillFar)
    + many([[60, 292, 0.7], [120, 276, 0.8], [186, 262, 0.7], [1500, 280, 0.7], [1560, 268, 0.84], [1626, 276, 0.7], [1930, 280, 0.8]], () => N.cedar(c, c.hillFarTree, c.hillFarTreeShade))
    + CUT + path(paddies, c.grass)
    // The woods and the houses stand behind; in front of them, with nothing growing at their edges, the flooded fields.
    + many([[700, 366, 1.02], [1310, 360, 0.98], [390, 356, 0.86], [1560, 350, 0.8]], () => B.farmhouse(c, night, 4))
    + g(1000, 376, 1.3, B.farmhouse(c, night, 3.6)) + many([[830, 380, 1], [1172, 378, 1.1], [1446, 362, 0.9], [270, 360, 1], [1700, 356, 1]], () => N.tree(c, c.leaf, c.leafShade, c.leafLight, 4))
    + g(560, 368, 1, blossomTree(c, 4)) + g(1862, 360, 1.05, blossomTree(c, 4)) + g(96, 368, 1, N.cedar(c, c.cedar, c.cedarShade, 4))
    + [[130, 384, 290], [476, 388, 240], [1240, 384, 270], [1586, 380, 310]].map(([x, y, w]) => g(x, y, 1, paddy(c, w, 32))).join('')
    + shore([[-10, 432], [300, 424], [700, 436], [1000, 426], [1400, 436], [2010, 424]], c.grass));
}

/** 1. The path of red gates up the wooded hill. */
function gates(c, night) {
  // A tree of a clearing still takes its throws of the dice, so that none of the others moves.
  const wall = (y, s, tone, shade, count, seed, clearing = []) => {
    const r = dice(seed);
    return range(count, i => {
      const tree = g((i + 0.5) * (W / count) + r() * 30 - 15, y + r() * 26, s * (0.86 + r() * 0.34), N.cedar(c, tone, shade));
      return clearing.includes(i) ? '' : tree;
    });
  };
  const gate = (x, y, s) => g(x, y, s, B.torii(c, 4 / Math.sqrt(s)));
  return scene(night ? [[0, '#0E1B3E'], [0.7, '#274070']] : [[0, '#FFD27A'], [0.4, '#FFE7A8'], [0.9, '#FFF6D8']],
    // The moon has a clearing of its own: behind the gates, all that was seen of it was a sliver.
    (night ? circle(770, 92, 64, c.sun) : circle(1000, 120, 74, '#FFFDF0')) + (night ? '' : range(7, i => `<path d="M1000 120L${560 + i * 146} 460h70Z" fill="#fff" opacity=".28"/>`))
    + wall(362, 2.7, c.woodFar, c.woodFarShade, 13, 3, night ? [4, 5] : []) + wall(364, 2.05, c.woodMid, c.woodMidShade, 13, 8)
    + CUT + path(smooth([[-10, 340], [420, 330], [800, 296], [1000, 286], [1200, 296], [1580, 330], [2010, 336]], `V${H}H-10Z`), c.grassShade)
    // The stair climbs through the gates, small far away and big near by.
    + path('M978 292H1022L1130 462H870Z', c.stoneLight) + line('M974 304H1026M966 322H1034M956 342H1044M944 366H1056M928 394H1072M908 428H1092', 4, c.stoneShade)
    + gate(1000, 300, 0.36) + gate(1000, 318, 0.5) + gate(1000, 342, 0.7) + gate(1000, 378, 1) + gate(1000, 438, 1.5)
    + many([[640, 404, 1.05], [1360, 404, 1.05]], () => B.stoneLantern(c, true)) + many([[430, 428, 1.6], [250, 420, 1.8], [1580, 424, 1.7], [1770, 420, 1.8], [70, 430, 1.7], [1940, 430, 1.6]], () => N.cedar(c, c.cedar, c.cedarShade, 3))
    + g(738, 424, 1, N.stone(c, 84, 48)) + g(1264, 426, 1, N.stone(c, 90, 52))
    + shore([[-10, 420], [360, 426], [740, 418], [1000, 424], [1300, 416], [1700, 428], [2010, 416]], c.grassShade));
}

/** 2. The bamboo forest, with the light falling between the stalks. */
function bamboos(c, night) {
  // A few stalks drawn once and planted many times: the far rows would weigh ten times as much one by one.
  let stalks = '';
  const plant = (count, width, tones, seed, gap) => {
    const r = dice(seed);
    const kinds = 4;
    stalks += range(kinds, k => `<g id="s${seed}${k}">${N.bamboo(0, -40, 440, width * (0.86 + r() * 0.3), c, tones, 0, seed + k)}</g>`);
    return range(count, i => { const x = (i + 0.5) * (W / count) + r() * 26 - 13; return Math.abs(x - 1000) < gap ? '' : `<use href="#s${seed}${i % kinds}" x="${n(x)}" y="${n(r() * 60 - 30)}"/>`; });
  };
  const row = (count, width, tones, ink, seed, gap) => { const r = dice(seed); return range(count, i => { const x = (i + 0.5) * (W / count) + r() * 26 - 13; return gap && Math.abs(x - 1000) < gap ? '' : N.bamboo(x, -40, 440, width * (0.86 + r() * 0.3), c, tones, ink, seed + i); }); };
  const spray = (count, y, s, tones, seed) => { const r = dice(seed); return range(count, i => g((i + 0.5) * (W / count) + r() * 60 - 30, y + r() * 70, s * (0.8 + r() * 0.5) * (i % 2 ? -1 : 1), N.bambooLeaves(tones[0], tones[1]))); };
  const far = plant(46, 15, c.bambooFar, 2, 40);
  const mid = plant(26, 24, c.bambooMid, 12, 110);
  return scene(night ? [[0, '#0F2A3F'], [1, '#1E4B50']] : [[0, '#E9F8B8'], [0.6, '#CDEE9A'], [1, '#A9DB7C']],
    circle(1000, 190, 210, night ? '#2F6A66' : '#FBFFE0', ' opacity=".8"') + far + spray(16, 10, 1.3, [c.bambooFar[1], c.bambooFar[0]], 5)
    + (night ? '' : range(5, i => `<path d="M${520 + i * 210} -10h90L${330 + i * 210} 460h-150Z" fill="#fff" opacity=".22"/>`))
    + CUT + mid + spray(14, 6, 1.7, [c.bambooMid[0], c.bambooMid[1]], 6)
    + path(smooth([[-10, 384], [500, 372], [1000, 380], [1500, 370], [2010, 386]], `V${H}H-10Z`), c.grassShade)
    + g(1000, 404, 1.12, B.farmhouse(c, true, 4))
    + row(13, 42, c.bamboo, 4, 21, 250) + many([[520, 30, 2.4], [610, 80, -2], [1440, 40, 2.4], [1360, 96, -2.1], [180, 40, 2.3], [1800, 60, -2.3], [320, 120, 1.9]], k => N.bambooLeaves(c.bamboo[2], c.bamboo[0]) + (k ?? ''))
    + g(792, 424, 1, B.stoneLantern(c, true)) + g(1216, 424, 1, B.stoneLantern(c, true)) + g(700, 432, 1, N.stone(c, 80, 46)) + g(1310, 432, 1, N.stone(c, 70, 40))
    + shore([[-10, 424], [320, 414], [760, 428], [1000, 418], [1300, 430], [1700, 414], [2010, 428]], c.bambooGround), stalks);
}

/** 3. The lake with the red bridge, cherry trees in flower all around. */
function lake(c, night) {
  return scene(night ? [[0, '#1B1F55'], [0.7, '#54498C']] : [[0, '#FFC2D6'], [0.5, '#FFE0E6'], [0.85, '#FFF4E2']],
    circle(700, 120, 62, night ? c.sun : '#FF8F9F') + N.mist(200, 90, 280, c.mist, 1) + N.mist(1430, 70, 300, c.mist, 1) + N.mist(900, 40, 220, c.mist, 0.9)
    + path(smooth([[-10, 260], [240, 180], [480, 236], [760, 196], [1080, 256], [1400, 176], [1700, 240], [2010, 184]], `V${H}H-10Z`), c.lakeHill)
    + path(smooth([[-10, 300], [300, 250], [640, 290], [1000, 300], [1340, 280], [1700, 244], [2010, 290]], `V${H}H-10Z`), c.sakuraDeep, ' opacity=".55"')
    + many([[120, 296, 0.8], [230, 286, 0.95], [350, 290, 0.8], [470, 300, 0.7], [1520, 292, 0.8], [1630, 280, 0.95], [1750, 280, 0.9], [1880, 296, 0.8]], () => blossomTree(c))
    + CUT + `<ellipse cx="1236" cy="314" rx="150" ry="12" fill="${c.grassShade}"/>` + g(1236, 312, 0.92, B.pagoda(c, 5, night, 4))
    + rect(0, 312, W, 150, c.lake) + path(`M0 312H${W}V330Q1500 340 1000 332T0 336Z`, c.lakeLight)
    + line(range(26, i => `M${40 + (i * 379) % 1940} ${344 + (i * 17) % 72}h${30 + (i % 5) * 12}`), 4, c.lakeLight)
    + g(1000, 372, 1, B.bridge(c, 620, 78, 4.5))
    + g(500, 372, 1.7, blossomTree(c, 2.8)) + g(1560, 372, 1.7, blossomTree(c, 2.8)) + g(250, 390, 1.5, blossomTree(c, 3)) + g(1800, 392, 1.6, blossomTree(c, 3))
    // The two banks end in the water, each a shape of its own with its line all around.
    + inked(`${smooth([[-10, 360], [240, 356], [440, 366], [600, 372], [694, 392]])}C684 420 640 434 560 436L-10 440Z`, c.grass, 4.5) + inked(`${smooth([[1306, 392], [1400, 372], [1600, 364], [1800, 370], [2010, 356]])}V440L1440 436C1360 434 1316 420 1306 392Z`, c.grass, 4.5)
    + many([[660, 388, 0.9], [1346, 390, 0.9]], () => B.stoneLantern(c, true)) + g(560, 392, 1, N.tuft(c.grassDeep)) + g(1480, 392, 1, N.tuft(c.grassDeep))
    + line('M40 448h52M210 451h84M420 447h46M1560 449h70M1760 452h40M1890 447h60', 4, c.lakeLight)
    + g(860, 430, 1, lily(c)) + g(930, 440, 0.8, lily(c)) + g(1180, 436, 0.94, lily(c)));
}

/** A water-lily leaf with its flower. */
export const lily = c => `<path d="M0 0L30 -8A34 14 0 1 1 22 -13Z" fill="${c.leaf}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>` + g(-10, -10, 1, inked('M0 0C-14 -4 -14 -14 -10 -18C-6 -16 -4 -14 -3 -12C-4 -20 -2 -24 0 -26C2 -24 4 -20 3 -12C4 -14 6 -16 10 -18C14 -14 14 -4 0 0Z', c.sakuraLight, 3));

/** 4. The castle on its hill, in autumn. */
function castleHill(c, night) {
  const M = { red: [c.maple, c.mapleShade, c.mapleLight], gold: [c.ginkgo, c.ginkgoShade, c.ginkgoLight], orange: [c.amber, c.amberShade, c.amberLight] };
  const tree = kind => maple(c, ...M[kind]);
  const near = kind => maple(c, ...M[kind], 3.4);
  return scene(night ? [[0, '#1A1B4B'], [0.7, '#6A4478']] : [[0, '#FF9A56'], [0.45, '#FFC67A'], [0.85, '#FFE9B8']],
    circle(640, 150, 84, night ? c.sun : '#FFF3C4') + N.mist(180, 60, 300, c.mistWarm, 1) + N.mist(1380, 90, 330, c.mistWarm, 1.05) + N.mist(1180, 30, 180, c.mistWarm, 0.8)
    + path(smooth([[-10, 280], [260, 190], [520, 250], [800, 210], [1200, 240], [1500, 170], [1760, 236], [2010, 190]], `V${H}H-10Z`), c.autumnFar)
    + CUT + path(smooth([[-10, 340], [300, 300], [600, 330], [820, 296], [1000, 286], [1180, 296], [1400, 326], [1700, 292], [2010, 330]], `V${H}H-10Z`), c.autumnMid)
    + many([[60, 330, 0.9, 'red'], [150, 316, 1, 'orange'], [250, 308, 0.9, 'gold'], [360, 316, 1, 'red'], [470, 326, 0.9, 'orange'], [570, 334, 0.9, 'gold'], [1440, 326, 0.9, 'orange'], [1540, 314, 1, 'red'], [1650, 302, 0.94, 'gold'], [1760, 306, 1, 'orange'], [1880, 320, 1, 'red']], tree)
    + g(1000, 402, 0.93, B.castle(c, night, 4.4))
    + many([[770, 410, 1.1, 'red'], [690, 418, 0.9, 'gold'], [1236, 410, 1.1, 'orange'], [1320, 418, 0.95, 'red'], [560, 414, 1.25, 'orange'], [1450, 414, 1.3, 'gold'], [420, 420, 1.1, 'red'], [1600, 420, 1.2, 'red'], [250, 418, 1.3, 'gold'], [1780, 418, 1.3, 'orange'], [90, 420, 1.2, 'red'], [1930, 424, 1.1, 'gold']], near)
    + shore([[-10, 418], [400, 426], [740, 414], [1000, 424], [1300, 412], [1660, 426], [2010, 414]], c.autumn));
}

/** 5. The city at night. It is night here whatever the theme. */
function city(c) {
  const far = (count, low, high, tone, lit, seed) => {
    const r = dice(seed);
    const step = W / count;
    return range(count, i => {
      const w = step * (0.72 + r() * 0.36);
      const h = low + r() * (high - low);
      const x = i * step - 10 + r() * 14;
      let rooms = '';
      for (let y = 420 - h + 12; y < 356; y += 17) for (let k = x + 9; k < x + w - 12; k += 15) if (r() < 0.36) rooms += rect(k, y, 7, 9, r() < 0.2 ? '#8FE7FF' : lit, 1, r() < 0.4 ? ' opacity=".55"' : '');
      return rect(x, 420 - h, w, h, tone, 3) + (r() < 0.36 ? rect(x + w / 2 - 1.5, 420 - h - 20, 3, 22, tone) + circle(x + w / 2, 420 - h - 20, 3, '#FF6A55') : '') + rooms;
    });
  };
  const tower = 'M1000 58L1007 124C1012 190 1030 262 1070 392H1040C1030 352 1016 332 1000 332C984 332 970 352 960 392H930C970 262 988 190 993 124Z';
  // The shops leave the middle to the tower's feet, where the avenue goes.
  const row = street(-20, 2020, 420, 0.84, 7, box => box.x1 < 926 || box.x0 > 1074);
  return scene([[0, '#120F3D'], [0.5, '#3A2275'], [0.82, '#8E3A94'], [1, '#D9548F']],
    range(46, i => circle((i * 431) % W, (i * 67) % 190, 1.4 + (i % 3) * 0.8, '#fff', ` opacity="${0.5 + (i % 4) * 0.12}"`))
    + circle(1290, 88, 50, '#FFF1BF') + circle(1272, 80, 9, '#F2DDA0') + circle(1306, 104, 6, '#F2DDA0') + circle(1300, 70, 4.5, '#F2DDA0')
    + N.mist(1330, 96, 260, '#5B3590', 0.9) + N.mist(430, 60, 300, '#4A2C86', 1)
    + far(27, 150, 262, '#4C2F8E', '#B58AE0', 5) + far(21, 118, 214, '#372573', '#FFD66B', 9)
    // The tower, lit from below.
    + `<path d="M1000 40L880 420H1120Z" fill="#FF8A5C" opacity=".16"/>` + inked(tower, c.red, 3.6) + path('M1000 60L1005 124C1010 190 1028 262 1066 390H1042C1032 352 1016 330 1000 330Z', c.redShade)
    + line('M984 196H1016M977 240H1023M967 286H1033M986 196L1022 240M1014 196L978 240M978 240L1032 286M1022 240L968 286M968 286L1040 326M1032 286L960 326', 3.6, '#FFE9D2')
    + inked('M966 222H1034V240H966Z', '#FFF6E4', 3) + inked('M982 152H1018V166H982Z', '#FFF6E4', 3) + line('M1000 58V22', 6) + line('M1000 58V24', 2.6, '#FFE9D2') + circle(1000, 20, 4.4, '#FF6A55', ` stroke="${INK}" stroke-width="2.4"`)
    // The street: its shops, and lanterns on a line from one side to the other.
    + CUT + `<ellipse cx="1000" cy="420" rx="150" ry="18" fill="#FF9A6B" opacity=".35"/>` + row.lights + row.out
    + g(938, 420, 0.7, litTree()) + g(1062, 420, 0.7, litTree())
    + line('M-10 232Q250 292 500 236T1000 240T1500 236T2010 232', 3) + range(17, i => { const x = 58 + i * 118; const t = ((x + 10) % 500) / 500; const dip = 4 * t * (1 - t) * 28; return g(x, 234 + (Math.floor((x + 10) / 500) % 2 ? -dip : dip), 0.5, B.lantern({ ...c, red: '#FF5B45', redLight: '#FFB45E' }, true, 4)); })
    + shore([[-10, 420], [500, 420], [1000, 420], [1500, 420], [2010, 420]], '#2A2466'));
}

/** 6. The top of the mountain, above the clouds, as the sun comes up. */
function summit(c, night) {
  const cloud = (x, y, s, tone, shade, ink = 0) => g(x, y, s, (ink ? (d, fill) => inked(d, fill, ink / s) : path)('M-150 30C-190 30 -190 -14 -150 -16C-146 -50 -96 -64 -70 -40C-50 -84 26 -86 44 -40C74 -62 122 -44 122 -8C168 -10 172 30 130 30Z', tone) + path('M-150 30C-172 30 -182 14 -176 0C-140 18 100 20 158 4C160 20 150 30 130 30Z', shade));
  const peak = 'M560 440C700 400 800 280 880 168C904 136 920 112 940 104C960 112 976 98 1000 100C1026 98 1038 112 1062 104C1082 114 1100 140 1122 170C1200 282 1300 400 1440 440Z';
  return scene(night ? [[0, '#0B1138'], [0.6, '#2E3A86'], [1, '#7A5C9E']] : [[0, '#3E7BD6'], [0.35, '#8FB6F2'], [0.62, '#FFC9A8'], [0.85, '#FFE8B0']],
    range(20, i => circle((i * 577) % W, (i * 53) % 110, 1.6 + (i % 3) * 0.7, '#fff', ' opacity=".8"'))
    + `<circle cx="1290" cy="214" r="270" fill="url(#glow)"/>` + circle(1290, 214, 88, night ? c.sun : '#FF6B4A', ` stroke="${INK}" stroke-width="4"`) + path('M1290 128A86 86 0 0 1 1290 300C1326 270 1340 170 1290 128Z', night ? '#fff' : '#E8502F', ' opacity=".35"')
    + g(800, 96, 0.62, S.flying(1)) + g(712, 136, 0.5, S.flying(1)) + g(668, 86, 0.42, S.flying(1))
    + cloud(260, 260, 1.3, c.cloud, c.cloudShade) + cloud(1700, 270, 1.4, c.cloud, c.cloudShade) + cloud(560, 330, 1.1, c.cloud, c.cloudShade) + cloud(1480, 330, 1.2, c.cloud, c.cloudShade)
    + inked(peak, c.fuji, 5) + path('M1000 100C1026 98 1038 112 1062 104C1082 114 1100 140 1122 170C1200 282 1300 400 1440 440H1060C1040 330 1030 200 1000 100Z', c.fujiShade)
    + path('M880 168C904 136 920 112 940 104C960 112 976 98 1000 100C1026 98 1038 112 1062 104C1082 114 1100 140 1122 170C1160 224 1204 280 1250 326C1210 318 1196 292 1170 280C1166 316 1176 350 1150 378C1120 350 1120 306 1096 284C1082 322 1092 372 1062 404C1030 366 1036 312 1010 284C990 318 1000 366 974 392C944 358 950 312 926 286C908 312 912 350 890 370C866 344 868 304 846 290C826 304 800 318 758 330C804 284 842 220 880 168Z', c.snow)
    + path('M1000 100C1026 98 1038 112 1062 104C1082 114 1100 140 1122 170C1160 224 1204 280 1250 326C1210 318 1196 292 1170 280C1166 316 1176 350 1150 378C1120 350 1120 306 1096 284C1082 322 1092 372 1062 404C1044 384 1038 354 1032 326C1030 250 1020 170 1000 100Z', c.snowShade)
    // The way up, in turns, with its poles; the gate waits at the top.
    + line('M930 360C1010 340 1060 322 1040 300C1020 280 950 276 962 250C972 230 1036 228 1030 204C1026 186 984 184 990 164C994 150 1002 144 1000 126', 9, c.trailShade) + line('M930 360C1010 340 1060 322 1040 300C1020 280 950 276 962 250C972 230 1036 228 1030 204C1026 186 984 184 990 164C994 150 1002 144 1000 126', 5, c.trail)
    + CUT + g(1000, 122, 0.44, B.torii(c, 7))
    + [[380, 424, 1.3], [1620, 428, 1.3], [120, 390, 1.5], [1880, 396, 1.5], [700, 404, 1.3], [1300, 408, 1.36], [1000, 440, 1.5]].map(([x, y, k]) => cloud(x, y, k, c.cloud, c.cloudShade, 4)).join('')
    + shore([[-10, 430], [260, 420], [620, 434], [1000, 424], [1400, 436], [1740, 420], [2010, 432]], c.snowGround),
    `<radialGradient id="glow"><stop offset="0.3" stop-color="${night ? '#C9D8FF' : '#FFE08A'}" stop-opacity="${night ? 0.38 : 0.75}"/><stop offset="1" stop-color="${night ? '#C9D8FF' : '#FFE08A'}" stop-opacity="0"/></radialGradient>`);
}

export const PLACES = { village, gates, bamboos, lake, castle: castleHill, city, summit };
/** One plane of a panorama: `far` with its sky, or `near` on nothing. */
export const planeOf = (name, which, c, night) => {
  plane = which;
  const picture = PLACES[name](c, night);
  plane = 'whole';
  return picture;
};
export { blossomTree, maple };