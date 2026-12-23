/**
 * What the things of the site lie on and hang by: the papered wall, the cloths, the tatami, the washi tape, the pegs
 * and the round window. The tiles repeat without a seam (styles/kit.css says at which size).
 */
import { INK, circle, g, inked, line, n, path, range, rect, svg } from './kit.mjs';
import * as N from './nature.mjs';

/** Overlapping waves (seigaiha), pressed into the wall's paper. 80 × 80. */
export const wall = c => {
  const fan = (x, y) => [38, 25, 12].map(r => circle(x, y, r, c.plaster, ` stroke="${c.plasterLine}" stroke-width="2.4"`)).join('');
  return svg(80, 80, rect(0, 0, 80, 80, c.plaster) + `<g opacity=".62">${[-20, 0, 20, 40, 60, 80, 100].map((y, row) => (row % 2 ? [0, 80] : [-40, 40, 120]).map(x => fan(x, y + 20)).join('')).join('')}</g>`);
};

/** Hemp leaves (asanoha), dyed on indigo. 104 × 180. */
export const hemp = c => {
  const [w, h] = [104, 180];
  // One star of six rhombuses, every rhombus with its short bones.
  const star = (x, y) => range(6, i => `<g transform="rotate(${i * 60} ${x} ${y})"><path d="M${x} ${y}V${y - 60}M${x} ${y}L${n(x + 26)} ${y - 45}L${x} ${y - 60}M${n(x + 26)} ${y - 45}L${n(x + 17.3)} ${y - 30}L${x} ${y - 60}M${n(x + 17.3)} ${y - 30}L${x} ${y}M${n(x + 17.3)} ${y - 30}L${n(x + 52)} ${y - 30}"/></g>`);
  return svg(w, h, rect(0, 0, w, h, c.indigo) + `<g fill="none" stroke="${c.indigoLine}" stroke-width="2.4" stroke-linecap="round">${[[0, 0], [w, 0], [w / 2, h / 2], [0, h], [w, h]].map(([x, y]) => star(x, y)).join('')}</g>`);
};

/** Two rows of tatami, the joints out of step, with their hem of green cloth. 1200 × 560. */
export const tatami = c => {
  const mat = (x, y, w, h, tone) => rect(x, y, w, h, tone) + rect(x, y, w, h, 'url(#t)')
    + rect(x, y, w, 17, c.hem) + rect(x, y + h - 17, w, 17, c.hem)
    + range(Math.round(w / 40), i => [y + 8.5, y + h - 8.5].map(yy => `<path d="M${n(x + 20 + i * 40)} ${n(yy - 4.5)}l5 4.5l-5 4.5l-5 -4.5Z" fill="${c.hemMark}"/>`).join(''))
    + `<path d="M${x} ${y}V${y + h}" stroke="${c.hem}" stroke-width="3"/>`;
  return svg(1200, 560,
    mat(0, 0, 720, 280, c.rush) + mat(720, 0, 480, 280, c.rushShade) + mat(-240, 280, 720, 280, c.rushShade) + mat(480, 280, 720, 280, c.rush)
    + line('M0 0H1200M0 280H1200', 3, c.hemDeep),
    `<pattern id="t" width="16" height="9" patternUnits="userSpaceOnUse"><path d="M0 2.5H16M0 7H16" stroke="${c.rushLine}" stroke-width="1.6"/><path d="M4 0V4.5M12 4.5V9" stroke="${c.rushLine}" stroke-width="1.2" opacity=".6"/></pattern>`);
};

