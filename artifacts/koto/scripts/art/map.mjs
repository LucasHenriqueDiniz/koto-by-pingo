/**
 * The map of the journey: an island in the sea with the seven places on it, drawn for a computer (1366 wide) and for a
 * phone (390), and the landmark of each place as a picture of its own, for the page moves and opens them.
 */
import { INK, circle, dice, fade, g, inked, line, n, path, puff, range, smooth, svg } from './kit.mjs';
import { blossomTree, maple } from './places.mjs';
import { building, litTree } from './city.mjs';
import * as P from './props.mjs';
import { along, draw, stretches, winding } from './road.mjs';
import { SIDES } from './trail.mjs';

const { N, B } = P;
export const ORDER = ['village', 'gates', 'bamboos', 'lake', 'castle', 'city', 'summit'];

export const MAPS = {
  wide: {
    core: 1366, total: 2600, h: 760, road: 26,
    spots: [[196, 548], [452, 640], [640, 452], [842, 622], [958, 336], [1196, 560], [1206, 214]],
    coast: [[34, 520], [70, 414], [190, 362], [330, 408], [452, 372], [520, 288], [660, 248], [772, 214], [840, 140], [960, 100], [1066, 74], [1132, 30], [1236, 12], [1330, 52], [1352, 190], [1322, 330], [1350, 480], [1330, 640], [1210, 700], [1050, 672], [950, 726], [800, 744], [660, 690], [560, 728], [420, 748], [290, 704], [130, 690], [44, 620]],
    reach: 1,
  },
  narrow: {
    core: 390, total: 1040, h: 1360, road: 20,
    spots: [[116, 236], [274, 392], [114, 556], [276, 722], [112, 888], [276, 1054], [186, 1232]],
    coast: [[20, 180], [70, 104], [190, 86], [262, 178], [346, 226], [378, 330], [360, 470], [384, 600], [372, 760], [386, 900], [376, 1060], [340, 1190], [300, 1300], [190, 1330], [66, 1296], [26, 1160], [8, 1000], [22, 860], [6, 700], [18, 560], [8, 400], [26, 280]],
    reach: 0.68,
  },
};

/** A smooth outline that closes on itself. */
const loop = points => { const p = [...points.slice(-2), ...points, ...points.slice(0, 2)]; const d = smooth(p); const curves = d.slice(1).split('C'); return `M${curves[2].split(' ').slice(-2).join(' ')}C${curves.slice(3, 3 + points.length).join('C')}Z`; };

/** Between one place and the next the road strays, first to one side and then to the other. */
export function mapRoad({ spots, reach }) {
  const points = [{ x: spots[0][0] - 60 * reach, y: spots[0][1] + 8 }];
  spots.forEach(([x, y], i) => {
    points.push({ x, y, stop: true });
    const to = spots[i + 1];
    if (!to) return;
    const bend = (i % 2 ? 1 : -1) * 30 * reach;
    const dx = to[0] - x;
    const dy = to[1] - y;
    const far = Math.hypot(dx, dy);
    points.push({ x: x + dx * 0.34 - (dy / far) * bend, y: y + dy * 0.34 + (dx / far) * bend }, { x: x + dx * 0.68 + (dy / far) * bend, y: y + dy * 0.68 - (dx / far) * bend });
  });
  return winding(points, 5.4);
}

