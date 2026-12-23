/**
 * The seven places of the path, one per level: what is seen on arriving (a panorama of 2000 × 460 whose landmark
 * stands in the middle 600, all that a phone shows), the ground under the steps, and the lantern of each step.
 */
import { INK, circle, dice, fade, g, inked, line, n, path, puff, range, rect, smooth, svg } from './kit.mjs';
import * as N from './nature.mjs';
import * as B from './built.mjs';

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
  + [[0, -98, 58, 40], [-44, -72, 34, 26], [46, -78, 36, 28]].map(([x, y, w, h], i) => (ink ? inked : path)(puff(x, y, w, h, 9 - (i ? 2 : 0), 0.16, i), c.sakuraDeep, ink || '')).join('')
  + [[-4, -106, 50, 31], [-48, -78, 27, 18], [44, -85, 29, 20]].map(([x, y, w, h], i) => path(puff(x, y, w, h, 9 - (i ? 2 : 0), 0.16, i + 1), c.sakura)).join('')
  + many([[-22, -112, 0.7], [16, -98, 0.8], [-50, -80, 0.62], [44, -88, 0.66], [2, -124, 0.6]], () => N.blossom(c, c.sakuraLight));
const maple = (c, tone, shade, light, ink = 0) =>
  (ink ? inked : path)('M-8 0C-6 -20 -6 -36 -7 -54H8C6 -36 8 -18 11 0Z', c.trunk, ink || '')
  + [[0, -88, 54, 42], [-36, -66, 32, 26], [38, -70, 34, 28]].map(([x, y, w, h], i) => (ink ? inked : path)(puff(x, y, w, h, 10 - (i ? 2 : 0), 0.13, i), tone, ink || '')).join('')
  + path(puff(14, -72, 44, 26, 8, 0.12, 2), shade) + path(puff(-12, -104, 32, 16, 7, 0.14, 1), light) + path(puff(-6, -84, 38, 22, 8, 0.12, 0.5), tone);

/** 0. A village at the foot of the mountain, in the morning. */
function village(c, night) {
  const paddies = smooth([[-10, 330], [300, 316], [700, 338], [1100, 330], [1500, 314], [2010, 332]], `V${H}H-10Z`);
  return scene(night ? [[0, '#101842'], [0.6, '#2B3B7F'], [1, '#53508F']] : [[0, '#5DBBEF'], [0.55, '#B5E6F8'], [0.85, '#FFEFC9']],
    circle(1240, 96, 58, c.sun) + g(548, -20, 1.18, N.fuji(c)) + N.mist(330, 226, 300, c.mist) + N.mist(1180, 200, 340, c.mist, 1.05) + N.mist(120, 70, 240, c.mist, 0.9) + N.mist(1560, 60, 260, c.mistWarm, 0.9)
    + path(smooth([[-10, 300], [200, 250], [420, 288], [640, 310], [1000, 326], [1300, 306], [1560, 258], [1800, 290], [2010, 250]], `V${H}H-10Z`), c.hillFar)
    + many([[60, 292, 0.7], [120, 276, 0.8], [186, 262, 0.7], [1500, 280, 0.7], [1560, 268, 0.84], [1626, 276, 0.7], [1930, 280, 0.8]], () => N.cedar(c, c.hillFarTree, c.hillFarTreeShade))
    + CUT + path(paddies, c.grass)
    // Rice fields: flooded steps that mirror the sky.
    + [[120, 372, 300], [470, 392, 260], [1240, 390, 280], [1580, 370, 330]].map(([x, y, w]) => path(`M${x} ${y}q${w / 2} -26 ${w} 0q-20 22 ${-w / 2} 22t${-w / 2} -22Z`, c.paddy, ` stroke="${c.grassDeep}" stroke-width="5"`) + line(range(6, i => `M${x + 46 + i * (w - 90) / 5} ${y + 6}v-13`), 4, c.leaf)).join('')
    + many([[700, 372, 1.02], [1310, 366, 0.98], [390, 362, 0.86], [1560, 356, 0.8]], () => B.farmhouse(c, night, 4))
    + g(1000, 378, 1.3, B.farmhouse(c, night, 3.6)) + many([[830, 386, 1], [1172, 384, 1.1], [1446, 372, 0.9], [270, 374, 1], [1700, 366, 1]], () => N.tree(c, c.leaf, c.leafShade, c.leafLight, 4))
    + g(560, 384, 1, blossomTree(c, 4)) + g(1862, 372, 1.05, blossomTree(c, 4)) + g(100, 386, 1, N.cedar(c, c.cedar, c.cedarShade, 4))
    + shore([[-10, 418], [300, 404], [700, 424], [1000, 412], [1400, 426], [2010, 408]], c.grass));
}

