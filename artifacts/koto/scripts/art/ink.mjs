/**
 * The ink always goes over the paint. A shape is written as its colour with the line around it, and then the shade and
 * the light that lie on it, which reach that line and would cover half of it. This puts them where a person would have
 * painted them: colour, shades, line. What leaves its shape altogether is cut along it.
 *
 * It works on the finished picture, so no drawing has to remember it (build.mjs runs it over every one).
 */
import { INK, hash } from './kit.mjs';

/* ---------- reading the picture ---------- */
function parse(source) {
  const root = { tag: '', attrs: '', children: [] };
  const open = [root];
  for (const [token, close, tag, attrs, alone] of source.matchAll(/<!--[^]*?-->|<(\/?)([a-zA-Z]+)([^>]*?)(\/?)>|[^<]+/g)) {
    if (!tag) open.at(-1).children.push({ text: token });
    else if (close) open.pop();
    else {
      const node = { tag, attrs, children: alone ? null : [] };
      open.at(-1).children.push(node);
      if (!alone) open.push(node);
    }
  }
  return root;
}
const write = node => (node.text !== undefined ? node.text
  : !node.tag ? node.children.map(write).join('')
  : node.children ? `<${node.tag}${node.attrs}>${node.children.map(write).join('')}</${node.tag}>` : `<${node.tag}${node.attrs}/>`);
const attribute = (node, name) => node.attrs?.match(new RegExp(` ${name}="([^"]*)"`))?.[1];

/* ---------- where a shape is ---------- */
const TAKES = { M: 2, L: 2, T: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7, Z: 0 };
/** A path as outlines of points, close enough to tell what is inside what. */
export function flatten(d) {
  const tokens = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g) ?? [];
  const outlines = [];
  let line = [];
  let [x, y, sx, sy, cx, cy, last] = [0, 0, 0, 0, 0, 0, ''];
  let at = 0;
  let command = '';
  const curve = (points, steps = 7) => {
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      let p = points;
      while (p.length > 1) p = p.slice(1).map((q, j) => [p[j][0] + (q[0] - p[j][0]) * t, p[j][1] + (q[1] - p[j][1]) * t]);
      line.push(p[0]);
    }
  };
  while (at < tokens.length) {
    if (/[a-zA-Z]/.test(tokens[at])) command = tokens[at++];
    const kind = command.toUpperCase();
    const v = tokens.slice(at, at + TAKES[kind]).map(Number);
    at += TAKES[kind];
    const [ox, oy] = command === kind ? [0, 0] : [x, y];
    if (kind === 'M') {
      if (line.length) outlines.push(line);
      [x, y] = [ox + v[0], oy + v[1]];
      [sx, sy] = [x, y];
      line = [[x, y]];
      command = command === 'M' ? 'L' : 'l';
    } else if (kind === 'Z') {
      [x, y] = [sx, sy];
      line.push([x, y]);
    } else {
      const from = [x, y];
      const points = [];
      if (kind === 'H') points.push([ox + v[0], y]);
      else if (kind === 'V') points.push([x, oy + v[0]]);
      else if (kind === 'A') points.push([ox + v[5], oy + v[6]]);
      else for (let i = 0; i < v.length; i += 2) points.push([ox + v[i], oy + v[i + 1]]);
      if (kind === 'S') points.unshift(/[CS]/.test(last) ? [2 * x - cx, 2 * y - cy] : from);
      if (kind === 'T') points.unshift(/[QT]/.test(last) ? [2 * x - cx, 2 * y - cy] : from);
      if (points.length > 1) { [cx, cy] = points.at(-2); curve([from, ...points]); }
      else {
        // A straight side is watched along its length too.
        const [to] = points;
        const steps = Math.min(12, Math.max(1, Math.round(Math.hypot(to[0] - x, to[1] - y) / 12)));
        for (let i = 1; i <= steps; i++) line.push([x + ((to[0] - x) * i) / steps, y + ((to[1] - y) * i) / steps]);
      }
      [x, y] = points.at(-1);
    }
    last = kind;
  }
  if (line.length) outlines.push(line);
  return outlines;
}

