/**
 * The mountain of the last level: what stands on its snow. Every piece has its foot at y 0, is centred on x 0 and
 * takes the palette of the hour.
 */
import { INK, circle, g, inked, line, path, range } from './kit.mjs';

/** A cap of snow, `w` wide, sitting on whatever is under it. */
export const cap = (c, w, h = 12) => inked(`M${-w / 2} 2C${-w / 2 - 3} ${-h * 0.8} ${-w * 0.22} ${-h * 1.2} 0 ${-h}C${w * 0.24} ${-h * 1.24} ${w / 2 + 3} ${-h * 0.7} ${w / 2} 2C${w * 0.34} 7 ${w * 0.2} -1 ${w * 0.06} 4C${-w * 0.1} 8 ${-w * 0.26} -1 ${-w / 2} 2Z`, c.snow, 3) + path(`M${w * 0.12} ${-h * 0.96}C${w * 0.3} ${-h} ${w / 2} ${-h * 0.6} ${w / 2 - 1.6} 1C${w * 0.36} 4 ${w * 0.26} 0 ${w * 0.14} 1Z`, c.snowShade);

/** A macaque in the hot water, with a folded towel or snow on its head. */
const monkey = (c, towel) => inked('M-19 0C-22 -20 -16 -38 0 -38C16 -38 22 -20 19 0Z', '#A9805F', 3) + path('M6 -36C16 -32 20 -16 17 -1H8C12 -12 12 -26 6 -36Z', '#8B6446') + inked('M-11 -8C-14 -18 -12 -28 0 -27C12 -28 14 -18 11 -8C8 -3 -8 -3 -11 -8Z', '#F0A58E', 2.6)
  + line('M-7 -18Q-4.6 -15.4 -2.4 -18M2.4 -18Q4.6 -15.4 7 -18', 2.2) + line('M-3 -10Q0 -8 3 -10', 2) + (towel ? inked('M-10 -37H10V-44Q10 -46 8 -46H-8Q-10 -46 -10 -44Z', '#FFFFFF', 2.4) + line('M-9 -41H9', 2, c.red) : g(0, -36, 1, cap(c, 20, 6)));

/** A hot spring among rocks: steam comes from here (trip.mjs says where). */
export const onsen = c => `<ellipse cx="4" cy="-4" rx="96" ry="25" fill="${c.snowShade}"/>` + inked('M-88 -14C-90 -36 -52 -44 0 -44C52 -44 90 -36 88 -14C88 4 52 12 0 12C-52 12 -90 4 -88 -14Z', c.stoneShade, 3.6)
  + `<ellipse cx="0" cy="-20" rx="74" ry="18" fill="#7FD6DE" stroke="${INK}" stroke-width="3"/><ellipse cx="-14" cy="-24" rx="44" ry="8" fill="#B5EFEF"/>`
  + g(-30, -20, 0.78, monkey(c, true)) + g(18, -26, 0.66, monkey(c, false)) + g(44, -14, 0.72, monkey(c, true))
  + line('M-48 -17q9 5 18 0t18 0M2 -22q8 4 16 0t16 0M28 -11q8 5 16 0t16 0', 2.6, '#E9FFFF')
  + [[-78, 0, 34, 22], [-44, 9, 40, 20], [2, 13, 46, 20], [48, 9, 38, 20], [80, -1, 30, 22], [-84, -20, 26, 18], [86, -22, 24, 18]].map(([x, y, w, h]) => inked(`M${x - w / 2} ${y}C${x - w / 2} ${y - h} ${x + w / 2} ${y - h} ${x + w / 2} ${y}Z`, c.stone, 3) + path(`M${x + w * 0.12} ${y - h * 0.72}C${x + w * 0.4} ${y - h * 0.6} ${x + w * 0.44} ${y - h * 0.2} ${x + w * 0.44} ${y - 2}H${x + w * 0.2}Z`, c.stoneShade) + g(x - w * 0.06, y - h * 0.6, 1, cap(c, w * 0.7, 7))).join('');

/** The low stone lantern of snowy gardens, lit. */
export const yukimi = c => line('M-16 0L-11 -20M16 0L11 -20M0 0V-18', 9) + line('M-16 0L-11 -20M16 0L11 -20M0 0V-18', 4, c.stone) + inked('M-20 -18H20V-26H-20Z', c.stone, 3) + inked('M-14 -26H14V-46H-14Z', '#FFD66B', 3) + line('M-5 -26V-46M5 -26V-46', 2.4) + inked('M-32 -44C-22 -48 -12 -56 0 -62C12 -56 22 -48 32 -44Z', c.stoneShade, 3) + g(0, -52, 1, cap(c, 46, 13)) + circle(0, -68, 4.6, c.stone, ` stroke="${INK}" stroke-width="2.6"`);

