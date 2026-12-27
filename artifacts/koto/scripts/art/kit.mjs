/**
 * What every drawing of the site's scenery is made of (build.mjs writes them to public/art/).
 *
 * The style is Pingo's own: full, rounded shapes in flat colour, one darker tone for the shade and one lighter for
 * the light, and an even line in his ink around whatever stands near the reader. Far planes have no line.
 * The light comes from the upper left.
 */
export const INK = '#141829';

/** Numbers with one decimal: enough for a picture and half the bytes. */
export const n = value => String(Math.round(value * 10) / 10);

/** The same "random" numbers on every run, so that a rebuild changes nothing. */
export function dice(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A short name for a drawing, always the same for the same drawing. */
export const hash = text => { let h = 5381; for (let i = 0; i < text.length; i++) h = ((h * 33) ^ text.charCodeAt(i)) >>> 0; return h.toString(36); };

export const range = (count, make) => Array.from({ length: count }, (_, i) => make(i)).join('');

export const g = (x, y, scale, body, extra = '') =>
  `<g transform="translate(${n(x)} ${n(y)})${scale === 1 ? '' : ` scale(${Array.isArray(scale) ? scale.map(s => Math.round(s * 1000) / 1000).join(' ') : Math.round(scale * 1000) / 1000})`}"${extra}>${body}</g>`;

export const path = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;

/** A line in Pingo's ink. */
export const line = (d, width = 4, color = INK) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${n(width)}" stroke-linecap="round" stroke-linejoin="round"/>`;

/** A filled shape with the ink around it. */
export const inked = (d, fill, width = 4) =>
  `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${n(width)}" stroke-linejoin="round" stroke-linecap="round"/>`;

/** Several rounds that make one crown: the ink goes around all of them together, and what shades it stays within. */
export function crown(rounds, tone, ink, within) {
  const all = rounds.join('');
  if (!ink) return path(all, tone) + within;
  const id = `c${hash(all)}`;
  return line(all, ink * 2) + `<clipPath id="${id}"><path d="${all}"/></clipPath><g clip-path="url(#${id})">${path(all, tone)}${within}</g>`;
}

export const circle = (x, y, r, fill, extra = '') => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}"${extra}/>`;

export const rect = (x, y, w, h, fill, r = 0, extra = '') =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${r ? ` rx="${n(r)}"` : ''} fill="${fill}"${extra}/>`;

/** A vertical gradient. */
export const fade = (id, stops) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([at, color, opacity]) => `<stop offset="${at}" stop-color="${color}"${opacity === undefined ? '' : ` stop-opacity="${opacity}"`}/>`).join('')}</linearGradient>`;

export const svg = (width, height, body, defs = '', extra = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}"${extra}>${defs ? `<defs>${defs}</defs>` : ''}${body}</svg>\n`;

/** A smooth line through points (Catmull-Rom), for hills, banks and roads. */
export function smooth(points, closed = '') {
  let d = `M${n(points[0][0])} ${n(points[0][1])}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    d += `C${n(p1[0] + (p2[0] - p0[0]) / 6)} ${n(p1[1] + (p2[1] - p0[1]) / 6)} ${n(p2[0] - (p3[0] - p1[0]) / 6)} ${n(p2[1] - (p3[1] - p1[1]) / 6)} ${n(p2[0])} ${n(p2[1])}`;
  }
  return d + closed;
}

/** A bumpy outline around an ellipse: a tree's crown, a bush, a puff of smoke. */
export function puff(x, y, rx, ry, bumps, depth = 0.16, turn = 0) {
  const points = Array.from({ length: bumps }, (_, i) => {
    const a = turn + (i / bumps) * Math.PI * 2;
    return [x + Math.cos(a) * rx, y + Math.sin(a) * ry];
  });
  let d = `M${n(points[0][0])} ${n(points[0][1])}`;
  points.forEach((from, i) => {
    const to = points[(i + 1) % bumps];
    const a = turn + ((i + 0.5) / bumps) * Math.PI * 2;
    const reach = 1 + depth * 2.1;
    d += `Q${n(x + Math.cos(a) * rx * reach)} ${n(y + Math.sin(a) * ry * reach)} ${n(to[0])} ${n(to[1])}`;
    void from;
  });
  return `${d}Z`;
}
