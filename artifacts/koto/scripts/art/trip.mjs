/**
 * The ground of each level's page: its road, what it crosses and what grows beside it. Every place has a road of its
 * own shape and a composition drawn for a computer (1366 wide) and another for a phone (390), both with more ground at
 * the sides for wider windows. What is written here is only the scenery: the steps are links the page puts on top,
 * where scenes.json says, and nothing is planted under a step, its name or Pingo.
 */
import { readFileSync } from 'node:fs';
import { INK, circle, dice, fade, g, inked, line, n, path, puff, range, rect, smooth } from './kit.mjs';
import { blossomTree, lily, maple } from './places.mjs';
import * as P from './props.mjs';
import * as C from './city.mjs';
import * as S from './snow.mjs';
import { along, beside, cornered, draw, stretches, winding } from './road.mjs';
import { flatten } from './ink.mjs';
import { SIDES, ginkgoLeaf, mapleLeaf } from './trail.mjs';

const { N, B } = P;
const outline = JSON.parse(readFileSync(new URL('../../src/data/path/outline.json', import.meta.url), 'utf8'));
const LEVEL_OF = { village: 'nivel-0', gates: 'nivel-1', bamboos: 'n5', lake: 'n4', castle: 'n3', city: 'n2', summit: 'n1' };
const stepsOf = place => (Array.isArray(outline) ? outline : outline.levels).find(level => level.id === LEVEL_OF[place]).steps;

export const VIEWS = {
  wide: { core: 1366, total: 2600, road: 46, lamp: [104, 122], name: 214 },
  narrow: { core: 390, total: 1040, road: 32, lamp: [92, 108], name: 208 },
};

/** How tall a name's card gets, in the language that needs more room (trip.css has the same widths). */
const cardHeight = (step, width) => {
  const lines = Math.max(...Object.values(step.title).map(title => {
    const long = [...`00.00 ${title}`].reduce((sum, ch) => sum + (ch > '⺀' ? 15.6 : 8.3), 0);
    return Math.ceil((long * 1.1) / (width - 26));
  }));
  return 18 + Math.max(lines, 1) * 19.5 + 19;
};

/** The x of each step, row by row in the order they are walked, with how far each strays from its row; and the phone's sides. */
const PLANS = {
  village: { shape: 'winding', rows: [[[138, 0], [382, -34], [640, 20], [1000, -26]], [[1160, 10], [760, -34], [500, 16], [230, -14]], [[136, 0], [404, 36], [700, -26], [960, 20]], [[1150, 6], [830, -30], [540, 24], [250, -10]], [[160, 0], [420, -34], [700, 24], [1010, -20]], [[1080, 6], [820, -28], [560, 20]]], gate: [280, 18], bends: [1312, 54, 1312, 54, 1160], sides: 'LRLLRLRRLRLLRLRLLRLRRLR', gaps: ['creek', 'bank', 'bank', 'bank', 'bank'] },
  gates: { shape: 'winding', rows: [[[170, 34], [450, 0], [720, 30], [1060, -30]], [[1060, 36], [810, 0], [560, 40], [330, 6]], [[330, -30], [560, 16], [780, -24], [1000, 14], [1200, -16]], [[1080, 30], [820, -10], [560, 34], [300, 0]]], gate: [640, 0], turn: true, bends: [1230, 210, 1312, 120], sides: 'RLRRLRLLRLRLRRLRL', gaps: ['bank', 'bank', 'bank', 'bank'] },
  bamboos: { shape: 'winding', mirror: true, rows: [[[160, 44], [470, -46], [820, 44], [1150, -36]], [[1100, 40], [820, -44], [540, 40], [260, -30]], [[300, -30], [600, 46], [870, -44], [1150, 34]], [[1100, 40], [820, -44], [540, 40], [260, -30]], [[300, -30], [600, 46], [870, -44], [1150, 34]], [[1140, 0], [920, -44], [700, 40], [480, -36], [260, 30]]], gate: [700, 0], turn: true, bends: [1312, 100, 1312, 100, 1312, 100], sides: 'LLRLRRLRLLRLRLLRLRRLRLLRL', gaps: ['bank', 'bank', 'bank', 'bank', 'bank', 'bank'] },
  lake: { shape: 'cornered', rows: [[[140, 0], [400, 70], [660, 0], [960, 70]], [[1000, 60], [760, 0], [520, 60], [280, 0]], [[270, 0], [560, 64], [840, 0], [1130, 64]], [[1080, 60], [810, 0], [540, 60], [280, 0]], [[250, 0], [470, 70], [690, 0], [910, 70], [1130, 0]]], gate: [700, 0], turn: true, bends: [1150, 128, 1312, 100, 1312], sides: 'RLLRLRRLRLLRLRLLRLRRL', gaps: ['shoal', 'shoal', 'shoal', 'shoal', 'shoal'] },
  castle: { shape: 'cornered', mirror: true, rows: [[[176, 0], [440, 0], [880, 0], [1150, 0]], [[1090, 0], [820, 0], [560, 0], [300, 0]], [[340, 0], [610, 0], [880, 0], [1170, 0]], [[1130, 0], [860, 0], [450, 0], [180, 0]]], gate: [700, 0], turn: true, bends: [1312, 196, 1312, 54], sides: 'LRLRRLRLLRLRRLRL', gaps: ['rampart', 'rampart', 'rampart', 'rampart'] },
  city: { shape: 'cornered', rows: [[[176, 0], [460, 0], [760, 0], [1010, 0]], [[1160, 0], [880, 0], [600, 0], [200, 0]], [[230, 0], [510, 0], [760, 0], [1010, 0]], [[1090, 0], [700, 0], [420, 0], [160, 0]]], gate: [690, 0], turn: true, bends: [1312, 54, 1240, 54], sides: 'RLRLLRLRRLRLRLLR', gaps: ['shops', 'canal', 'shops', 'canal'] },
  summit: { shape: 'winding', rows: [[[150, -40], [420, -16], [690, 8], [1080, 40]], [[1120, -36], [740, -6], [460, 18], [200, 42]], [[240, -40], [570, -10], [830, 16], [1080, 40]], [[1090, -30], [830, -8], [450, 24], [176, 44]], [[240, -36], [600, 0], [960, 36]]], gate: [700, 0], turn: true, bends: [1312, 60, 1250, 54, 1250], sides: 'LRRLRLRLLRLRRLRLRRL', gaps: ['snowbank', 'snowbank', 'snowbank', 'snowbank', 'snowbank'] },
};

