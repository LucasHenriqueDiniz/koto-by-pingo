/** Pingo's desk seen from above, and the room behind it. The things on it are drawn from above too. */
import { INK, circle, dice, g, inked, line, n, path, range, rect, svg } from './kit.mjs';
import * as N from './nature.mjs';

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

/** The desk's wood: planks across, 2000 × 900. */
export function planks(c) {
  const roll = dice(21);
  const h = 150;
  return svg(2000, 900,
    rect(0, 0, 2000, 900, c.desk)
    + range(6, row => {
      const y = row * h;
      const seam = 260 + roll() * 1400;
      return rect(0, y, 2000, h, row % 2 ? c.desk : c.deskAlt)
        + range(5, i => { const yy = y + 20 + i * 27 + roll() * 8; const x = roll() * 1500; const w = 260 + roll() * 700; return line(`M${n(x)} ${n(yy)}C${n(x + w * 0.3)} ${n(yy - 7)} ${n(x + w * 0.6)} ${n(yy + 8)} ${n(x + w)} ${n(yy)}`, 3.5, c.deskGrain); })
        + g(300 + roll() * 1500, y + 74, 1, `<ellipse rx="34" ry="11" fill="none" stroke="${c.deskGrain}" stroke-width="3.5"/><ellipse rx="15" ry="4.5" fill="${c.deskGrain}"/>`)
        + rect(0, y + h - 4, 2000, 4, c.deskSeam) + rect(0, y, 2000, 5, c.deskLight) + rect(seam, y, 4, h, c.deskSeam) + circle(seam - 16, y + 26, 5, c.deskSeam) + circle(seam + 20, y + h - 26, 5, c.deskSeam);
    }));
}

/** The room: a papered wall and a round window with the mountain in it. 2000 × 330. */
export function room(c) {
  const bars = 'M-150 -44H150M-150 44H150M-50 -150V150M50 -150V150';
  return svg(2000, 330,
    rect(0, 0, 2000, 330, c.plaster)
    // A pattern of overlapping waves in the paper, barely there.
    + `<g opacity=".5">${range(8, row => range(26, i => circle(i * 80 + (row % 2) * 40, row * 40 + 40, 38, 'none', ` stroke="${c.plasterLine}" stroke-width="3"`)))}</g>`
    + rect(0, 0, 2000, 16, c.woodShade) + line('M0 17H2000', 4)
    + g(1496, 142, 0.86, `<clipPath id="w"><circle r="140"/></clipPath><g clip-path="url(#w)">${rect(-150, -150, 300, 300, c.windowSky)}${circle(66, -40, 40, c.sun)}${g(-170, -78, 0.46, N.fuji(c))}${path('M-150 96C-90 70 -20 92 40 84C90 78 130 92 160 84V160H-150Z', c.grass)}${g(150, -168, 0.62, `<g transform="scale(-1 1)">${N.sakuraBranch(c)}</g>`)}</g>${line(bars, 0.01)}<circle r="146" fill="none" stroke="${INK}" stroke-width="22"/><circle r="146" fill="none" stroke="${c.wood}" stroke-width="13"/>`));
}

/** The notebook open on the desk, 1106 × 470: a red cover and two pages that curve into the fold. */
export function book(c) {
  const pages = 'M22 30C170 10 430 8 553 32C676 8 936 10 1084 30V440C936 424 676 424 553 446C430 424 170 424 22 440Z';
  return svg(1106, 480,
    `<rect x="14" y="20" width="1092" height="456" rx="20" fill="${INK}" opacity=".22"/>`
    + `<rect x="2.5" y="10" width="1095" height="452" rx="18" fill="${c.red}" stroke="${INK}" stroke-width="5"/>` + rect(8, 446, 1084, 12, c.redShade, 6)
    + inked('M22 38C170 20 430 18 553 40C676 18 936 20 1084 38V448C936 434 676 434 553 454C430 434 170 434 22 448Z', c.creamShade, 4) + inked(pages, c.page, 4)
    + path('M553 34C590 26 640 22 700 20V427C640 430 590 436 553 444Z', 'url(#r)') + path('M553 34C516 26 466 22 406 20V427C466 430 516 436 553 444Z', 'url(#l)') + line('M553 33V445', 3.5, c.pageFold),
    `<linearGradient id="r"><stop stop-color="${c.pageFold}" stop-opacity=".62"/><stop offset=".5" stop-color="${c.pageFold}" stop-opacity=".12"/><stop offset="1" stop-color="${c.pageFold}" stop-opacity="0"/></linearGradient>`
    + `<linearGradient id="l"><stop stop-color="${c.pageFold}" stop-opacity="0"/><stop offset=".5" stop-color="${c.pageFold}" stop-opacity=".12"/><stop offset="1" stop-color="${c.pageFold}" stop-opacity=".62"/></linearGradient>`);
}

export const piece = (width, height, body, x = width / 2, y = height / 2) => svg(width, height, g(x, y, 1, body));