export function island(view, c, night) {
  const map = MAPS[view];
  const { core, total, h: H, spots, coast, reach, road } = map;
  const left = -(total - core) / 2;
  const roll = dice(core);
  const shape = loop(coast);
  const drop = (by, tone, extra = '') => path(shape, tone, ` transform="translate(0 ${by})"${extra}`);
  const lands = { village: c.soil.village[1], gates: c.soil.gates[1], bamboos: c.soil.bamboos[1], lake: c.lakeHill, castle: c.soil.castle[1], city: c.townGround, summit: c.snowGround };
  const lane = along(mapRoad(map), 14);
  const inside = (x, y) => { let odd = false; for (let i = 0, j = coast.length - 1; i < coast.length; j = i++) { const [xi, yi] = coast[i]; const [xj, yj] = coast[j]; if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) odd = !odd; } return odd; };
  const clear = (x, y, w, h) => !spots.some(([sx, sy]) => x + w > sx - 128 * reach && x - w < sx + 128 * reach && y > sy - 176 * reach && y - h < sy + (view === 'wide' ? 78 : 66)) && !lane.some(p => Math.abs(p.x - x) < w + road * 0.7 && p.y > y - h * 0.5 && p.y < y + road);
  // Waves on the open sea, out of the island and of its foam.
  const waves = range(view === 'wide' ? 210 : 120, i => { const x = left + roll() * total; const y = 16 + roll() * (H - 26); return inside(x, y) || inside(x, y - 46) || inside(x - 34, y - 20) || inside(x + 34, y - 20) ? '' : line(i % 3 ? `M${n(x - 15)} ${n(y)}q7.5 -9 15 0t15 0` : `M${n(x - 11)} ${n(y)}q5.5 -7 11 0`, 3, i % 4 ? c.seaLight : c.foam); });
  // The place whose land this is, and none on the border of two: a bamboo does not grow among maples.
  const placeAt = (x, y) => { const near = spots.map(([sx, sy], i) => [Math.hypot(x - sx, y - (sy - 40)), ORDER[i]]).sort((a, b) => a[0] - b[0]); return near[1][0] - near[0][0] > 26 * reach && near[0][1]; };
  const growth = [];
  for (let tries = 0; growth.length < (view === 'wide' ? 58 : 46) && tries < 4000; tries++) {
    const x = roll() * core;
    const y = roll() * H;
    const place = placeAt(x, y);
    const s = (0.5 + roll() * 0.24) * (view === 'wide' ? 1 : 0.76);
    if (!place || !inside(x, y + 10) || !inside(x - 22, y) || !inside(x + 22, y) || !inside(x, y - 50) || y - 150 * s < 6 || !clear(x, y, 24, 60 * s * 1.4) || growth.some(t => Math.hypot(t.x - x, (t.y - y) * 1.5) < (place === 'city' ? 92 : 64) * reach)) continue;
    growth.push({ x, y, s, place, kind: Math.floor(roll() * 3) });
  }
  const plant = { village: k => (k ? N.tree(c, c.leaf, c.leafShade, c.leafLight, 6) : blossomTree(c, 6)), gates: () => N.cedar(c, c.cedar, c.cedarShade, 6), bamboos: k => g(0, 0, 0.5, P.grove(c, 170, k + 2)), lake: k => (k === 1 ? N.tree(c, c.leaf, c.leafShade, c.leafLight, 6) : blossomTree(c, 6)), castle: k => maple(c, ...[[c.maple, c.mapleShade, c.mapleLight], [c.ginkgo, c.ginkgoShade, c.ginkgoLight], [c.amber, c.amberShade, c.amberLight]][k], 6), city: k => (k === 0 ? g(0, 0, 0.94, litTree()) : g(-38, 0, 0.72, building({ w: 104, h: [0, 152, 186][k], roof: k, ...[null, { wall: 'slate', front: 'always', word: '24時間' }, { wall: 'brick', front: 'tavern', word: 'おでん', side: '酒', neon: 'orange' }][k] }, k + 3))), summit: () => SIDES['snow-cedar'][2](c).replace('translate(54 144)', 'translate(0 0)') };
  const roadShape = draw(mapRoad(map));
  const thick = (d, w, tone, extra = '') => `<path d="${d}" fill="none" stroke="${tone}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  // Out of sight at 1920px, where they would be cut by the edge of the window; whole on a wider one and at the end of N1.
  const isles = view === 'wide' ? [[-215, 250, 1.1, P.gullRocks], [-330, 560, 1.6], [1585, 420, 1.15, P.seaGate], [1730, 150, 1.25, k => P.isle(k, false)], [1610, 700, 1.35], [-195, 716, 0.9, k => P.isle(k, false)]] : [[-70, 420, 0.8], [470, 300, 0.8, P.gullRocks], [-90, 980, 0.9], [480, 940, 0.8, P.gullRocks]];
  const body = `<rect x="${left}" width="${total}" height="${H}" fill="url(#sea)"/>` + waves
    + isles.map(([x, y, s, what = P.isle]) => g(x, y, s, what(c))).join('')
    // The island: foam, the cliff that gives it height, sand and grass.
    + thick(shape, 62, c.seaLight, ' opacity=".5" transform="translate(0 16)"') + thick(shape, 34, c.foam, ' opacity=".75" transform="translate(0 16)"')
    + `<g stroke="${INK}" stroke-width="5" stroke-linejoin="round">${drop(26, c.bankShade)}${drop(14, c.bankFace)}${path(shape, c.sand)}</g>`
    + `<clipPath id="land"><path d="${shape}"/></clipPath><g clip-path="url(#land)"><g transform="translate(0 -9)">${path(shape, lands.village)}`
    + [1, 2, 3, 4, 5, 6].map(i => { const [x, y] = spots[i]; const r = 172 * reach + (view === 'wide' ? 26 : 34); return path(puff(x, y - 44 * reach, r * 1.06, r * 0.9, 11, 0.07, i), lands[ORDER[i]]); }).join('')
    + spots.map(([x, y], i) => path(puff(x, y - 20 * reach, 128 * reach, 44 * reach, 9, 0.12, i), INK, ' opacity=".07"')).join('') + '</g></g>'
    + thick(roadShape, road + 9, INK) + thick(roadShape, road, c.earthLight) + thick(roadShape, 4, c.earthDeep, ' stroke-dasharray="2 14"')
    + growth.sort((a, b) => a.y - b.y).map(t => `<ellipse cx="${n(t.x + 3)}" cy="${n(t.y)}" rx="${n(26 * t.s)}" ry="5" fill="${INK}" opacity=".18"/>` + g(t.x, t.y, t.s, plant[t.place](t.kind))).join('');
  const roads = stretches(mapRoad(map));
  void circle;
  void inked;
  return {
    picture: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${left} 0 ${total} ${H}" width="${total}" height="${H}"><defs>${fade('sea', [[0, c.sea], [1, c.seaDeep]])}</defs>${body}</svg>\n`,
    spots: { h: H, steps: spots, road: roads.map(d => d.replace(/\.\d/g, '')) },
    night,
  };
}