/** Where everything on a level's page stands. */
export function layout(place, view) {
  const plan = PLANS[place];
  const { core, name } = VIEWS[view];
  const steps = stepsOf(place);
  const cards = steps.map(step => cardHeight(step, name));
  const stops = [];
  const points = [];
  const gapsAt = [];
  if (view === 'wide') {
    let base = 196;
    let at = 0;
    points.push({ x: -640, y: base - 8 }, { x: -120, y: base + 14 });
    plan.rows.forEach((row, r) => {
      const last = r === plan.rows.length - 1;
      const firstDy = Math.min(...row.map(([, dy]) => dy));
      if (r) base -= firstDy;
      else base = Math.max(base, base - firstDy - 20);
      row.forEach(([x, dy]) => { const point = { x, y: base + dy, stop: true }; points.push(point); stops.push(point); });
      const under = Math.max(...row.map(([, dy], i) => dy + 32 + cards[at + i]));
      at += row.length;
      const forward = r % 2 === 0;
      if (last && !plan.turn) {
        const [x, dy] = plan.gate;
        const y = plan.shape === 'cornered' ? base + row.at(-1)[1] : base + dy;
        points.push({ x, y, stop: true }, { x: forward ? 1500 : -134, y: y + 6 }, { x: forward ? 2006 : -640, y });
        base += under;
      } else {
        const from = base + row.at(-1)[1];
        // Under the names there is room for what stands at the edge of the terrace: houses, trees, a wall.
        const gap = plan.gaps[r] === 'shops' ? 236 : plan.gaps[r] === 'canal' ? 250 : plan.gaps[r] === 'shoal' ? 158 : 176;
        gapsAt.push({ kind: plan.gaps[r], y: base + under + (plan.gaps[r] === 'shops' ? 212 : plan.gaps[r] === 'canal' ? 186 : plan.gaps[r] === 'shoal' ? 66 : 124), top: base + under + 12 });
        base += under + gap + 134;
        const nextRow = plan.rows[r + 1] ?? [plan.gate];
        if (last) base += 40;
        const to = base - Math.min(...nextRow.map(([, dy]) => dy)) + nextRow[0][1];
        const side = forward ? 1 : -1;
        const out = plan.bends[r];
        if (plan.shape === 'cornered') points.push({ x: out - side * 14, y: from }, { x: out - side * 14, y: to });
        else points.push({ x: out - side * 34, y: from + 30 }, { x: out, y: (from + to) / 2 - 40 }, { x: out, y: (from + to) / 2 + 40 }, { x: out - side * 34, y: to - 30 });
        if (last) {
          points.push({ x: plan.gate[0], y: to, stop: true }, { x: forward ? -134 : 1500, y: to + 6 }, { x: forward ? -640 : 2006, y: to });
          base += 40;
        }
      }
    });
    if (plan.mirror) points.forEach(point => { point.x = core - point.x; });
    const gate = points.filter(point => point.stop).at(-1);
    const segments = plan.shape === 'cornered' ? cornered(points, 34) : winding(points);
    const height = Math.round(Math.max(base, gate.y + 60) + 64);
    const names = stops.map((s, i) => ({ x0: s.x - name / 2, x1: s.x + name / 2, y0: s.y + 30, y1: s.y + 32 + cards[i] }));
    return { view, core, height, stops, gate, segments, names, gapsAt, pingo: s => ({ x0: s.x - 112, x1: s.x - 40, y0: s.y - 96, y1: s.y + 14 }) };
  }
  const roll = dice(place.length * 97 + 5);
  let y = 150;
  points.push({ x: 195, y: -60 });
  steps.forEach((_, i) => {
    const left = plan.sides[i] === 'L';
    if (i) {
      // Every few steps the names stop and the place shows: a clearing that ends in a terrace.
      const wall = i % 4 === 3 && i < steps.length - 1;
      const under = y - 58 + cards[i - 1] / 2;
      const kind = plan.gaps[gapsAt.length % plan.gaps.length];
      y += Math.max(144, (cards[i] + cards[i - 1]) / 2 + 24) + (wall ? (place === 'city' ? 176 : 138) : 0);
      if (wall) gapsAt.push({ kind, y: y - cards[i] / 2 - 58 - (kind === 'shops' ? 34 : kind === 'canal' ? 78 : kind === 'shoal' ? 70 : 46), top: under + 8 });
    }
    const x = (left ? 104 : 286) + (plan.shape === 'cornered' ? 0 : Math.round(roll() * 16 - 8));
    const before = points.at(-1);
    // Corners turn just under a step's name, where the street can be seen.
    if (plan.shape === 'cornered' && i && Math.abs(before.x - x) > 40) points.push({ x: before.x, y: before.y + 22 }, { x, y: before.y + 22 });
    const point = { x, y, stop: true };
    points.push(point);
    stops.push(point);
  });
  const before = points.at(-1);
  y += 214;
  if (plan.shape === 'cornered') points.push({ x: before.x, y: before.y + 74 }, { x: 195, y: before.y + 74 });
  points.push({ x: 195, y, stop: true }, { x: 195, y: y + 200 });
  const names = stops.map((s, i) => { const left = s.x < 195; const mid = s.y - 58; return { x0: left ? s.x + 56 : s.x - 56 - name, x1: left ? s.x + 56 + name : s.x - 56, y0: mid - cards[i] / 2, y1: mid + cards[i] / 2 }; });
  return { view, core, height: Math.round(y + 150), stops, gate: { x: 195, y }, segments: plan.shape === 'cornered' ? cornered(points, 26) : winding(points, 5.4), names, gapsAt, pingo: s => (s.x < 195 ? { x0: s.x - 98, x1: s.x - 40, y0: s.y - 76, y1: s.y + 10 } : { x0: s.x + 40, x1: s.x + 98, y0: s.y - 76, y1: s.y + 10 }) };
}

/** Drawings used more than once are written once and stamped: a third of the size. */
let stamps = new Map();
const put = (x, y, scale, body) => {
  if (!stamps.has(body)) stamps.set(body, `s${stamps.size}`);
  const [sx, sy] = Array.isArray(scale) ? scale : [scale, scale];
  const r = value => Math.round(value * 100) / 100;
  return `<use href="#${stamps.get(body)}" transform="translate(${Math.round(x)} ${Math.round(y)}) scale(${sx === sy ? r(sx) : `${r(sx)} ${r(sy)}`})"/>`;
};

