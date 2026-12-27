/** What the levels' scenes have besides the trees and houses of nature.mjs and built.mjs. Each stands on (0, 0). */
import { INK, circle, crown, g, inked, line, n, path, puff, range, rect } from './kit.mjs';
import * as B from './built.mjs';
import * as N from './nature.mjs';

const FONT = `font-family="'Klee One','Hiragino Maru Gothic ProN','Yu Gothic',sans-serif"`;

/** A flooded rice field with its rows of seedlings, w × h, from its upper left corner. */
/** The plants of a flooded field, in rows. On a level's page they are a picture of their own, for the wind to move. */
export const rice = (c, w, h) => {
  const cols = Math.floor(w / 26);
  const rows = Math.max(2, Math.floor(h / 24));
  return line(range(rows, r => range(cols, i => { const x = w * 0.12 + ((i + (r % 2) * 0.4) * w * 0.8) / cols; const y = h * 0.34 + (r * h * 0.56) / rows; return `M${n(x)} ${n(y + 8)}V${n(y)}M${n(x)} ${n(y + 8)}l-5 -6M${n(x)} ${n(y + 8)}l5 -6`; })), 3, c.leafShade);
};
export const paddy = (c, w, h, planted = true) => {
  const d = `M${n(w * 0.06)} ${n(h * 0.16)}Q${n(w * 0.5)} ${n(-h * 0.08)} ${n(w * 0.95)} ${n(h * 0.1)}Q${n(w * 1.02)} ${n(h * 0.5)} ${n(w * 0.93)} ${n(h * 0.9)}Q${n(w * 0.46)} ${n(h * 1.08)} ${n(w * 0.05)} ${n(h * 0.92)}Q${n(-w * 0.02)} ${n(h * 0.5)} ${n(w * 0.06)} ${n(h * 0.16)}Z`;
  return path(d, c.grassDeep, ` transform="translate(0 7)"`) + `<path d="${d}" fill="${c.paddy}" stroke="${c.grassDeep}" stroke-width="6" stroke-linejoin="round"/>`
    + path(`M${n(w * 0.12)} ${n(h * 0.28)}Q${n(w * 0.4)} ${n(h * 0.12)} ${n(w * 0.66)} ${n(h * 0.2)}Q${n(w * 0.4)} ${n(h * 0.26)} ${n(w * 0.12)} ${n(h * 0.28)}Z`, c.mist, ' opacity=".7"') + (planted ? rice(c, w, h) : '');
};
export const scarecrow = c => line('M0 0V-92M-34 -62H34', 9) + line('M0 0V-92M-34 -62H34', 4, c.wood)
  + inked('M-30 -70H30L24 -54H16L19 -20H-19L-16 -54H-24Z', c.wave) + path('M8 -68H28L23 -56H14L17 -22H6Z', c.waveDeep) + line('M-14 -30L-10 -22M-2 -30V-22M10 -30L8 -22', 3, c.cream)
  + inked(puff(0, -86, 17, 16, 12, 0.02), c.cream, 3.5) + circle(-6, -86, 2.4, INK) + circle(6, -86, 2.4, INK) + line('M-5 -79Q0 -75 5 -79', 2.5)
  + g(0, -5, 1, inked('M-30 -92C-14 -100 -8 -116 0 -120C8 -116 14 -100 30 -92C14 -86 -14 -86 -30 -92Z', c.thatch, 3.5) + path('M4 -116C10 -108 16 -98 27 -92C18 -90 10 -89 6 -89Z', c.thatchShade));
export const haystack = c => inked('M-34 0C-36 -30 -20 -62 0 -66C20 -62 36 -30 34 0Z', c.gold) + path('M10 -62C26 -50 34 -26 32 -2H14C20 -24 18 -46 10 -62Z', c.goldShade) + line('M-22 -10L-14 -40M-8 -6L-6 -44M-26 -34H26', 3, c.goldShade) + inked('M-10 -62L0 -80L10 -62Z', c.gold);
export const sunflower = c => line('M0 0C2 -20 -2 -34 0 -56', 5, c.leafShade) + path('M0 -18C-14 -30 -22 -26 -26 -18C-16 -10 -6 -12 0 -18ZM0 -28C12 -40 22 -36 24 -28C16 -20 6 -22 0 -28Z', c.leaf)
  + inked(puff(0, -64, 18, 18, 10, 0.24), c.gold, 3) + circle(0, -64, 9, c.barkShade);