/** The landmark of each place, standing on y 206 and 260 wide without the leaves that reach further (300 × 236 in all). */
export const MARKS = {
  village: (c, night) => g(2, 18, 0.35, N.fuji(c)) + g(132, 196, 0.94, B.farmhouse(c, night, 4.6)) + g(54, 202, 0.7, B.farmhouse(c, night, 5)) + g(206, 204, 0.72, blossomTree(c, 5)),
  gates: c => g(56, 176, 0.92, N.cedar(c, c.cedar, c.cedarShade, 4.6)) + g(206, 172, 1, N.cedar(c, c.cedar, c.cedarShade, 4.6)) + g(130, 142, 0.5, B.torii(c, 8)) + g(130, 168, 0.68, B.torii(c, 6)) + g(130, 206, 0.92, B.torii(c, 4.8)) + g(36, 206, 0.62, P.fox(c)) + g(226, 206, 0.62, `<g transform="scale(-1 1)">${P.fox(c)}</g>`),
  bamboos: (c, night) => g(62, 190, 0.8, P.grove(c, 140, 2, true)) + g(198, 188, 0.76, P.grove(c, 168, 9, true)) + g(130, 204, 0.98, B.farmhouse(c, true, 4.4)) + g(30, 206, 0.7, P.shoot(c)) + g(232, 206, 0.8, P.shoot(c)) + (night ? '' : ''),
  lake: (c, night) => path('M8 176C20 146 80 138 130 140C190 138 244 148 252 176C244 204 190 211 130 211C70 211 20 204 8 176Z', c.lake, ` stroke="${INK}" stroke-width="4.6"`) + line('M36 186q10 -7 20 0t20 0M176 196q10 -7 20 0t20 0', 3.4, c.lakeLight) + g(186, 164, 0.7, B.pagoda(c, 4, night, 4.6)) + g(56, 170, 0.72, blossomTree(c, 5)) + g(116, 192, 1, B.bridge(c, 136, 26, 4.4)),
  castle: (c, night) => g(130, 204, 0.5, B.castle(c, night, 7.4)) + g(42, 204, 0.68, maple(c, c.maple, c.mapleShade, c.mapleLight, 5)) + g(212, 204, 0.7, maple(c, c.ginkgo, c.ginkgoShade, c.ginkgoLight, 5)),
  city: () => {
    const tower = 'M130 34L134 74C138 114 150 158 168 206H150C146 184 140 172 130 172C120 172 114 184 110 206H92C110 158 122 114 126 74Z';
    const shop = (x, w, h, spec, roof, k) => g(x, 206, k, building({ w, h, roof, ...spec }, x));
    return shop(4, 104, 172, { wall: 'plum', front: 'neon', word: 'カラオケ', tone: '#FF6BB5' }, 1, 0.76) + shop(180, 100, 190, { wall: 'teal', front: 'curtain', word: '本屋', tone: '#2C6BD6', shade: '#1F4FA6' }, 0, 0.76)
      + inked(tower, '#E8352E', 4.4) + path('M130 36L133 74C137 114 149 158 165 204H152C147 184 140 172 130 172Z', '#B81F22') + line('M121 120H139M115 146L141 122M145 146L119 122M112 158H148', 3.4, '#FFE9D2')
      + inked('M117 100H143V110H117Z', '#FFF6E4', 3.2) + inked('M111 140H149V151H111Z', '#FFF6E4', 3.2) + line('M130 34V14', 6) + line('M130 34V16', 2.4, '#FFE9D2') + circle(130, 12, 4.4, '#FF6A55', ` stroke="${INK}" stroke-width="2.4"`)
      + shop(50, 98, 128, { wall: 'navy', front: 'coffee', word: 'カフェ', tone: '#1E9E77' }, 2, 0.66) + shop(148, 100, 124, { wall: 'rose', front: 'curtain', word: 'そば', tone: '#E8352E', shade: '#B81F22', side: '花', neon: 'pink' }, 1, 0.66)
      + g(130, 208, 0.36, litTree());
  },
  summit: c => g(-12, 26, [0.37, 0.45], N.fuji(c)) + g(128, 52, 0.26, B.torii(c, 13)) + g(40, 206, 0.72, SIDES['snow-cedar'][2](c)).replace('translate(54 144)', 'translate(0 0)') + g(222, 206, 0.8, SIDES['snow-cedar'][2](c)).replace('translate(54 144)', 'translate(0 0)') + g(150, 206, 0.66, P.hut(c)),
};
export const mark = (place, c, night) => svg(300, 236, g(20, 22, 1, MARKS[place](c, night)));