/* ---------- the roads ---------- */
const stroke = (d, width, color, extra = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${n(width)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
/** Pieces laid across the road one after the other, in the order of `tones`. */
const dashes = (d, width, long, tones, gap) => { const turn = tones.length * (long + gap); return [...new Set(tones)].map(tone => tones.map((t, i) => (t === tone ? `<path d="${d}" fill="none" stroke="${tone}" stroke-width="${n(width)}" stroke-dasharray="${n(long)} ${n(turn - long)}" stroke-dashoffset="${n(-i * (long + gap))}"/>` : '')).join('')).join(''); };
const turned = ({ x, y, a }, body) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${Math.round((a * 180) / Math.PI)})">${body}</g>`;
const bed = (d, w, edge, top) => stroke(d, w + 9, INK, ' opacity=".16" transform="translate(5 9)"') + stroke(d, w + 9, INK) + stroke(d, w, edge) + stroke(d, w * 0.74, top);

const ROADS = {
  village(c, road, w) {
    const d = draw(road);
    const roll = dice(4);
    return bed(d, w, c.earthShade, c.earth)
      + stroke(d, w * 0.36, c.earthLight, ` stroke-dasharray="${n(w * 1.7)} ${n(w * 1.1)}"`)
      + along(road, 34, 12).map((p, i) => { const q = beside(p, (i % 2 ? 1 : -1) * w * (0.2 + roll() * 0.14)); return roll() < 0.55 ? `<ellipse cx="${n(q.x)}" cy="${n(q.y)}" rx="${n(2.4 + roll() * 2.4)}" ry="${n(1.8 + roll())}" fill="${c.earthDeep}"/>` : ''; }).join('')
      // Grass that hangs over the edges.
      + along(road, 46, 20).map((p, i) => { const q = beside(p, (i % 2 ? 1 : -1) * (w * 0.5 + 5)); return put(q.x, q.y + 7, 0.36 + roll() * 0.2, N.tuft(i % 3 ? c.grassShade : c.leaf)); }).join('');
  },
  gates(c, road, w) {
    const roll = dice(9);
    const long = w * 0.62;
    // Slabs: dashes across a thick line, each tone in its turn.
    return bed(draw(road), w, c.stoneShade, c.stoneShade) + dashes(draw(road), w * 0.92, long - 3, [c.stoneLight, c.stonePale, c.stoneLight, c.stone, c.stonePale], 3)
      + along(road, 62, 20).map(p => { const q = beside(p, (roll() - 0.5) * w * 0.6); return roll() < 0.5 ? circle(q.x, q.y, 2.6 + roll() * 2.4, c.grassShade, ' opacity=".75"') : ''; }).join('');
  },
  bamboos(c, road, w) {
    const roll = dice(14);
    const fence = off => { const posts = along(road, 58, 16).map(p => beside(p, off)); return stroke(posts.map((q, i) => `${i ? 'L' : 'M'}${n(q.x)} ${n(q.y - 13)}`).join(''), 3.6, c.bamboo[1]) + posts.map(q => rect(q.x - 3.4, q.y - 19, 6.8, 21, c.bamboo[2], 2, ` stroke="${INK}" stroke-width="2.4"`)).join(''); };
    return fence(-w * 0.72) + bed(draw(road), w, c.earthShade, c.earth) + stroke(draw(road), w * 0.3, c.earthLight, ` stroke-dasharray="${n(w)} ${n(w * 1.9)}"`)
      + along(road, 40, 8).map((p, i) => { const q = beside(p, (roll() - 0.5) * w * 0.7); return roll() < 0.6 ? `<path transform="translate(${n(q.x)} ${n(q.y)}) rotate(${Math.round(roll() * 180)})" d="M-8 0Q0 -5 8 0Q0 5 -8 0Z" fill="${i % 2 ? c.bamboo[0] : c.goldShade}"/>` : ''; }).join('') + fence(w * 0.74);
  },
  lake(c, road, w) {
    const d = draw(road);
    // A pier of planks on posts, and its shadow in the water.
    const posts = along(road, 74, 30).filter(p => Math.abs(Math.sin(p.a)) < 0.6);
    return stroke(d, w + 6, c.lakeDeep, ' opacity=".55" transform="translate(7 20)"')
      + posts.map(p => [-1, 1].map(s => { const q = beside(p, s * w * 0.5); return rect(q.x - 5, q.y - 2, 10, 27, c.woodShade, 3, ` stroke="${INK}" stroke-width="3"`) + `<ellipse cx="${n(q.x)}" cy="${n(q.y + 26)}" rx="11" ry="3.6" fill="none" stroke="${c.lakeLight}" stroke-width="2.6"/>`; }).join('')).join('')
      + stroke(d, w + 8, INK) + stroke(d, w, c.woodShade)
      + dashes(d, w, 13, [c.wood, c.plank, c.woodLight, c.plank, c.wood, c.woodLight, c.wood], 2.4);
  },
  castle(c, road, w) {
    const roll = dice(21);
    return bed(draw(road), w + 12, c.stoneShade, c.stoneShade)
      + dashes(draw(road), w + 10, 20, [c.stone, c.stoneLight, c.stone, c.stonePale], 3)
      + stroke(draw(road), w * 0.8, c.gravelShade) + stroke(draw(road), w * 0.68, c.gravel)
      + along(road, 19, 9).map(p => { const q = beside(p, (roll() - 0.5) * w * 0.5); return `<ellipse cx="${n(q.x)}" cy="${n(q.y)}" rx="${n(1.6 + roll() * 2)}" ry="1.6" fill="${c.gravelShade}"/>`; }).join('');
  },
  city(c, road, w, stops) {
    const d = draw(road);
    return stroke(d, w + 24, INK) + stroke(d, w + 16, '#4B4391') + dashes(d, w + 16, 24, ['#6E66C0'], 2) + stroke(d, w, '#38316F') + stroke(d, 3.4, '#FFD66B', ' stroke-dasharray="15 17"')
      // A crossing before each sign.
      + along(road, 4).filter((p, i, all) => stops.some(s => Math.abs(Math.hypot(p.x - s.x, p.y - s.y) - w * 1.9) < 2.1 && Math.abs(Math.hypot((all[i - 1] ?? p).x - s.x, (all[i - 1] ?? p).y - s.y) - w * 1.9) > 2)).slice(0, 40).map(p => turned(p, range(4, i => rect(-9, -w * 0.44 + (i * w * 0.88) / 4 + 1.5, 18, w * 0.13, '#E9E6FF', 1.5, ' opacity=".85"')))).join('');
  },
  summit(c, road, w) {
    const d = draw(road);
    const k = w / 46;
    // Snow heaped on both sides, the trail trodden between, and a rope to hold on the side where the mountain falls.
    return stroke(d, w + 30, c.snowShade, ' transform="translate(4 10)"') + stroke(d, w + 29, INK) + stroke(d, w + 22, c.snow) + stroke(d, w + 9, c.snowShade) + stroke(d, w + 3, c.trailShade) + stroke(d, w * 0.82, c.trail)
      + along(road, 21, 8).map((p, i) => turned(beside(p, (i % 2 ? 1 : -1) * w * 0.15), `<ellipse rx="6" ry="3.7" fill="${c.trailShade}"/>`)).join('')
      + along(road, 150, 60).filter(p => Math.abs(Math.sin(p.a)) > 0.8).map(p => S.post(beside(p, p.a > 0 ? -w * 0.98 : w * 0.98), c, k)).join('');
  },
};

/* ---------- what crosses the page between two rows ---------- */
const across = (y, seed, core, total, sway = 13) => { const roll = dice(seed); const from = -(total - core) / 2 - 20; const count = Math.ceil((total + 40) / 150); return Array.from({ length: count + 1 }, (_, i) => [from + i * 150, y + roll() * sway * 2 - sway]); };
const lower = (points, by) => points.map(([x, y]) => [x, y + by]);
const band = (top, bottom) => `${smooth(top)}L${smooth(bottom.slice().reverse()).slice(1)}Z`;

/** How high an edge is at any x. */
const heightOn = top => {
  const [edge] = flatten(smooth(top));
  return x => { const at = edge.findIndex(p => p[0] >= x); const i = at < 0 ? edge.length - 1 : Math.max(1, at); const [a, b] = [edge[i - 1], edge[i]]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0] || 1); };
};