export const flowers = (c, tone) => line('M-12 0V-14M0 0V-22M12 0V-12', 3, c.leafShade) + g(-12, -18, 0.62, N.blossom(c, tone)) + g(0, -26, 0.74, N.blossom(c, tone)) + g(12, -16, 0.6, N.blossom(c, tone));
/** A stone fox with its red bib, as at the shrines of the thousand gates. */
export const fox = c => inked('M-28 0V-14H28V0Z', c.stone, 3.5) + rect(14, -12, 12, 10, c.stoneShade)
  + inked('M-16 -14C-20 -40 -14 -56 0 -58C14 -56 20 -40 16 -14Z', c.cream, 3.5) + path('M8 -54C16 -48 18 -34 15 -16H7C11 -30 11 -44 8 -54Z', c.creamShade)
  + inked('M16 -16C34 -18 38 -44 30 -58C24 -50 22 -36 14 -30Z', c.cream, 3.5)
  + inked('M-18 -68L-20 -92L-8 -80H8L20 -92L18 -68C16 -56 6 -50 0 -50C-6 -50 -16 -56 -18 -68Z', c.cream, 3.5) + path('M-17 -86L-16 -76L-11 -79ZM17 -86L16 -76L11 -79Z', c.red) + line('M-11 -69Q-7 -73 -4 -68M11 -69Q7 -73 4 -68', 2.6) + circle(0, -58, 2.6, INK)
  + inked('M-15 -50H15L10 -34Q0 -28 -10 -34Z', c.red, 3) + circle(0, -34, 3.6, c.gold, ` stroke="${INK}" stroke-width="2"`);
export const fern = c => [[-64, 1], [-30, 1.2], [4, 1.3], [38, 1.2], [70, 1]].map(([turn, s], i) => `<path transform="rotate(${turn}) scale(${s})" d="M0 0C-7 -10 -7 -26 0 -38C7 -26 7 -10 0 0Z" fill="${i % 2 ? c.leafShade : c.leaf}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`).join('');
export const mushroom = c => inked('M-5 0V-14H5V0Z', c.cream, 3) + inked('M-14 -12C-14 -28 14 -28 14 -12Z', c.red, 3) + circle(-5, -18, 2.4, c.cream) + circle(5, -16, 2.4, c.cream);
export const shoot = c => inked('M-13 0C-11 -20 -5 -36 0 -46C5 -36 11 -20 13 0Z', c.woodLight, 3) + path('M3 -38C8 -28 10 -14 10 -2H3Z', c.wood) + line('M-10 -14Q0 -7 10 -14M-7 -27Q0 -21 7 -27', 2.5, c.woodShade);
/** The bamboo that fills, tips and knocks on its stone; the tube itself moves on the page (`tip`). */
export const fountain = c => inked('M-44 0C-46 -18 -30 -26 -4 -26C24 -26 40 -16 38 0Z', c.stone) + `<ellipse cx="-4" cy="-24" rx="26" ry="7" fill="${c.lakeLight}" stroke="${INK}" stroke-width="3"/>` + line('M26 -4V-60M44 -4V-60', 8) + line('M26 -4V-60M44 -4V-60', 4, c.bamboo[0]) + line('M20 -44H50', 5, c.bamboo[1]) + inked('M60 0V-84H72V0Z', c.bamboo[0], 3.5) + inked('M38 -84H74V-74H38Z', c.bamboo[2], 3.5);
/** Bamboo stalks from the ground up: a grove of its own. They end a joint or two above `tall`, or about there with `exact`. */
export const grove = (c, tall, seed, exact = false) => [[-34, 0.94, 19], [-6, 1, 24], [26, 0.86, 21], [50, 0.7, 16]].map(([x, k, w], i) => N.bamboo(x, -tall * k + (exact ? w * 7.8 : 0), -(i % 2) * 7, w, c, c.bamboo, 3.4, seed + i, true)).join('')
  + g(-38, 3, 0.62, N.tuft(c.grassShade)) + g(6, 5, 0.72, N.tuft(c.grassShade)) + g(48, 2, 0.6, N.tuft(c.grassShade))
  + g(-30, -tall * 0.86, 1.3, N.bambooLeaves(c.bamboo[2], c.bamboo[0])) + g(24, -tall * 0.94, -1.4, N.bambooLeaves(c.bamboo[2], c.bamboo[0])) + g(48, -tall * 0.58, 1.1, N.bambooLeaves(c.bamboo[0], c.bamboo[1])) + g(-4, -tall * 1.02, 1.2, N.bambooLeaves(c.bamboo[2], c.bamboo[0]));
/** A rock in the water with a leaning pine on it. */
export const isle = (c, tree = true) => `<ellipse cx="0" cy="2" rx="78" ry="15" fill="${c.lakeLight}"/>` + inked('M-62 0C-64 -20 -44 -30 -22 -28C-6 -40 26 -36 34 -24C54 -24 66 -12 62 0C30 10 -30 10 -62 0Z', c.stone) + path('M20 -30C42 -26 62 -14 60 -2C40 4 20 5 6 5C30 -4 34 -18 20 -30Z', c.stoneShade) + path('M-48 -20C-34 -30 -10 -32 6 -30C-4 -22 -30 -20 -44 -12Z', c.grass)
  + (tree ? g(-6, -26, 0.32, N.pine(c, 9)) : g(-8, -28, 0.8, fern(c))) + line('M-84 8Q-60 16 -40 12M44 13Q66 14 82 6', 3.5, c.foam);