const round = (cx, cy, rx, ry) => [Array.from({ length: 29 }, (_, i) => [cx + Math.cos((i / 28) * Math.PI * 2) * rx, cy + Math.sin((i / 28) * Math.PI * 2) * ry])];
const number = (node, name) => Number(attribute(node, name) ?? 0);
function outlinesOf(node) {
  const made = node.tag === 'path' ? flatten(attribute(node, 'd') ?? '')
    : node.tag === 'circle' ? round(number(node, 'cx'), number(node, 'cy'), number(node, 'r'), number(node, 'r'))
    : node.tag === 'ellipse' ? round(number(node, 'cx'), number(node, 'cy'), number(node, 'rx'), number(node, 'ry'))
    : node.tag === 'rect' ? flatten(`M${number(node, 'x')} ${number(node, 'y')}h${number(node, 'width')}v${number(node, 'height')}h${-number(node, 'width')}Z`) : [];
  return moved(made, attribute(node, 'transform') ?? '');
}
/** Outlines after a `transform`. */
function moved(outlines, transform) {
  return [...transform.matchAll(/(\w+)\(([^)]*)\)/g)].reverse().reduce((lines, [, kind, values]) => {
    const [a, b = kind === 'scale' ? undefined : 0, c = 0] = values.split(/[\s,]+/).map(Number);
    const turn = (a * Math.PI) / 180;
    const move = kind === 'translate' ? ([x, y]) => [x + a, y + b] : kind === 'scale' ? ([x, y]) => [x * a, y * (b ?? a)]
      : ([x, y]) => [b + (x - b) * Math.cos(turn) - (y - c) * Math.sin(turn), c + (x - b) * Math.sin(turn) + (y - c) * Math.cos(turn)];
    return lines.map(line => line.map(move));
  }, outlines);
}

const boxOf = outlines => outlines.flat().reduce((b, [x, y]) => [Math.min(b[0], x), Math.min(b[1], y), Math.max(b[2], x), Math.max(b[3], y)], [Infinity, Infinity, -Infinity, -Infinity]);
const inside = (outlines, [x, y]) => {
  let turns = 0;
  for (const line of outlines) for (let i = 0; i < line.length; i++) {
    const [ax, ay] = line[i];
    const [bx, by] = line[(i + 1) % line.length];
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) turns += by > ay ? 1 : -1;
  }
  return turns !== 0;
};
const away = (outlines, [x, y]) => {
  let best = Infinity;
  for (const line of outlines) for (let i = 0; i < line.length; i++) {
    const [ax, ay] = line[i];
    const [bx, by] = line[(i + 1) % line.length];
    const long = (bx - ax) ** 2 + (by - ay) ** 2;
    const t = long ? Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / long)) : 0;
    best = Math.min(best, Math.hypot(ax + (bx - ax) * t - x, ay + (by - ay) * t - y));
  }
  return best;
};

/* ---------- putting the line on top ---------- */
const isInked = node => attribute(node, 'stroke') === INK && ![undefined, 'none'].includes(attribute(node, 'fill')) && attribute(node, 'opacity') === undefined;
const isPaint = node => {
  const fill = attribute(node, 'fill');
  const stroke = attribute(node, 'stroke');
  if (![node.tag].some(tag => ['path', 'rect', 'circle', 'ellipse'].includes(tag)) || stroke === INK || fill === INK) return false;
  return fill && fill !== 'none' ? !fill.startsWith('url') : Boolean(stroke) && !stroke.startsWith('url');
};