/** The grass of a terrace where it hangs over the edge: round locks of every length, in one line of ink. */
function fringe(c, top, heightAt, k, seed) {
  const roll = dice(seed);
  let locks = '';
  for (let x = top.at(-1)[0]; x > top[0][0];) {
    // The longer a lock, the deeper it hangs; a short one next to a long one, never two teeth in a row.
    const long = (locks.length % 2 ? 20 + roll() * 12 : 34 + roll() * 18) * k;
    const to = Math.max(top[0][0], x - long);
    const low = heightAt((x + to) / 2) + long * (0.42 + roll() * 0.2);
    locks += `C${n(x - long * 0.06)} ${n(low)} ${n(to + long * 0.06)} ${n(low)} ${n(to)} ${n(heightAt(to) + 2 * k)}`;
    x = to;
  }
  const shape = `${smooth(lower(top, -9 * k))}L${n(top.at(-1)[0])} ${n(top.at(-1)[1] + 3 * k)}${locks}Z`;
  return path(shape, INK, ` opacity=".2" transform="translate(0 ${n(7 * k)})"`) + inked(shape, c.grassTop, 3.6);
}

const GAPS = {
  /** The end of a terrace: earth or mossy stone, with the grass hanging over and a shadow under it. */
  bank(c, y, k, seed, view, place) {
    const top = across(y, seed, view.core, view.total);
    const deep = 36 * k;
    const roll = dice(seed + 3);
    const heightAt = heightOn(top);
    const [face, shade, light] = place === 'gates' ? [c.stone, c.stoneShade, c.stoneLight] : [c.bankFace, c.bankShade, c.bankLight];
    return path(band(lower(top, deep - 4), lower(top, deep + 30 * k)), INK, ' opacity=".13"') + inked(band(top, lower(top, deep)), face, 4)
      + path(band(lower(top, deep * 0.62), lower(top, deep - 2)), shade)
      + top.flatMap(([x]) => [0, 1, 2].map(i => { const px = x + i * 50 + roll() * 20; const py = heightAt(px) + deep * (0.42 + roll() * 0.26); return `<ellipse cx="${n(px)}" cy="${n(py)}" rx="${n((9 + roll() * 9) * k)}" ry="${n((5 + roll() * 3) * k)}" fill="${roll() < 0.5 ? light : shade}"/>`; })).join('')
      // Grass that grows on the edge stands behind its line.
      + top.flatMap(([x]) => [0, 1].map(j => { const px = x + 20 + j * 74 + roll() * 34; return put(px, heightAt(px) - 4 * k, (0.44 + roll() * 0.26) * k, N.tuft(c.grassShade)); })).join('')
      + fringe(c, top, heightAt, k, seed + 9);
  },
  /** A creek, with a bridge where the road goes over it. */
  creek(c, y, k, seed, view, place, road) {
    const top = across(y, seed, view.core, view.total, 12);
    const deep = 50 * k;
    const roll = dice(seed + 7);
    const over = along(road, 13).filter(p => p.y > y - 18 * k && p.y < y + deep + 16 * k);
    const water = path(band(lower(top, -9), lower(top, deep + 9)), c.grassDeep) + inked(band(top, lower(top, deep)), c.wave, 4) + path(band(lower(top, 3), lower(top, 13 * k)), c.waveDeep) + path(band(lower(top, deep * 0.5), lower(top, deep * 0.62)), c.waveLight, ' opacity=".7"')
      + line(top.map(([x, at], i) => `M${n(x + roll() * 60)} ${n(at + deep * (0.3 + (i % 3) * 0.2))}q18 -7 36 0t36 0`).join(''), 3.4, c.foam)
      + top.map(([x, at], i) => (i % 2 ? g(x + 40 + roll() * 60, at + deep * (roll() < 0.5 ? 0.96 : 0.2), 0.7 * k, N.stone(c, 44, 26)) : '')).join('');
    return { under: water, over: over.map(p => turned(p, inked(`M-6.5 ${-view.road * 0.66}H6.5V${view.road * 0.66}H-6.5Z`, c.woodLight, 2.4))).join('')
      + [-1, 1].map(s => { const rail = over.map(p => beside(p, s * view.road * 0.68)); return rail.length > 1 ? stroke(rail.map((q, i) => `${i ? 'L' : 'M'}${n(q.x)} ${n(q.y - 12 * k)}`).join(''), 9 * k, INK) + stroke(rail.map((q, i) => `${i ? 'L' : 'M'}${n(q.x)} ${n(q.y - 12 * k)}`).join(''), 4.4 * k, c.red) + rail.filter((_, i) => i % 3 === 0).map(q => rect(q.x - 3.5, q.y - 17 * k, 7, 20 * k, c.red, 2, ` stroke="${INK}" stroke-width="2.6"`)).join('') : ''; }).join('') };
  },
  /** Where the lake gets shallow: lighter water and a line of foam. */
  shoal(c, y, k, seed, view) {
    const top = across(y, seed, view.core, view.total, 20);
    return path(band(top, lower(top, 46 * k)), c.lakeLight, ' opacity=".5"') + path(band(lower(top, 14 * k), lower(top, 32 * k)), c.foam, ' opacity=".35"') + stroke(smooth(lower(top, -7 * k)), 3.4, c.foam, ' stroke-dasharray="46 30 12 34" opacity=".85"') + stroke(smooth(lower(top, 54 * k)), 3.4, c.lakeLight, ' stroke-dasharray="70 40"');
  },
  /** The castle's stone wall, with a stretch of white wall on it. */
  rampart(c, y, k, seed, view) {
    const from = -(view.total - view.core) / 2 - 10;
    const deep = 50 * k;
    const roll = dice(seed);
    // One stretch of stones, laid again and again.
    const reach = 660;
    let stretch = '';
    [0, 1, 2].forEach(r => { let x = 0; while (x < reach - 1) { let w = (30 + roll() * 34) * k; if (reach - x - w < 24 * k) w = reach - x; stretch += rect(x + 1.5, 4 + (r * (deep - 6)) / 3, w - 3, (deep - 6) / 3 - 2.4, roll() < 0.3 ? c.stoneLight : roll() < 0.4 ? c.stoneShade : c.stone, 5 * k); x += w; } });
    const stones = range(Math.ceil((view.total + 20) / reach), i => put(from + i * reach, y, 1, stretch));
    let walls = '';
    for (let x = from + roll() * 80; x < from + view.total; x += (330 + roll() * 260) * k) walls += g(x, y + 2, k * 0.86, P.wall(c, Math.round(150 + roll() * 90)));
    return rect(from, y + deep, view.total + 20, 26 * k, INK, 0, ' opacity=".14"') + walls + inked(`M${from} ${n(y)}H${from + view.total + 20}V${n(y + deep)}H${from}Z`, c.stoneDeep, 4) + stones + rect(from, y + deep - 9 * k, view.total + 20, 8 * k, INK, 0, ' opacity=".12"');
  },
  /** A row of shops between two streets, with their feet on y. */
  shops(c, y, k, seed, view, place, road, free) {
    const from = -(view.total - view.core) / 2 - 10;
    const to = from + view.total + 20;
    const { out, lights } = C.street(from, to, y, k, seed, free);
    // The pavement in front of them: a step of pale stone, and the light that falls on it.
    return rect(from, y - 3 * k, to - from, 17 * k, '#4A4196') + rect(from, y + 14 * k, to - from, 5 * k, '#1D1650') + lights + out;
  },
  /** The canal, and the parapets of the bridge where the street goes over it. */
  canal(c, y, k, seed, view, place, road) {
    const from = -(view.total - view.core) / 2 - 10;
    const deep = 62 * k;
    const over = along(road, 12).filter(p => p.y > y - 22 * k && p.y < y + deep + 26 * k);
    const rails = [-1, 1].map(side => { const at = over.map(p => beside(p, side * (view.road * 0.5 + 13))); return at.length > 1 ? stroke(at.map((q, i) => `${i ? 'L' : 'M'}${n(q.x)} ${n(q.y)}`).join(''), 15 * k, INK) + stroke(at.map((q, i) => `${i ? 'L' : 'M'}${n(q.x)} ${n(q.y)}`).join(''), 8 * k, '#B9B2F2') + [at[0], at.at(-1)].map(q => inked(`M${n(q.x - 8 * k)} ${n(q.y + 5 * k)}v${n(-22 * k)}h${n(16 * k)}v${n(22 * k)}Z`, '#8C84DA', 3) + circle(q.x, q.y - 24 * k, 8 * k, '#FFE48A', ` stroke="${INK}" stroke-width="3"`)).join('') : ''; }).join('');
    return { under: C.canal(from, from + view.total + 20, y, k, seed), over: rails };
  },
  /** A shelf of snow with its blue shade. */
  snowbank(c, y, k, seed, view) {
    const top = across(y, seed, view.core, view.total, 17);
    const deep = 38 * k;
    const roll = dice(seed + 1);
    const heightAt = heightOn(top);
    return path(band(lower(top, deep - 2), lower(top, deep + 26 * k)), c.snowShade, ' opacity=".8"') + inked(band(top, lower(top, deep)), c.snowDeep, 3.6) + path(band(lower(top, deep * 0.55), lower(top, deep - 2)), c.iceShade)
      + top.flatMap(([x]) => [0, 1, 2].map(i => { const px = x + i * 48 + roll() * 22; const at = heightAt(px); const long = (12 + roll() * 18) * k; return path(`M${n(px - 6 * k)} ${n(at + 2)}H${n(px + 6 * k)}L${n(px)} ${n(at + long)}Z`, c.snow); })).join('')
      + stroke(smooth(lower(top, -3)), 13 * k, c.snow) + stroke(smooth(lower(top, 4)), 2.6, c.iceShade);
  },
};