/** A gate standing in the sea, with the tide round its feet. */
export const seaGate = c => `<ellipse cy="2" rx="104" ry="17" fill="${c.lakeLight}"/>` + g(0, 0, 0.72, B.torii(c, 7)) + line('M-82 4Q-62 12 -42 4M40 4Q62 12 84 4', 5, c.foam) + line('M-20 14Q0 21 22 13', 3.5, c.foam);
/** Two low rocks with gulls resting on them. */
export const gullRocks = c => `<ellipse cy="2" rx="86" ry="14" fill="${c.lakeLight}"/>` + inked('M-64 0C-66 -18 -50 -26 -34 -25C-16 -28 -6 -14 -8 0C-24 8 -48 8 -64 0Z', c.stone) + path('M-30 -23C-16 -22 -10 -12 -12 -1C-20 4 -30 5 -38 5C-24 -2 -22 -14 -30 -23Z', c.stoneShade)
  + inked('M4 2C2 -10 14 -16 28 -15C44 -17 58 -8 56 2C40 9 18 9 4 2Z', c.stoneLight) + [[-36, -26, 1], [30, -16, -1]].map(([x, y, turn]) => `<g transform="translate(${x} ${y}) scale(${turn} 1)">${line('M-3 0V-7M4 0V-7', 2.6, c.amber)}${inked('M-18 -10C-14 -22 -2 -26 8 -22C8 -32 22 -34 23 -24C22 -12 12 -5 -2 -5C-8 -5 -14 -7 -18 -10Z', '#FFFFFF', 3)}${path('M-18 -10C-12 -17 -2 -18 6 -14C0 -7 -10 -7 -18 -10Z', c.stone)}${path('M22 -27L31 -24L22 -21Z', c.amber)}${circle(17, -26, 1.8, INK)}</g>`).join('')
  + line('M-88 8Q-66 15 -46 11M44 12Q66 14 86 6', 3.5, c.foam);
export const reeds = c => line('M-14 2C-16 -20 -20 -34 -24 -46M-4 2C-4 -24 -6 -44 -4 -62M8 2C10 -20 14 -36 20 -50', 4, c.leafShade) + [[-24, -46, -14], [-4, -62, 0], [20, -50, 16]].map(([x, y, turn]) => `<rect transform="translate(${x} ${y}) rotate(${turn})" x="-4.5" y="-20" width="9" height="24" rx="4.5" fill="${c.bark}" stroke="${INK}" stroke-width="2.6"/>`).join('') + line('M-26 6Q-10 10 6 6', 3.5, c.lakeLight);
/** A length of the castle's white wall under its tiles. */
export const wall = (c, w) => inked(`M0 0V-34H${w}V0Z`, c.wall, 3.5) + rect(2, -8, w - 4, 6, c.stoneShade) + range(Math.floor(w / 46), i => (i % 2 ? circle(24 + i * 46, -20, 5, c.tileShade) : path(`M${17 + i * 46} -14l7 -13l7 13Z`, c.tileShade)))
  + inked(`M-7 -33L3 -47H${w - 3}L${w + 7} -33Z`, c.tile, 3.5) + line(range(Math.floor(w / 16), i => `M${8 + i * 16} -45V-35`), 2.4, c.tileShade) + line(`M4 -46H${w - 4}`, 3.6, c.tileLight);
export const persimmon = c => inked('M-7 0C-5 -20 -6 -36 -8 -54H7C5 -36 7 -18 10 0Z', c.trunk)
  + crown([[0, -84, 40, 28], [-28, -68, 24, 19], [30, -70, 24, 19]].map(([x, y, w, h], i) => puff(x, y, w, h, 9, 0.15, i)), c.leaf, 3.8, path(puff(20, -58, 40, 16, 8, 0.12, 1), c.leafShade) + path(puff(-14, -100, 20, 9, 7, 0.14, 1), c.leafLight))
  + [[-30, -66], [-8, -80], [16, -94], [32, -68], [8, -62], [-14, -98]].map(([x, y]) => circle(x, y, 7, c.amber, ` stroke="${INK}" stroke-width="2.6"`) + path(`M${x - 4} ${y - 6}h8l-4 4Z`, c.leafShade)).join('');