/** 1. The path of red gates up the wooded hill. */
function gates(c, night) {
  const wall = (y, s, tone, shade, count, seed) => { const r = dice(seed); return range(count, i => g((i + 0.5) * (W / count) + r() * 30 - 15, y + r() * 26, s * (0.86 + r() * 0.34), N.cedar(c, tone, shade))); };
  const gate = (x, y, s) => g(x, y, s, B.torii(c, 4 / Math.sqrt(s)));
  return scene(night ? [[0, '#0E1B3E'], [0.7, '#274070']] : [[0, '#FFD27A'], [0.4, '#FFE7A8'], [0.9, '#FFF6D8']],
    circle(1000, 120, 74, night ? c.sun : '#FFFDF0') + (night ? '' : range(7, i => `<path d="M1000 120L${560 + i * 146} 460h70Z" fill="#fff" opacity=".28"/>`))
    + wall(250, 2.1, c.woodFar, c.woodFarShade, 15, 3) + wall(320, 1.9, c.woodMid, c.woodMidShade, 13, 8)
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
    + g(1330, 312, 1.18, B.pagoda(c, 5, night))
    + CUT + rect(0, 312, W, 150, c.lake) + path(`M0 312H${W}V330Q1500 340 1000 332T0 336Z`, c.lakeLight)
    + line(range(26, i => `M${40 + (i * 379) % 1940} ${344 + (i * 17) % 72}h${30 + (i % 5) * 12}`), 4, c.lakeLight)
    + g(1000, 372, 1, B.bridge(c, 620, 78, 4.5))
    + g(500, 372, 1.7, blossomTree(c, 2.8)) + g(1560, 372, 1.7, blossomTree(c, 2.8)) + g(250, 390, 1.5, blossomTree(c, 3)) + g(1800, 392, 1.6, blossomTree(c, 3))
    + inked(smooth([[-10, 360], [240, 356], [440, 366], [600, 372], [690, 392]], `L640 ${H + 20}H-10Z`), c.grass, 4.5) + inked(smooth([[1310, 392], [1400, 372], [1600, 364], [1800, 370], [2010, 356]], `V${H + 20}H1370Z`), c.grass, 4.5)
    + many([[660, 388, 0.9], [1346, 390, 0.9]], () => B.stoneLantern(c, true)) + g(560, 392, 1, N.tuft(c.grassDeep)) + g(1480, 392, 1, N.tuft(c.grassDeep))
    + path(`M690 392C640 430 660 470 640 480H1370C1350 470 1360 430 1310 392C1200 424 800 424 690 392Z`, c.lake)
    + g(860, 430, 1, lily(c)) + g(930, 444, 0.8, lily(c)) + g(1180, 436, 0.94, lily(c))
    + rect(0, H - 26, W, 40, c.lake) + line(`M-10 ${H - 26}H640M1370 ${H - 26}H2010`, 4.5));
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
  const roll = dice(77);
  const block = (x, w, h, tone, shade, lights, gap = 24) => {
    const cols = Math.floor((w - 16) / gap);
    const rows = Math.floor((h - 24) / 26);
    return rect(x, 420 - h, w, h, tone) + rect(x + w * 0.74, 420 - h, w * 0.26, h, shade)
      + range(rows, r => range(cols, k => { const on = roll(); return on < 0.42 ? '' : rect(x + 12 + k * gap, 420 - h + 16 + r * 26, gap * 0.5, 14, on > 0.9 ? '#8FE7FF' : lights, 1.5, on < 0.66 ? ' opacity=".45"' : ''); }));
  };
  const sign = (x, y, w, h, tone, text, size) => rect(x - 7, y - 7, w + 14, h + 14, tone, 12, ' opacity=".28"') + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#1A1440" stroke="${tone}" stroke-width="5"/>`
    + [...text].map((ch, i) => `<text x="${x + w / 2}" y="${n(y + (i + 0.82) * (h / [...text].length) - 2)}" font-size="${size}" font-weight="700" text-anchor="middle" fill="#fff" font-family="'Klee One','Hiragino Maru Gothic ProN','Yu Gothic',sans-serif">${ch}</text>`).join('');
  const tower = 'M1000 24L1008 96C1012 170 1030 250 1072 392H1040C1030 352 1016 330 1000 330C984 330 970 352 960 392H928C970 250 988 170 992 96Z';
  return scene([[0, '#120F3D'], [0.5, '#3A2275'], [0.85, '#8E3A94'], [1, '#D9548F']],
    range(46, i => circle((i * 431) % W, (i * 67) % 190, 1.4 + (i % 3) * 0.8, '#fff', ` opacity="${0.5 + (i % 4) * 0.12}"`))
    + circle(1330, 92, 50, '#FFF1BF') + circle(1348, 80, 40, '#3A2275', ' opacity=".0"')
    + range(24, i => { const w = 66 + roll() * 50; return rect(i * 86 - 20, 420 - (120 + roll() * 120), w, 320, '#4A2C86'); })
    + range(17, i => block(i * 122 - 30, 84 + roll() * 28, 130 + roll() * 130, '#35246F', '#2A1C5C', '#FFD66B'))
    // The tower.
    + path(tower, c.red) + path('M1000 24L1008 96C1012 170 1030 250 1072 392H1040C1030 352 1016 330 1000 330Z', c.redShade)
    + line('M982 180H1018M974 226H1026M964 272H1036M952 318H1048M984 180L1024 226M1016 180L976 226M976 226L1034 272M1024 226L966 272M966 272L1044 318M1034 272L956 318', 4, '#FFE9D2')
    + rect(970, 214, 60, 16, '#FFF6E4', 4) + rect(980, 144, 40, 12, '#FFF6E4', 4) + line('M1000 24V-4', 5, '#FFE9D2') + circle(1000, 0, 5, '#FF6A55')
    + block(520, 130, 250, '#2B1D63', '#211650', '#FFE08A', 26) + block(664, 112, 190, '#3C2A82', '#2E2068', '#FFD66B') + block(1120, 118, 216, '#2F2070', '#241858', '#FFE08A') + block(1254, 150, 276, '#3A2880', '#2C1E66', '#FFD66B', 28)
    + block(330, 160, 200, '#33237A', '#281B62', '#FFD66B', 27) + block(1430, 140, 210, '#2B1D63', '#211650', '#FFE08A', 26) + block(150, 150, 250, '#2B1D63', '#211650', '#FFE08A', 26) + block(1600, 170, 240, '#3A2880', '#2C1E66', '#FFD66B', 28) + block(1800, 150, 190, '#2F2070', '#241858', '#FFE08A', 26)
    + sign(606, 196, 40, 118, '#FF5FA8', 'ラーメン', 27) + sign(1206, 230, 38, 92, '#5CE1FF', '本屋', 32) + sign(1370, 190, 40, 120, '#FFD23F', 'カフェ', 32) + sign(440, 250, 38, 92, '#7CFFB2', '花屋', 32) + sign(1540, 240, 38, 92, '#FF8A3D', '寿司', 32)
    // The street: shops with their curtains and a string of lanterns.
    + CUT + [[700, 118], [880, 108], [1130, 112], [1290, 120], [520, 116], [1470, 116], [350, 110], [1650, 118], [180, 112], [1830, 116], [20, 110]].map(([x, w], i) => {
      const tones = [[c.red, c.redShade], ['#2C6BD6', '#1F4FA6'], ['#1E9E77', '#157558'], ['#E8862E', '#B8641A']][i % 4];
      return inked(`M${x - w / 2} 424V336H${x + w / 2}V424Z`, '#FFE3A3', 4) + inked(`M${x - w / 2 - 10} 336H${x + w / 2 + 10}L${x + w / 2 + 2} 314H${x - w / 2 - 2}Z`, tones[1], 4)
        + range(4, k => inked(`M${n(x - w / 2 + 4 + k * ((w - 8) / 4))} 338h${n((w - 8) / 4)}v26q${n(-(w - 8) / 8)} 8 ${n(-(w - 8) / 4)} 0Z`, tones[0], 3));
    }).join('')
    + line('M-10 262Q250 330 500 266T1000 270T1500 266T2010 262', 3) + range(17, i => g(60 + i * 118, 282 + Math.sin(i * 1.58) * 15, 0.5, B.lantern({ ...c, red: '#FF5B45', redLight: '#FFB45E' }, true, 4)))
    + shore([[-10, 420], [500, 420], [1000, 420], [1500, 420], [2010, 420]], '#2A2466'));
}