/** The plane behind: a low rise with woods on it, in the ground's own colours and with no line around. */
function behind(c, place, y, high, seed, view, k, fields) {
  if (!c.back[place]) return '';
  const [hill, tone, shade] = c.back[place];
  const roll = dice(seed);
  const from = -(view.total - view.core) / 2 - 20;
  const rise = Array.from({ length: Math.ceil(view.total / 170) + 2 }, (_, i) => [from + i * 170, y - high * (i % 2 ? 0.26 + roll() * 0.16 : 0.5 + roll() * 0.24)]);
  const at = x => { const i = Math.max(0, Math.min(rise.length - 2, Math.floor((x - from) / 170))); const t = (x - rise[i][0]) / 170; return rise[i][1] + (rise[i + 1][1] - rise[i][1]) * t; };
  let woods = '';
  for (let x = from + roll() * 40; x < from + view.total; x += (roll() < 0.24 ? 90 + roll() * 120 : 26 + roll() * 34) * k) {
    const s = (0.62 + roll() * 0.4) * k;
    const kind = place === 'gates' ? N.cedar(c, tone, shade) : place === 'summit' ? N.cedar(c, tone, shade) : place === 'bamboos' ? `<g transform="translate(0 -60)">${N.bambooLeaves(tone, shade)}</g>${N.bamboo(0, -96, 4, 11, c, [tone, shade, tone], 0, 3)}` : N.tree(c, tone, shade, tone);
    // Nothing grows at the edge of a flooded field.
    if (fields.some(f => x > f.x0 - 34 * k && x < f.x1 + 34 * k && at(x) + 14 > f.y0 && at(x) - 130 * s < f.y1)) continue;
    woods += put(x, at(x) + 8, s, kind);
  }
  return woods + path(smooth(rise, `V${n(y + 6)}H${n(from)}Z`), hill);
}

