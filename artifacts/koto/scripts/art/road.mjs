/** The geometry of a level's road: smooth or with corners, cut at its stops, and measured to lay slabs and planks on it. */
import { n } from './kit.mjs';

/** A stretch of road is a list of cubic curves: [x0, y0, x1, y1, x2, y2, x3, y3]. `stop` marks where a step stands. */
const cubic = (a, b1, b2, b, stop) => ({ p: [a.x, a.y, b1.x, b1.y, b2.x, b2.y, b.x, b.y], stop: Boolean(stop) });

/** A road that winds: a smooth curve through every point. */
export function winding(points, pull = 6) {
  return points.slice(1).map((to, i) => {
    const from = points[i];
    const before = points[i - 1] ?? from;
    const after = points[i + 2] ?? to;
    return cubic(from, { x: from.x + (to.x - before.x) / pull, y: from.y + (to.y - before.y) / pull }, { x: to.x - (after.x - from.x) / pull, y: to.y - (after.y - from.y) / pull }, to, to.stop);
  });
}

/** A road of straight stretches with round corners, for a pier or a street. */
export function cornered(points, radius) {
  const segments = [];
  const cut = (at, to, length) => {
    const far = Math.hypot(to.x - at.x, to.y - at.y) || 1;
    return { x: at.x + ((to.x - at.x) / far) * length, y: at.y + ((to.y - at.y) / far) * length };
  };
  let from = points[0];
  points.slice(1).forEach((at, i) => {
    const next = points[i + 2];
    const prev = points[i];
    const turns = next && !at.stop && Math.abs((at.x - prev.x) * (next.y - at.y) - (at.y - prev.y) * (next.x - at.x)) > 1;
    const r = turns ? Math.min(radius, Math.hypot(at.x - prev.x, at.y - prev.y) / 2, Math.hypot(next.x - at.x, next.y - at.y) / 2) : 0;
    const end = turns ? cut(at, prev, r) : at;
    segments.push(cubic(from, cut(from, end, 1), cut(end, from, 1), end, at.stop));
    if (turns) {
      const out = cut(at, next, r);
      segments.push(cubic(end, { x: end.x + (at.x - end.x) * 0.56, y: end.y + (at.y - end.y) * 0.56 }, { x: out.x + (at.x - out.x) * 0.56, y: out.y + (at.y - out.y) * 0.56 }, out));
      from = out;
    } else from = at;
  });
  return segments;
}

export const draw = segments => segments.map(({ p }, i) => `${i ? '' : `M${n(p[0])} ${n(p[1])}`}C${p.slice(2).map(n).join(' ')}`).join('');

/** The road cut at its stops: one drawing for each walk from a step to the next. */
export function stretches(segments) {
  const cuts = [[]];
  for (const segment of segments) {
    cuts[cuts.length - 1].push(segment);
    if (segment.stop) cuts.push([]);
  }
  return cuts.filter(cut => cut.length).map(draw);
}

/** Points along the road every `gap`, each with the direction it goes in (radians). */
export function along(segments, gap, start = 0) {
  const fine = [];
  for (const { p } of segments) {
    for (let i = fine.length ? 1 : 0; i <= 28; i++) {
      const t = i / 28;
      const u = 1 - t;
      const at = k => u * u * u * p[k] + 3 * u * u * t * p[k + 2] + 3 * u * t * t * p[k + 4] + t * t * t * p[k + 6];
      fine.push({ x: at(0), y: at(1) });
    }
  }
  const out = [];
  let left = start;
  for (let i = 1; i < fine.length; i++) {
    const a = fine[i - 1];
    const b = fine[i];
    const length = Math.hypot(b.x - a.x, b.y - a.y);
    while (left <= length && length > 0) {
      const t = left / length;
      out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, a: Math.atan2(b.y - a.y, b.x - a.x) });
      left += gap;
    }
    left -= length;
  }
  return out;
}

/** A point beside the road: `off` to the right of whoever walks it. */
export const beside = ({ x, y, a }, off) => ({ x: x - Math.sin(a) * off, y: y + Math.cos(a) * off, a });
