/** Pingo's desk seen from above, and the things on it, drawn from above too. */
import * as B from './built.mjs';
import { INK, circle, dice, g, inked, line, n, path, range, rect, svg } from './kit.mjs';

const ring = (r, fill, width = 4) => `<circle r="${n(r)}" fill="${fill}" stroke="${INK}" stroke-width="${width}"/>`;
/** The shadow a thing throws on the wood, down and to the right. */
const under = d => `<g transform="translate(9 11)" opacity=".22">${d}</g>`;

/** A cup of green tea, 190 across. */
export const tea = c =>
  under(circle(0, 0, 92, INK)) + ring(92, c.china) + circle(0, 0, 84, c.chinaShade)
  + range(16, i => `<path transform="rotate(${i * 22.5})" d="M0 -90Q7 -84 0 -77Q-7 -84 0 -90Z" fill="${c.chinaInk}"/>`)
  + ring(70, c.china) + ring(60, c.teaShade, 3) + circle(3, 4, 55, c.tea) + path('M-44 -20A48 48 0 0 1 -6 -48A56 56 0 0 0 -44 -20Z', c.teaLight)
  // A tea leaf stalk standing: good luck.
  + rect(12, 10, 5, 20, c.teaShade, 2.5, ' transform="rotate(24 14 20)"') + circle(-18, 18, 5, c.teaLight) + circle(-8, 27, 3, c.teaLight);

/** Two skewers of three-coloured dango on a plate, 230 across. */
export function dango(c) {
  const skewer = `${line('M-8 78V-104', 12)}${line('M-8 78V-104', 6, c.woodLight)}`
    + [[-62, c.sakura, c.sakuraDeep], [-14, c.cream, c.creamShade], [34, c.mochi, c.mochiShade]].map(([y, tone, shade]) =>
      g(-8, y, 1, `<circle r="25" fill="${tone}" stroke="${INK}" stroke-width="4"/><path d="M20 -14A24 24 0 0 1 -13 20A28 28 0 0 0 20 -14Z" fill="${shade}"/><path d="M-14 -8Q-10 -16 -2 -17" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`)).join('');
  return under(circle(0, 0, 112, INK)) + ring(112, c.china) + circle(0, 0, 96, c.chinaShade) + circle(0, 0, 90, c.china)
    + range(12, i => `<path transform="rotate(${i * 30})" d="M-9 -104Q0 -110 9 -104Q0 -97 -9 -104Z" fill="${c.chinaInk}"/>`)
    + `<g transform="rotate(-18)">${g(-22, 4, 1, skewer)}</g><g transform="rotate(12)">${g(38, 6, 1, skewer)}</g>`;
}

/** A pencil lying from (0, 0) to the right, 330 long. */
export const pencil = c =>
  under(path('M0 -14H270L330 0L270 14H0Z', INK))
  + inked('M34 -14H268V14H34Z', c.gold) + path('M36 4H267V13H36Z', c.goldShade) + path('M36 -12H267V-6H36Z', c.goldLight)
  + inked('M268 -14L330 0L268 14Z', c.woodLight) + path('M308 -5L330 0L308 5Z', INK) + inked('M12 -14H36V14H12Z', c.stoneLight) + line('M20 -13V13M28 -13V13', 3, c.stoneShade)
  + inked('M12 -14H2C-12 -14 -12 14 2 14H12Z', c.sakuraDeep);

/** A school eraser in its paper sleeve, 120 × 62. */
export const eraser = c =>
  under(rect(-60, -31, 120, 62, INK, 9)) + inked('M-52 -31H52Q60 -31 60 -23V23Q60 31 52 31H-52Q-60 31 -60 23V-23Q-60 -31 -52 -31Z', c.cream)
  + inked('M-26 -31H52Q60 -31 60 -23V23Q60 31 52 31H-26Z', c.wave) + rect(-24, -8, 82, 16, c.cream) + rect(-24, 12, 82, 17, c.waveDeep);

/** The red ink of the stamp in its round tin, 150 across. */
export const inkPad = c =>
  under(circle(0, 0, 74, INK)) + ring(74, c.china) + range(14, i => `<path transform="rotate(${(i * 360) / 14})" d="M0 -71Q6 -65 0 -59Q-6 -65 0 -71Z" fill="${c.chinaInk}"/>`)
  + ring(54, c.redShade) + circle(-2, -2, 48, c.red) + path('M-34 -18A38 38 0 0 1 -4 -38A46 46 0 0 0 -34 -18Z', c.redLight);

/** Pingo's stamp lying down, its red face to the left; 200 × 84. */
export const stamp = c =>
  under(path('M-70 -38H-30C-20 -30 0 -28 20 -34C50 -42 92 -34 92 0C92 34 50 42 20 34C0 28 -20 30 -30 38H-70Z', INK))
  + inked('M-30 -34C-18 -24 0 -22 20 -30C54 -42 94 -34 94 0C94 34 54 42 20 30C0 22 -18 24 -30 34Z', c.tile) + path('M-28 22C-14 16 6 14 22 18C52 28 80 22 92 6C92 34 54 41 20 29C0 21 -18 23 -29 32Z', c.tileShade)
  + path('M30 -22C52 -30 74 -26 82 -14C70 -20 50 -20 32 -14Z', c.tileLight) + inked('M-46 -36H-30V36H-46Z', c.gold) + rect(-44, 12, 12, 22, c.goldShade)
  + inked('M-72 -36H-46V36H-72Z', c.wood) + `<ellipse cx="-72" cy="0" rx="17" ry="36" fill="${c.red}" stroke="${INK}" stroke-width="4"/><ellipse cx="-73" cy="0" rx="9" ry="24" fill="none" stroke="${c.cream}" stroke-width="3.5"/>`;