/* ---------- what grows and stands beside the road ---------- */
const side = (name, scale = 1) => { const [w, h, make] = SIDES[name]; return { w: w * scale, h: h * scale, words: name === 'stall', name, draw: (c, night) => g((-w * scale) / 2, -h * scale + 4, scale, make(c, night)) }; };
const own = (w, h, make, flat) => ({ w, h, draw: make, flat });
const PLANTS = {
  village: {
    big: [side('farmhouse', 0.94), side('cherry', 0.82), { ...own(168, 78, c => g(-84, -74, 1, P.paddy(c, 168, 70, false)), true), name: 'paddy' }, side('tree', 1), { ...own(212, 96, c => g(-106, -92, 1, P.paddy(c, 212, 88, false)), true), name: 'paddy' }],
    mid: [own(72, 124, P.scarecrow), side('tree', 0.8), own(72, 84, P.haystack), side('cherry', 0.6), own(52, 90, P.sunflower), side('tree', 0.62)],
    small: [own(38, 34, c => P.flowers(c, c.cream)), own(38, 34, c => P.flowers(c, c.sakura)), own(40, 28, c => g(0, 0, 0.8, N.tuft(c.leaf))), own(40, 24, c => N.stone(c, 36, 20, 3)), own(38, 34, c => P.flowers(c, c.gold)), own(44, 36, c => N.tuft(c.grassShade))],
  },
  gates: {
    big: [side('cedar', 1.16), side('cedar', 1), side('torii', 0.74), side('cedar', 1.3)],
    mid: [side('stone-lantern', 0.8), own(70, 96, P.fox), side('cedar', 0.76), own(66, 96, c => g(0, 0, 0.94, `<g transform="scale(-1 1)">${P.fox(c)}</g>`)), side('stone-lantern', 0.7)],
    small: [own(70, 40, c => g(0, 0, 0.8, P.fern(c))), own(32, 28, P.mushroom), own(44, 26, c => N.stone(c, 42, 24, 3)), own(54, 34, c => g(0, 0, 0.64, P.fern(c))), own(30, 26, c => g(0, -10, 0.8, mapleLeaf(c.maple))), own(44, 36, c => N.tuft(c.grassDeep))],
  },
  bamboos: {
    big: [own(130, 214, c => P.grove(c, 188, 2)), own(130, 176, c => P.grove(c, 150, 9)), own(150, 236, c => P.grove(c, 208, 5))],
    mid: [side('stone-lantern', 0.78), own(118, 90, P.fountain), own(100, 128, c => g(0, 0, 0.72, P.grove(c, 160, 12))), own(80, 44, c => N.stone(c, 74, 42, 4))],
    small: [own(30, 48, P.shoot), own(60, 36, c => g(0, -14, 0.9, N.bambooLeaves(c.bamboo[0], c.bamboo[1]))), own(26, 40, c => g(0, 0, 0.76, P.shoot(c))), own(44, 26, c => N.stone(c, 38, 22, 3)), own(70, 40, c => g(0, 0, 0.7, P.fern(c))), own(44, 36, c => N.tuft(c.grassShade))],
  },
  lake: {
    big: [own(172, 172, c => P.isle(c)), side('boat', 0.94), own(150, 140, c => g(0, 0, 0.86, P.isle(c)))],
    mid: [own(122, 60, c => g(-61, -56, 0.94, SIDES.lily[2](c))), own(66, 84, P.reeds), own(150, 66, c => g(0, -10, 0.72, P.isle(c, false))), own(100, 50, c => g(-50, -46, 0.78, SIDES.lily[2](c)))],
    small: [own(56, 30, c => g(0, -8, 0.8, lily(c))), own(60, 14, c => line('M-26 -4Q-13 -11 0 -4T26 -4', 3.6, c.lakeLight), true), own(24, 20, c => g(0, -8, 0.7, N.blossom(c, c.sakura)), true), own(76, 14, c => line('M-34 -4Q-17 -12 0 -4T34 -4', 3.6, c.foam), true), own(24, 20, c => g(0, -8, 0.6, N.blossom(c, c.sakuraLight)), true)],
  },
  castle: {
    big: [side('maple', 1.02), side('ginkgo', 1), own(110, 124, P.persimmon), side('maple', 1.16), side('ginkgo', 0.86)],
    mid: [side('banner', 0.66), own(76, 78, P.drum), side('stone-lantern', 0.76), side('maple', 0.7), side('banner', 0.58)],
    small: [own(30, 26, c => g(0, -9, 0.84, mapleLeaf(c.maple)), true), own(30, 26, c => g(0, -9, 0.8, ginkgoLeaf(c.ginkgoShade)), true), own(44, 26, c => N.stone(c, 42, 22, 3)), own(28, 24, c => g(0, -9, 0.7, mapleLeaf(c.amberShade)), true), own(40, 34, c => N.tuft(c.autumnShade))],
  },
  city: {
    big: [side('stall', 0.86), own(112, 122, () => C.litTree()), side('vending', 0.84), own(100, 110, () => g(0, 0, 0.88, C.litTree(null, ['#C2548F', '#96376B', '#E283B4'])))],
    mid: [own(74, 132, () => C.lamp()), own(92, 62, () => C.bicycle()), own(74, 132, () => C.lamp()), own(96, 66, () => C.bench(P.cat())), own(36, 122, () => P.signal()), own(96, 66, () => C.bench(P.cat('#E9E6FF')))],
    small: [own(66, 44, () => C.planter()), own(110, 24, () => C.puddle(C.NEON.pink), true), own(40, 50, () => C.board()), own(110, 24, () => C.puddle(C.NEON.blue), true), own(66, 44, () => C.planter()), own(110, 24, () => C.puddle(C.NEON.gold), true)],
  },
  summit: {
    big: [side('snow-cedar', 1.1), { ...own(176, 108, P.hut), name: 'hut' }, side('snow-cedar', 0.94), { ...own(204, 92, S.onsen), name: 'onsen' }, side('snow-cedar', 1.26)],
    mid: [side('snowman', 0.8), own(74, 78, S.yukimi), own(92, 98, S.crane), { ...own(140, 46, c => g(0, -14, 1, P.pond(c, 126))), name: 'pond' }, own(86, 56, S.jizo), side('snow-cedar', 0.7), own(74, 78, S.yukimi), own(150, 78, c => g(-66, 0, 1, P.flags(c, 132, [c.red, c.gold, c.wave, c.leaf, c.sakura]))), own(104, 44, S.sled), own(56, 48, P.cairn)],
    small: [own(84, 24, c => P.drift(c, 80, 3)), own(56, 18, c => P.drift(c, 52, 3)), own(44, 26, c => N.stone(c, 38, 22, 3) + g(-2, -12, 0.42, P.drift(c, 60))), own(22, 22, c => line('M0 -20V0M-9 -15L9 -5M-9 -5L9 -15', 3, c.snowShade), true)],
  },
};
/** What moves on each ground and how much of it, on a computer; and what smokes, from where. */
const LIVELY = { village: ['butterfly', 5], gates: ['glint', 7], bamboos: ['glint', 8], lake: ['koi', 8], castle: ['dragonfly', 5], city: ['glint', 8], summit: ['glint', 7] };
const SMOKING = new Map([['farmhouse', [0, 138, 'smoke']], ['hut', [44, 98, 'smoke']], ['onsen', [-6, 52, 'smoke']], ['stall', [0, 118, 'smoke']]]);
/** How many of each, on a computer. A phone gets what fits. */
const HOW_MANY = { village: [20, 16, 56], gates: [24, 14, 60], bamboos: [26, 12, 54], lake: [12, 20, 70], castle: [22, 18, 62], city: [12, 26, 30], summit: [22, 24, 58] };