/** Three little stone guardians with their red bibs, side by side. */
export const jizo = c => range(3, i => g((i - 1) * 25, i === 1 ? 0 : 2, i === 1 ? 1 : 0.86, inked('M-12 0C-14 -18 -12 -30 0 -31C12 -30 14 -18 12 0Z', c.stone, 3) + path('M4 -29C11 -26 12 -14 10 -2H4Z', c.stoneShade) + inked('M-12 -21C-8 -26 8 -26 12 -21C11 -11 5 -8 0 -8C-5 -8 -11 -11 -12 -21Z', c.red, 2.6)
  + circle(0, -35, 11.5, c.stoneLight, ` stroke="${INK}" stroke-width="3"`) + line('M-6 -35Q-4 -33 -2 -35M2 -35Q4 -33 6 -35', 2) + line('M-2 -30Q0 -29 2 -30', 1.8) + g(0, -43, 1, cap(c, 19, 7))));

/** A red-crowned crane, standing. */
export const crane = c => line('M-4 0V-34M6 0V-34M-4 0H-10M6 0H0', 3) + inked('M-34 -36C-26 -58 2 -62 18 -50C26 -44 20 -30 4 -29C-12 -28 -24 -30 -34 -36Z', '#FFFFFF', 3) + path('M-34 -36C-28 -46 -18 -50 -8 -48C-14 -42 -20 -34 -26 -33Z', INK) + path('M2 -31C14 -32 22 -40 19 -48C10 -40 2 -38 -8 -36Z', c.snowShade)
  + line('M15 -50C26 -58 14 -74 24 -84', 9) + line('M15 -50C26 -58 14 -74 24 -84', 4, '#FFFFFF') + line('M19 -58C22 -64 18 -72 22 -80', 3) + circle(27, -87, 7, '#FFFFFF', ` stroke="${INK}" stroke-width="2.8"`) + path('M20.6 -89C22 -94.6 32 -94.6 33.2 -89Z', c.red) + inked('M33 -88L48 -84L33 -83Z', c.gold, 2.2) + circle(28.6, -86.4, 1.5);

/** A crane on the wing, far away: its neck ahead, its legs behind. */
export const flying = s => `<g transform="scale(${s})">${line('M-14 4L-52 14M-14 7L-50 19', 2.6)}${line('M20 0C36 -2 44 -10 58 -10', 8)}${line('M20 0C36 -2 44 -10 58 -10', 3, '#FFFFFF')}${circle(60, -11, 5, '#FFFFFF', ` stroke="${INK}" stroke-width="2.6"`)}${line('M65 -11L76 -8', 3)}${inked('M-20 4C-10 -8 14 -10 24 0C16 12 -8 14 -20 4Z', '#FFFFFF', 3)}${inked('M-8 -2C-22 -20 -26 -38 -20 -56C-6 -46 10 -26 16 -4Z', '#FFFFFF', 3)}${path('M-20 -54C-25 -38 -21 -21 -9 -4L-3 -3C-14 -22 -18 -36 -13 -50Z', INK)}</g>`;

/** A sled left by somebody. */
export const sled = c => line('M-40 -4H26C40 -4 42 -18 34 -20M-26 -4V-14M14 -4V-14', 7) + line('M-40 -4H26C40 -4 42 -18 34 -20', 3, '#C9D2E8') + inked('M-38 -14H24V-21H-38Z', c.red, 3) + line('M-36 -17.6H22', 1.8, '#FF9C8C') + line('M34 -20Q44 -34 58 -26', 2.6, c.wood) + g(-10, -21, 1, cap(c, 34, 9));

/** The red and white pole that shows where the trail goes when the snow covers it. */
export const post = (at, c, k) => g(at.x, at.y, k, inked('M-4 4V-40H4V4Z', c.red, 3) + path('M-2.6 -32H2.6V-24H-2.6ZM-2.6 -14H2.6V-6H-2.6Z', '#FFFFFF') + inked('M-7 -37C-7 -47 7 -47 7 -37Z', c.snow, 2.6));