/** 6. The top of the mountain, above the clouds, as the sun comes up. */
function summit(c, night) {
  const cloud = (x, y, s, tone, shade) => g(x, y, s, path('M-150 30C-190 30 -190 -14 -150 -16C-146 -50 -96 -64 -70 -40C-50 -84 26 -86 44 -40C74 -62 122 -44 122 -8C168 -10 172 30 130 30Z', tone) + path('M-150 30C-172 30 -182 14 -176 0C-140 18 100 20 158 4C160 20 150 30 130 30Z', shade));
  const peak = 'M560 440C700 400 800 280 880 168C904 136 920 112 940 104C960 112 976 98 1000 100C1026 98 1038 112 1062 104C1082 114 1100 140 1122 170C1200 282 1300 400 1440 440Z';
  return scene(night ? [[0, '#0B1138'], [0.6, '#2E3A86'], [1, '#7A5C9E']] : [[0, '#3E7BD6'], [0.35, '#8FB6F2'], [0.62, '#FFC9A8'], [0.85, '#FFE8B0']],
    range(20, i => circle((i * 577) % W, (i * 53) % 110, 1.6 + (i % 3) * 0.7, '#fff', ' opacity=".8"'))
    + circle(1290, 214, 92, night ? c.sun : '#FF6B4A') + circle(1290, 214, 128, night ? c.sun : '#FFE08A', ' opacity=".3"')
    + cloud(260, 260, 1.3, c.cloud, c.cloudShade) + cloud(1700, 270, 1.4, c.cloud, c.cloudShade) + cloud(560, 330, 1.1, c.cloud, c.cloudShade) + cloud(1480, 330, 1.2, c.cloud, c.cloudShade)
    + path(peak, c.fuji) + path('M1000 100C1026 98 1038 112 1062 104C1082 114 1100 140 1122 170C1200 282 1300 400 1440 440H1060C1040 330 1030 200 1000 100Z', c.fujiShade)
    + path('M880 168C904 136 920 112 940 104C960 112 976 98 1000 100C1026 98 1038 112 1062 104C1082 114 1100 140 1122 170C1160 224 1204 280 1250 326C1210 318 1196 292 1170 280C1166 316 1176 350 1150 378C1120 350 1120 306 1096 284C1082 322 1092 372 1062 404C1030 366 1036 312 1010 284C990 318 1000 366 974 392C944 358 950 312 926 286C908 312 912 350 890 370C866 344 868 304 846 290C826 304 800 318 758 330C804 284 842 220 880 168Z', c.snow)
    + path('M1000 100C1026 98 1038 112 1062 104C1082 114 1100 140 1122 170C1160 224 1204 280 1250 326C1210 318 1196 292 1170 280C1166 316 1176 350 1150 378C1120 350 1120 306 1096 284C1082 322 1092 372 1062 404C1044 384 1038 354 1032 326C1030 250 1020 170 1000 100Z', c.snowShade)
    // The gate at the top, and the flag.
    + CUT + g(1000, 122, 0.44, B.torii(c, 7))
    + cloud(700, 400, 1.3, c.cloud, c.cloudShade) + cloud(1300, 404, 1.36, c.cloud, c.cloudShade) + cloud(120, 390, 1.5, c.cloud, c.cloudShade) + cloud(1880, 396, 1.5, c.cloud, c.cloudShade) + cloud(1000, 430, 1.5, c.cloud, c.cloudShade) + cloud(380, 424, 1.3, c.cloud, c.cloudShade) + cloud(1620, 428, 1.3, c.cloud, c.cloudShade)
    + shore([[-10, 430], [260, 420], [620, 434], [1000, 424], [1400, 436], [1740, 420], [2010, 432]], c.snowGround));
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