/** The scene of a place for a view: the picture, and where the page puts its links, Pingo and what moves. */
export function trip(place, view, c, night) {
  const size = VIEWS[view];
  const plan = layout(place, view);
  stamps = new Map();
  const { core, total } = size;
  const { height: H, segments, stops, gate, names } = plan;
  const phone = view === 'narrow';
  const left = -(total - core) / 2;
  const w = size.road;
  const taken = [
    ...names,
    ...stops.map(s => ({ x0: s.x - size.lamp[0] / 2 - 4, x1: s.x + size.lamp[0] / 2 + 4, y0: s.y - size.lamp[1] - 16, y1: s.y + 8 })),
    ...stops.map(plan.pingo),
    { x0: gate.x - (phone ? 124 : 150), x1: gate.x + (phone ? 124 : 150), y0: gate.y - (phone ? 160 : 196), y1: gate.y + 70 },
    ...(phone ? [{ x0: 0, x1: 390, y0: -20, y1: 26 }] : [{ x0: 40, x1: 700, y0: -20, y1: 30 }]),
  ];
  const lane = along(segments, 16);
  const free = (box, slack = 6) => !taken.some(t => box.x0 < t.x1 + slack && box.x1 > t.x0 - slack && box.y0 < t.y1 + slack && box.y1 > t.y0 - slack);
  const offRoad = (box, half) => !lane.some(p => p.x > box.x0 - half && p.x < box.x1 + half && p.y > box.y0 - half + 4 && p.y < box.y1 + half);
  const roll = dice(place.length * 31 + (phone ? 7 : 1));
  const props = [];
  const k = phone ? 0.62 : 1;
  const isField = ({ kind }) => kind.flat && kind.h > 60;
  // Where the usual windows end, from 1920 to 2560: a tree may go out of the picture there, a hut or a lantern may not.
  const ends = phone ? [] : [-80, core + 80, -334, core + 334];
  const halved = (box, { name = '' }) => !/cherry|tree|cedar|maple|ginkgo/.test(name) && ends.some(x => box.x0 < x && box.x1 > x);

  const seedOf = i => 40 + i * 13 + place.length;
  const gaps = plan.gapsAt.map(({ kind, y }, i) => {
    const made = GAPS[kind](c, y, phone ? 0.8 : 1, seedOf(i), size, place, segments, box => free(box, 2) && offRoad(box, w * 0.72));
    const deep = kind === 'shops' ? 20 : kind === 'canal' ? 78 : kind === 'rampart' ? 58 : 52;
    if (kind !== 'shoal') taken.push({ x0: left, x1: left + total, y0: y - (kind === 'shops' ? 190 : kind === 'rampart' ? 46 : 14) * k, y1: y + deep * k, gap: true });
    return typeof made === 'string' ? { under: made, over: '' } : made;
  });

  // Big things first, then what fits between them. The first of each kind of ground keeps its distance from the next.
  const plant = (kinds, count, scale, slack, near) => {
    let last = -1;
    for (let done = 0, tries = 0; done < count && tries < count * 60; tries++) {
      const grouped = near && props.length && roll() < 0.45;
      const by = grouped ? props[Math.floor(roll() * props.length)] : null;
      const x = by ? by.x + (roll() - 0.5) * 190 * k : left + roll() * total;
      const y = by ? by.y + (roll() - 0.5) * 80 * k : 34 * k + roll() * (H - 40 * k);
      let pick = Math.floor(roll() * kinds.length);
      if (pick === last) pick = (pick + 1) % kinds.length;
      const kind = kinds[pick];
      const s = scale * (0.88 + roll() * 0.26);
      const box = { x0: x - (kind.w * s) / 2, x1: x + (kind.w * s) / 2, y0: y - kind.h * s, y1: y + 5 };
      // Whole or not at all at the edges of the smallest window: nothing looks cut by accident.
      const cut = (box.x0 < 0 && box.x1 > 0) || (box.x0 < core && box.x1 > core);
      if ((cut && (kind.w * s < 90 * k || kind.flat)) || halved(box, kind)) continue;
      if (box.y0 < (kind.flat ? 24 : -50 * k) || y > H - 8 || !free(box, isField({ kind }) ? 22 * k : slack) || !offRoad(box, w * 0.62)) continue;
      taken.push(isField({ kind }) ? { x0: box.x0 - 16 * k, x1: box.x1 + 16 * k, y0: box.y0 - 6, y1: box.y1 + 10 } : { x0: box.x0 + 8 * k, x1: box.x1 - 8 * k, y0: box.y0 + kind.h * s * 0.12, y1: box.y1 });
      props.push({ x, y, s, kind, flip: roll() < 0.5 && !kind.keep });
      last = pick;
      done++;
    }
  };
  // At the edge of each terrace, a line of houses and trees with clearings of its own.
  plan.gapsAt.forEach(({ kind, y, top }, i) => {
    if (kind === 'shops') return;
    let x = left + roll() * 60;
    let last = -1;
    // On the ground above the edge, wherever the edge is at that point; behind the castle's wall, which is straight.
    const edge = kind === 'bank' || kind === 'creek' || kind === 'snowbank' ? heightOn(across(y, seedOf(i), core, total, kind === 'creek' ? 12 : kind === 'snowbank' ? 17 : 13)) : () => y - (kind === 'rampart' ? 44 * k : 0);
    while (x < left + total) {
      let pick = Math.floor(roll() * PLANTS[place].big.length);
      if (pick === last) pick = (pick + 1) % PLANTS[place].big.length;
      const plantKind = PLANTS[place].big[pick];
      const deep = kind === 'shoal' ? 60 : 0;
      const s = Math.min(phone ? 0.84 : 1.34, (y + deep - top + 26) / plantKind.h) * (0.84 + roll() * 0.16);
      const wide = plantKind.w * s;
      const at = { x: x + wide / 2, y: edge(x + wide / 2) + deep - (kind === 'shoal' ? 8 : 18 * k) - roll() * (plantKind.flat ? 8 : 14) * k };
      const box = { x0: x, x1: x + wide, y0: at.y - plantKind.h * s, y1: at.y + 4 };
      const field = isField({ kind: plantKind });
      const apart = field ? 22 * k : 4;
      const open = !taken.some(t => !t.gap && box.x0 < t.x1 + apart && box.x1 > t.x0 - apart && box.y0 < t.y1 + 4 && box.y1 > t.y0 - 4);
      const cut = (box.x0 < 4 && box.x1 > (phone ? wide * 0.5 : -4)) || (box.x0 < core + 4 && box.x1 > core - 4 && !(phone && core - box.x0 > wide * 0.55));
      if (open && !cut && !halved(box, plantKind) && offRoad(box, w * 0.62)) {
        props.push({ ...at, s, kind: plantKind, flip: roll() < 0.5 });
        taken.push(field ? { x0: box.x0 - 16 * k, x1: box.x1 + 16 * k, y0: box.y0 - 6, y1: box.y1 } : { x0: box.x0 + 6, x1: box.x1 - 6, y0: box.y0 + 14, y1: box.y1 });
        last = pick;
        x += (field ? wide + 26 * k : wide * (0.7 + roll() * 0.22)) + (roll() < 0.26 ? (40 + roll() * 100) * k : 0);
      } else x += phone ? 6 : 14;
    }
  });
  const [bigs, mids, smalls] = HOW_MANY[place];
  const area = phone ? (H * total) / (1100 * 2600) : 1;
  plant(PLANTS[place].big, Math.round(bigs * (phone ? area * 2.4 : 1)), phone ? 0.62 : 1, 4, false);
  plant(PLANTS[place].mid, Math.round(mids * (phone ? area * 3 : 1)), phone ? 0.66 : 1, 4, true);
  plant(PLANTS[place].small, Math.round(smalls * (phone ? area * 3 : 1.2)), phone ? 0.72 : 0.94, 9 * k, true);

  // What would lose its top where the panorama ends does not grow there.
  const whole = props.filter(prop => prop.y - prop.kind.h * prop.s > 4);
  const fields = whole.filter(isField).map(({ x, y, s, kind }) => ({ x0: x - (kind.w * s) / 2, x1: x + (kind.w * s) / 2, y0: y - kind.h * s, y1: y }));
  const [front, base, deep] = c.soil[place];
  const patchTones = c.patches[place];
  const patches = range(phone ? 16 : 30, i => { const x = left + roll() * total; const y = roll() * H; const rx = (70 + roll() * 150) * (phone ? 0.6 : 1); return path(puff(x, y, rx, rx * (0.2 + roll() * 0.12), 9, 0.1, i), patchTones[i % patchTones.length]); });
  const standing = whole.sort((a, b) => a.y - b.y).map(({ x, y, s, kind, flip }) => {
    return (kind.flat ? '' : `<ellipse cx="${n(x + 7 * s)}" cy="${n(y)}" rx="${n(kind.w * s * 0.42)}" ry="${n(Math.max(4, kind.w * s * 0.07))}" fill="${place === 'lake' ? c.lakeDeep : INK}" opacity="${place === 'lake' ? 0.4 : 0.17}"/>`)
      + put(x, y, flip && !kind.words ? [-s, s] : s, kind.draw(c, night));
  }).join('');

  const light_ = {
    gates: night ? '' : range(phone ? 3 : 7, i => `<path d="M${left + 300 + i * 370} 0h110L${left + 60 + i * 370} ${H}h-230Z" fill="url(#beam)"/>`),
    bamboos: night ? '' : range(phone ? 3 : 7, i => `<path d="M${left + 260 + i * 360} 0h${90 + (i % 3) * 50}L${left + i * 360 - 60} ${H}h${-150 - (i % 2) * 60}Z" fill="url(#beam)"/>`),
  }[place] ?? '';
  const glows = place === 'city' || night ? stops.map(s => `<ellipse cx="${n(s.x)}" cy="${n(s.y + 2)}" rx="${phone ? 74 : 110}" ry="${phone ? 24 : 34}" fill="url(#pool)"/>`).join('') : '';

  const body = rect(left, 0, total, H, 'url(#soil)') + (place === 'city' ? rect(left, 0, total, H, 'url(#paving)') : patches)
    // The first stretch is the ground of the panorama above, plain: no patch and no ray of light may be cut where the two meet.
    + rect(left, 0, total, 130 * k, 'url(#front)') + plan.gapsAt.map(({ kind, y, top }, i) => (kind === 'shoal' ? '' : place === 'city' ? C.skyline(left - 10, left + total + 10, y - (kind === 'canal' ? 6 : 0), (y - top) * (phone ? 1 : 1.06), 70 + i) : behind(c, place, y, phone ? 70 : (y - top) * 0.9, 70 + i, size, phone ? 0.66 : 1, fields))).join('') + gaps.map(gap => gap.under).join('') + ROADS[place](c, segments, w, stops) + gaps.map(gap => gap.over).join('') + glows + standing + light_;
  // The city has no meadow: its ground is paved.
  const paving = place === 'city' ? `<pattern id="paving" width="220" height="110" patternUnits="userSpaceOnUse">${line('M0 1H220M0 56H220M55 1V56M165 56V111', 2.4, '#352D7F')}${rect(56.5, 2.5, 107, 52, '#30287A')}${rect(166.5, 57.5, 107, 52, '#30287A')}</pattern>` : '';
  const defs = paving + fade('soil', [[0, front], [0.16, base], [1, deep]]) + fade('front', [[0, front, 1], [0.2, front, 1], [1, front, 0]])
    + (light_ ? fade('beam', place === 'gates' ? [[0, '#FFF3B8', 0], [0.14, '#FFF3B8', 0.09], [1, '#FFF3B8', 0.09]] : [[0, '#FDFFE0', 0], [0.14, '#FDFFE0', 0.17], [1, '#FDFFE0', 0.17]]) : '') + (glows ? `<radialGradient id="pool"><stop offset="0" stop-color="${place === 'city' ? '#FF8AC4' : c.gold}" stop-opacity=".5"/><stop offset="1" stop-color="${place === 'city' ? '#FF8AC4' : c.gold}" stop-opacity="0"/></radialGradient>` : '');
  // What moves on the page: koi and butterflies where nothing else is, smoke over the roofs.
  const [kind, count] = LIVELY[place];
  const movers = [];
  for (let tries = 0; movers.length < (phone ? Math.ceil(count * 0.7) : count) && tries < 3000; tries++) {
    const x = Math.round(24 + roll() * (core - (kind === 'koi' ? 180 * k : 70)));
    const y = Math.round(60 + ((movers.length + roll()) / count) * (H - 150));
    const box = { x0: x - 8, x1: x + (kind === 'koi' ? 150 : 40) * k, y0: y - 30 * k, y1: y + 26 * k };
    if (y > H - 60 || !free(box, 3) || (kind === 'koi' && !offRoad(box, w * 0.6))) continue;
    movers.push([kind, x, y]);
  }
  // Light on the water: on the lake between the piers, and along each creek and canal.
  const shine = (x, y) => { const box = { x0: x, x1: x + 64 * k, y0: y - 4, y1: y + 14 * k }; const open = offRoad(box, w * 0.5) && (place !== 'lake' || free(box, 0)); if (open) movers.push(['ripple', Math.round(x), Math.round(y)]); return open; };
  const lights = phone ? 9 : 14;
  if (place === 'lake') for (let i = 0; i < lights; i++) for (let tries = 0; tries < 60 && !shine(10 + roll() * (core - 90 * k), 60 + ((i + roll()) / lights) * (H - 120)); tries++);
  for (const { kind: gap, y } of plan.gapsAt) if (gap === 'creek' || gap === 'canal') for (let i = 0; i < (phone ? 2 : 6); i++) shine(((i + 0.2 + roll() * 0.5) * core) / (phone ? 2 : 6), y + (gap === 'creek' ? 12 + roll() * 18 : 18 + roll() * 26) * k);
  for (const prop of whole) {
    // Every field in the picture has its rice, also at the sides of a wide window.
    if (prop.kind.name === 'paddy') { const wide = prop.kind.w * prop.s; movers.push(['rice', Math.round(prop.x - wide / 2), Math.round(prop.y - (prop.kind.w === 168 ? 74 : 92) * prop.s), Math.round(wide)]); }
    if (prop.kind.name === 'pond' && prop.x > 20 && prop.x < core - 20) movers.push(['ripple', Math.round(prop.x - 34 * prop.s), Math.round(prop.y - 20 * prop.s)]);
    const [dx, up, what] = SMOKING.get(prop.kind.name) ?? [];
    if (what && prop.x > 20 && prop.x < core - 20) movers.push([what, Math.round(prop.x + dx * prop.s * (prop.flip && !prop.kind.words ? -1 : 1)), Math.round(prop.y - up * prop.s)]);
  }
  return {
    picture: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${left} 0 ${total} ${H}" width="${total}" height="${H}"><defs>${defs}${[...stamps].map(([drawing, id]) => `<g id="${id}">${drawing}</g>`).join('')}</defs>${body}</svg>\n`,
    spots: { h: H, steps: stops.map(s => [Math.round(s.x), Math.round(s.y)]), gate: [Math.round(gate.x), Math.round(gate.y)], road: stretches(segments).slice(0, stops.length + 1).map(d => d.replace(/\.\d/g, '')), movers },
  };
}
export { blossomTree, maple };