export function inkOnTop(picture, report) {
  const settle = node => {
    if (!node.children || node.tag === 'clipPath') return;
    node.children.forEach(settle);
    const owners = [];
    const kept = [];
    for (const child of node.children) {
      if (child.tag && isInked(child)) {
        const outlines = outlinesOf(child);
        owners.push({ child, outlines, box: boxOf(outlines), half: number(child, 'stroke-width') / 2, paint: [], cut: false });
        kept.push(owners.at(-1));
        continue;
      }
      kept.push(child);
      if (!child.tag || !isPaint(child)) continue;
      const outlines = outlinesOf(child);
      const points = outlines.flat();
      if (!points.length) continue;
      const box = boxOf(outlines);
      const own = attribute(child, 'stroke') ? number(child, 'stroke-width') / 2 : 0;
      for (let i = owners.length - 1; i >= 0; i--) {
        const owner = owners[i];
        if (box[2] < owner.box[0] || box[0] > owner.box[2] || box[3] < owner.box[1] || box[1] > owner.box[3]) continue;
        // A leaf that fell over a post is not the shade of the post.
        if (box[2] - box[0] > (owner.box[2] - owner.box[0]) * 1.1 + 4 || box[3] - box[1] > (owner.box[3] - owner.box[1]) * 1.1 + 4) continue;
        const spots = points.map(p => { const far = away(owner.outlines, p); return inside(owner.outlines, p) ? far : -far; });
        if (spots.filter(far => far > -owner.half - 0.8).length < points.length * 0.6) continue;
        if (Math.min(...spots) < owner.half + own - 0.2) {
          kept.pop();
          owner.paint.push(child);
          if (attribute(child, 'fill') !== 'none' && Math.min(...spots) < -owner.half - 0.4) { owner.cut = true; report?.(child, owner.child, Math.min(...spots)); }
        }
        break;
      }
    }
    node.children = kept.flatMap(item => {
      if (!item.child) return [item];
      const { child, paint, cut } = item;
      if (!paint.length) return [child];
      const line = { ...child, attrs: child.attrs.replace(/ fill="[^"]*"/, ' fill="none"') };
      const colour = { ...child, attrs: child.attrs.replace(/ stroke(-width|-linejoin|-linecap)?="[^"]*"/g, '') };
      if (!cut) return [colour, ...paint, line];
      const shape = { ...colour, attrs: colour.attrs.replace(/ fill="[^"]*"/, '') };
      const id = `k${hash(write(shape))}`;
      return [colour, { tag: 'clipPath', attrs: ` id="${id}"`, children: [shape] }, { tag: 'g', attrs: ` clip-path="url(#${id})"`, children: paint }, line];
    });
  };
  const root = parse(picture);
  settle(root);
  return write(root);
}

/** How far what is drawn reaches past the frame of its picture, on the worst side. */
export function past(picture) {
  const root = parse(picture);
  const frame = root.children.find(node => node.tag === 'svg');
  const [fx, fy, fw, fh] = attribute(frame, 'viewBox').split(' ').map(Number);
  let worst = [0, ''];
  const walk = (node, moves) => {
    if (!node.tag || ['defs', 'clipPath'].includes(node.tag)) return;
    if (attribute(node, 'clip-path')) return;
    if (node.children) { const move = attribute(node, 'transform'); node.children.forEach(child => walk(child, move ? [move, ...moves] : moves)); return; }
    if (attribute(node, 'fill')?.startsWith('url')) return;
    const half = attribute(node, 'stroke') ? number(node, 'stroke-width') / 2 : 0;
    const scale = moves.reduce((k, move) => k * Math.abs(Number(move.match(/scale\(([-\d.]+)/)?.[1] ?? 1)), 1);
    const [x0, y0, x1, y1] = boxOf(moves.reduce((lines, move) => moved(lines, move), outlinesOf(node)));
    const far = Math.max(fx - x0, fy - y0, x1 - fx - fw, y1 - fy - fh) + half * scale;
    if (far > worst[0]) worst = [far, write(node).slice(0, 80)];
  };
  frame.children.forEach(node => walk(node, []));
  return worst;
}