/**
 * The desk's wood: planks across, 2000 × 900. A phone gets a narrower piece: the browser paints a whole tile, seen or
 * not, and the wide one takes 28 MB on a sharp little screen.
 */
export function planks(c, wide = 2000) {
  const part = wide / 2000;
  const roll = dice(21);
  const h = 150;
  return svg(wide, 900,
    rect(0, 0, wide, 900, c.desk)
    + range(6, row => {
      const y = row * h;
      const seam = (260 + roll() * 1400) * part;
      return rect(0, y, wide, h, row % 2 ? c.desk : c.deskAlt)
        + range(5, i => { const yy = y + 20 + i * 27 + roll() * 8; const x = roll() * 1500 * part; const w = Math.min(260 + roll() * 700, wide - x - 20); return line(`M${n(x)} ${n(yy)}C${n(x + w * 0.3)} ${n(yy - 7)} ${n(x + w * 0.6)} ${n(yy + 8)} ${n(x + w)} ${n(yy)}`, 3.5, c.deskGrain); })
        + g((300 + roll() * 1500) * part, y + 74, 1, `<ellipse rx="34" ry="11" fill="none" stroke="${c.deskGrain}" stroke-width="3.5"/><ellipse rx="15" ry="4.5" fill="${c.deskGrain}"/>`)
        + rect(0, y + h - 4, wide, 4, c.deskSeam) + rect(0, y, wide, 5, c.deskLight) + rect(seam, y, 4, h, c.deskSeam) + circle(seam - 16, y + 26, 5, c.deskSeam) + circle(seam + 20, y + h - 26, 5, c.deskSeam);
    }));
}

/** The notebook open on the desk, 956 × 480: a red cover and two pages that curve into the fold. */
export function book(c) {
  const [w, fold, edge] = [956, 478, 934];
  const page = (y, dip) => `M22 ${y + 6}C150 ${y - 12} 370 ${y - 14} ${fold} ${y + 8}C586 ${y - 14} 806 ${y - 12} ${edge} ${y + 6}V${448 - dip}C806 ${432 - dip} 586 ${432 - dip} ${fold} ${454 - dip}C370 ${432 - dip} 150 ${432 - dip} 22 ${448 - dip}Z`;
  const shade = (side, id) => path(`M${fold} 34C${fold + side * 34} 26 ${fold + side * 80} 22 ${fold + side * 130} 19V427C${fold + side * 80} 430 ${fold + side * 34} 436 ${fold} 444Z`, `url(#${id})`);
  const fade = (id, stops) => `<linearGradient id="${id}">${stops.map(([at, o]) => `<stop offset="${at}" stop-color="${c.pageFold}" stop-opacity="${o}"/>`).join('')}</linearGradient>`;
  return svg(w, 480,
    `<rect x="14" y="20" width="${w - 14}" height="456" rx="20" fill="${INK}" opacity=".22"/>`
    + `<rect x="2.5" y="10" width="${w - 11}" height="452" rx="18" fill="${c.red}" stroke="${INK}" stroke-width="5"/>` + rect(8, 446, w - 22, 12, c.redShade, 6)
    + inked(page(32, 0), c.creamShade, 4) + inked(page(24, 9), c.page, 4) + shade(1, 'r') + shade(-1, 'l') + line(`M${fold} 33V445`, 3.5, c.pageFold),
    fade('r', [[0, 0.62], [0.5, 0.12], [1, 0]]) + fade('l', [[0, 0], [0.5, 0.12], [1, 0.62]]));
}

export const piece = (width, height, body, x = width / 2, y = height / 2) => svg(width, height, g(x, y, 1, body));

/** A letter ready to go, 360 × 240: the striped edge of air mail, a stamp with a gate and the postmark over it. */
export const letter = c => under(rect(0, 0, 360, 240, INK, 8)) + letterItself(c);
const letterItself = c => {
  const stripe = (x, y, w, h, tone, lean) => `<path d="M${x} ${y}l${lean} 0h${w}l${-lean} ${h}h${-w}Z" fill="${tone}"/>`;
  const edge = y => range(9, i => stripe(6 + i * 40, y, 18, 15, i % 2 ? c.wave : c.red, 10));
  return inked('M3 10Q3 3 10 3H350Q357 3 357 10V230Q357 237 350 237H10Q3 237 3 230Z', c.cream, 5)
    + `<clipPath id="e"><rect x="5.5" y="5.5" width="349" height="229" rx="5"/></clipPath><g clip-path="url(#e)">${edge(5)}${edge(220)}</g>`
    + line('M44 122H186M44 150H214M44 178H150', 6, c.deskGrain)
    + inked('M262 42H330V126H262Z', '#FFFFFF', 3.4) + path('M269 49H323V119H269Z', c.lakeLight) + path('M269 100Q296 88 323 100V119H269Z', c.grass) + g(296, 108, 0.24, B.torii(c, 14))
    + `<circle cx="238" cy="78" r="29" fill="none" stroke="${c.red}" stroke-width="4" opacity=".75"/>` + `<g opacity=".75">${line('M212 70H264M210 80H266M214 90H262', 4, c.red)}</g>`;
};