export const drum = c => inked('M-30 0L-22 -16H22L30 0Z', c.wood) + inked('M-30 -20C-40 -34 -40 -52 -30 -66H30C40 -52 40 -34 30 -20Z', c.red) + path('M18 -64H28C37 -52 37 -34 28 -22H18C26 -36 26 -50 18 -64Z', c.redShade) + `<circle cy="-43" r="19" fill="${c.cream}" stroke="${INK}" stroke-width="3.5"/>` + path('M0 -43m-9 0a9 9 0 0 1 9 -9a5 5 0 0 1 0 9a5 5 0 0 0 0 9a9 9 0 0 1 -9 -9Z', c.wave);
export const signal = () => line('M0 0V-70', 8) + line('M0 0V-70', 4, '#8F86D9') + inked('M-13 -70V-112Q-13 -118 -7 -118H7Q13 -118 13 -112V-70Z', '#231A56', 3.4) + circle(0, -104, 7, '#FF5F5F') + circle(0, -84, 7, '#3CF0A0');
export const cat = (tone = '#FFB45E') => inked('M-16 0C-20 -22 -12 -34 0 -34C12 -34 20 -22 16 0Z', tone, 3) + inked('M14 -4C30 -4 32 -24 26 -32C24 -22 22 -16 14 -14Z', tone, 3) + inked('M-15 -40L-16 -58L-6 -50H6L16 -58L15 -40C14 -30 -14 -30 -15 -40Z', tone, 3) + line('M-8 -42Q-6 -45 -4 -42M4 -42Q6 -45 8 -42', 2.4) + circle(0, -37, 1.8, INK);
/** A mountain hut half buried in snow. */
export const hut = c => inked('M-64 0V-44H64V0Z', c.wood) + path('M40 -42H62V-2H40Z', c.woodShade) + line('M-62 -30H36M-62 -16H36', 2.6, c.woodShade) + inked('M-16 0V-32H12V0Z', c.window, 3.4) + inked('M24 -32H44V-14H24Z', c.window, 3) + inked('M34 -92V-66H50V-84H56V-94H30V-84Z', c.stone, 3.4)
  + inked('M-84 -36C-60 -60 -40 -84 -26 -98C-10 -104 12 -104 28 -98C44 -84 62 -60 84 -36C60 -28 40 -42 20 -34C0 -26 -20 -42 -42 -32C-58 -26 -72 -30 -84 -36Z', c.snow) + path('M28 -98C44 -84 62 -60 82 -37C66 -32 52 -38 40 -38C48 -58 42 -82 28 -98Z', c.snowShade);
export const cairn = c => inked('M-26 0C-28 -12 -12 -18 2 -17C18 -18 28 -10 26 0Z', c.stone, 3.4) + inked('M-18 -16C-18 -28 -6 -32 4 -31C14 -31 20 -24 17 -16Z', c.stoneLight, 3.4) + inked('M-11 -30C-11 -40 -2 -43 3 -42C10 -42 13 -36 11 -30Z', c.stone, 3.4) + path('M-22 -8C-14 -14 0 -15 10 -14L4 -10C-6 -10 -16 -8 -22 -4Z', c.snow) + path('M-13 -26C-8 -31 2 -31 8 -29L2 -25Z', c.snow);
/** A rope of little flags from (0, 0) to (w, 0). */
export const flags = (c, w, tones) => line(`M0 0V-70M${w} 0V-70`, 7) + line(`M0 0V-70M${w} 0V-70`, 3, c.wood) + line(`M0 -66Q${w / 2} -30 ${w} -66`, 3) + range(Math.floor(w / 24), i => { const t = (i + 0.6) / Math.floor(w / 24); const y = -66 + 72 * t * (1 - t); return `<path d="M${n(t * w - 9)} ${n(y)}h18l-9 20Z" fill="${tones[i % tones.length]}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`; });
export const pond = (c, w) => `<ellipse cx="0" cy="4" rx="${w / 2 + 5}" ry="${w * 0.17 + 5}" fill="${c.snowShade}"/><ellipse cx="0" cy="0" rx="${w / 2}" ry="${w * 0.17}" fill="${c.lakeLight}" stroke="${INK}" stroke-width="3.4"/>` + line(`M${-w * 0.28} -4L${-w * 0.08} -10M${-w * 0.04} 6L${w * 0.2} -4`, 4, c.snow);
export const drift = (c, w, ink = 0) => (ink ? inked : path)(`M${-w / 2} 0C${-w * 0.34} ${-w * 0.22} ${w * 0.1} ${-w * 0.26} ${w / 2} 0C${w * 0.2} 6 ${-w * 0.2} 6 ${-w / 2} 0Z`, c.snow, ink || '') + path(`M${w * 0.06} ${-w * 0.17}C${w * 0.26} ${-w * 0.14} ${w * 0.38} ${-w * 0.08} ${w / 2} 0C${w * 0.3} 4 ${w * 0.1} 4 0 4C${w * 0.18} 0 ${w * 0.18} ${-w * 0.1} ${w * 0.06} ${-w * 0.17}Z`, c.snowShade);
export { B, N, FONT };