/** Cherry blossoms printed on a light cloth. 260 × 260. */
export const cherry = c => {
  const flower = (x, y, s, turn) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${s})">${range(5, i => `<path transform="rotate(${i * 72})" d="M0 -3C-13 -13 -12 -29 -4 -33L0 -28L4 -33C12 -29 13 -13 0 -3Z" fill="${c.blush}"/>`)}${circle(0, 0, 4.4, c.blushDeep)}</g>`;
  const petal = (x, y, turn) => `<path transform="translate(${x} ${y}) rotate(${turn})" d="M0 9C-9 2 -8 -8 -2.5 -11L0 -8L2.5 -11C8 -8 9 2 0 9Z" fill="${c.blush}"/>`;
  return svg(260, 260, rect(0, 0, 260, 260, c.blushCloth) + flower(62, 58, 1.1, 10) + flower(196, 150, 1.35, 40) + flower(74, 206, 0.8, 24) + petal(140, 40, 30) + petal(222, 60, 100) + petal(128, 128, 200) + petal(28, 134, 70) + petal(150, 232, 320) + petal(232, 232, 160));
};

/** A strip of washi tape, a little see-through, torn at both ends. 132 × 38. */
const strip = 'M7 2H125L130 8L125 14L131 20L125 26L130 32L125 36H7L2 31L7 25L1 19L7 13L2 7Z';
const tape = (tone, print) => svg(132, 38, `<clipPath id="c"><path d="${strip}"/></clipPath><g opacity=".93"><path d="${strip}" fill="${tone}"/><g clip-path="url(#c)">${print}${rect(0, 0, 132, 7, '#fff', 0, ' opacity=".2"')}</g></g>`);
export const tapes = {
  red: c => tape(c.red, range(12, i => path(`M${i * 14 - 12} 38L${i * 14 + 12} 0H${i * 14 + 18.5}L${i * 14 - 5.5} 38Z`, c.cream))),
  blue: c => tape(c.wave, range(20, i => circle(8 + Math.floor(i / 2) * 14 + (i % 2) * 7, i % 2 ? 27 : 12, 3.6, c.cream))),
  gold: c => tape(c.gold, range(12, i => path(`M${i * 12} 0L${i * 12 + 6} 12L${i * 12 + 12} 0ZM${i * 12} 38L${i * 12 + 6} 26L${i * 12 + 12} 38Z`, c.goldShade))),
};

/** A wooden peg, for what hangs from a string. 34 × 72. */
export const peg = c => svg(34, 72,
  inked('M7 3H15.5V69H11C8 69 6 66 6 62V44C8 42 8 38 6 36V8C6 5 6 3 7 3Z', c.woodLight, 3.4) + inked('M27 3H18.5V69H23C26 69 28 66 28 62V44C26 42 26 38 28 36V8C28 5 28 3 27 3Z', c.wood, 3.4)
  + rect(3, 25, 28, 8, c.stoneLight, 3, ` stroke="${INK}" stroke-width="3"`));

/** The metal ring a study card hangs from, open below, where it goes through the hole. 40 × 48. */
export const ring = c => { const d = 'M13 41C1 33 1 6 20 5C38 6 38 33 27 41'; return svg(40, 48, line(d, 9.6) + line(d, 4.4, c.stoneLight)); };

/** The round window with the mountain in it. 330 × 330. */
export const roundWindow = c => svg(330, 330, g(165, 165, 1,
  `<clipPath id="w"><circle r="146"/></clipPath><g clip-path="url(#w)">${rect(-150, -150, 300, 300, c.windowSky)}${circle(72, -48, 40, c.sun)}${g(-176, -74, 0.46, N.fuji(c))}${N.mist(-150, 22, 120, c.mist, 0.8)}${N.mist(40, 40, 150, c.mist, 0.7)}${path('M-150 96C-90 70 -20 92 40 84C90 78 130 92 160 84V160H-150Z', c.grass)}${path('M-150 122C-80 104 10 124 80 112C120 106 140 116 160 112V160H-150Z', c.grassShade)}${g(150, -168, 0.62, `<g transform="scale(-1 1)">${N.sakuraBranch(c)}</g>`)}</g>`
  + `<circle r="149" fill="none" stroke="${INK}" stroke-width="25"/><circle r="149" fill="none" stroke="${c.wood}" stroke-width="16"/><path d="M-128 -76A149 149 0 0 1 60 -136" fill="none" stroke="${c.woodLight}" stroke-width="6" stroke-linecap="round"/>`));
