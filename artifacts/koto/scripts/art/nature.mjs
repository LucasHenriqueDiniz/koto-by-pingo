import { INK, circle, dice, fade, g, inked, line, n, path, puff, range, rect, smooth } from './kit.mjs';

/** Mount Fuji, 760 wide and 400 high, its foot at y 400. */
export function fuji(c) {
  const slope = 'M0 400C96 366 196 268 282 118C300 86 316 56 330 34C340 22 352 26 362 20C372 14 384 22 394 20C408 18 420 26 430 36C446 62 462 90 480 120C566 268 664 366 760 400Z';
  return (
    `<clipPath id="fuji"><path d="${slope}"/></clipPath>`
    + path(slope, c.fuji)
    + `<g clip-path="url(#fuji)">`
    // The side away from the light.
    + path('M402 0C414 90 470 190 520 262C560 320 640 372 760 412V0Z', c.fujiShade)
    // Ravines, wider towards the foot.
    + path('M250 210C226 270 176 344 120 402H186C222 340 246 280 250 210Z', c.fujiLight)
    + path('M330 230C324 300 300 360 272 402H330C342 340 342 290 330 230Z', c.fujiLight)
    + path('M430 240C446 300 474 356 508 402H560C500 350 456 300 430 240Z', c.fujiDeep)
    + path('M520 280C556 330 600 370 652 402H700C628 372 566 330 520 280Z', c.fujiDeep)
    // Snow, in teeth.
    + path('M180 160H600V-10H180ZM236 172Z', 'none')
    + path('M250 176C262 156 272 140 282 118C300 86 316 56 330 34C340 22 352 26 362 20C372 14 384 22 394 20C408 18 420 26 430 36C446 62 462 90 480 120C492 142 504 160 516 180C500 176 494 160 484 152C480 172 482 192 470 210C456 194 452 170 440 158C432 180 436 214 420 236C404 214 404 180 390 164C378 184 384 212 370 226C354 206 354 176 342 160C330 178 330 206 314 216C302 198 304 172 294 154C282 164 268 172 250 176Z', c.snow)
    + path('M402 16C414 24 426 28 430 36C446 62 462 90 480 120C492 142 504 160 516 180C500 176 494 160 484 152C480 172 482 192 470 210C456 194 452 170 440 158C432 180 436 214 420 236C410 220 408 200 402 184C410 130 412 70 402 16Z', c.snowShade)
    + `</g>`
  );
}

/** A bank of mist as in old Japanese prints: flat bars with round ends, `width` long. */
export function mist(x, y, width, color, scale = 1) {
  const h = 26;
  const bar = (dx, dy, w) => rect(dx, dy, w, h + 0.6, color, h / 2);
  // Where a bar rests on a longer one the corner is filled round, not left as a notch.
  const corner = (cx, cy, sx, sy) => `<path transform="translate(${n(cx)} ${n(cy)}) scale(${sx} ${sy})" d="M-1 -1H12C5 -1 0 4 0 12H-1Z" fill="${color}"/>`;
  return g(x, y, scale,
    bar(width * 0.24, 0, width * 0.42) + bar(0, h, width * 0.8) + bar(width * 0.16, h * 2, width * 0.84)
    + rect(width * 0.24 + 12, 10, width * 0.42 - 24, 30, color) + rect(width * 0.16 + 12, h + 10, width * 0.64 - 24, 30, color)
    + corner(width * 0.66 - 12, h, 1, -1) + corner(width * 0.24 + 12, h, -1, -1)
    + corner(width * 0.8 - 12, h * 2, 1, 1) + corner(width * 0.16 + 12, h * 2, -1, 1));
}

/** A round leafy tree, 100 wide, standing on (0, 0). */
export function tree(c, tone = c.leaf, shade = c.leafShade, light = c.leafLight, ink = 0) {
  const crown = puff(0, -74, 44, 38, 9, 0.14, 0.3);
  return (
    (ink ? inked('M-7 0C-5 -16 -5 -30 -6 -44H8C6 -30 7 -14 10 0Z', c.trunk, ink) : path('M-7 0C-5 -16 -5 -30 -6 -44H8C6 -30 7 -14 10 0Z', c.trunk))
    + (ink ? inked(crown, tone, ink) : path(crown, tone))
    + path('M42 -92C52 -70 40 -44 8 -38C-10 -35 -28 -40 -38 -50C-18 -44 26 -50 42 -92Z', shade)
    + path('M-32 -92C-26 -106 -10 -112 2 -108C-8 -102 -20 -98 -26 -84C-30 -84 -34 -88 -32 -92Z', light)
  );
}

/** A cedar: three skirts one over the other, on (0, 0). */
export function cedar(c, tone = c.cedar, shade = c.cedarShade, ink = 0) {
  const skirt = (y, w, h) => `M0 ${n(y - h)}C${n(w * 0.22)} ${n(y - h * 0.55)} ${n(w * 0.5)} ${n(y - h * 0.18)} ${n(w * 0.62)} ${n(y)}C${n(w * 0.3)} ${n(y + 9)} ${n(-w * 0.3)} ${n(y + 9)} ${n(-w * 0.62)} ${n(y)}C${n(-w * 0.5)} ${n(y - h * 0.18)} ${n(-w * 0.22)} ${n(y - h * 0.55)} 0 ${n(y - h)}Z`;
  const half = (y, w, h) => `M0 ${n(y - h)}C${n(w * 0.22)} ${n(y - h * 0.55)} ${n(w * 0.5)} ${n(y - h * 0.18)} ${n(w * 0.62)} ${n(y)}C${n(w * 0.4)} ${n(y + 7)} ${n(w * 0.2)} ${n(y + 8)} ${n(w * 0.06)} ${n(y + 7)}C${n(w * 0.2)} ${n(y - h * 0.3)} ${n(w * 0.1)} ${n(y - h * 0.7)} 0 ${n(y - h)}Z`;
  const rows = [[-18, 78, 62], [-52, 62, 56], [-84, 46, 50]];
  return rect(-5, -16, 10, 16, c.trunk) + rows.map(([y, w, h]) => (ink ? inked(skirt(y, w, h), tone, ink) : path(skirt(y, w, h), tone)) + path(half(y, w, h), shade)).join('');
}

/** The old pine of the painted screens: a leaning trunk and flat pads of needles. On (0, 0), about 420 high. */
export function pine(c, ink = 4) {
  const trunk = 'M-34 6C-20 -40 -30 -92 -6 -136C14 -174 58 -190 62 -236C66 -276 40 -300 48 -338L66 -340C66 -306 96 -282 92 -234C88 -186 44 -164 28 -126C12 -88 26 -40 38 6Z';
  const pad = (x, y, w, h, flip = 1) => {
    const top = `M${n(x - w / 2)} ${n(y)}C${n(x - w * 0.56)} ${n(y - h * 0.5)} ${n(x - w * 0.36)} ${n(y - h * 0.72)} ${n(x - w * 0.27)} ${n(y - h * 0.62)}C${n(x - w * 0.2)} ${n(y - h * 1.04)} ${n(x + w * 0.04)} ${n(y - h * 1.12)} ${n(x + w * 0.1)} ${n(y - h * 0.8)}C${n(x + w * 0.24)} ${n(y - h)} ${n(x + w * 0.4)} ${n(y - h * 0.76)} ${n(x + w * 0.36)} ${n(y - h * 0.52)}C${n(x + w * 0.54)} ${n(y - h * 0.5)} ${n(x + w * 0.56)} ${n(y - h * 0.1)} ${n(x + w / 2)} ${n(y)}C${n(x + w * 0.2)} ${n(y + h * 0.16)} ${n(x - w * 0.2)} ${n(y + h * 0.16)} ${n(x - w / 2)} ${n(y)}Z`;
    const tufts = [[-0.3, -0.34], [-0.06, -0.62], [0.12, -0.32], [0.3, -0.5]].map(([dx, dy]) => {
      const cx = x + dx * w * flip;
      const cy = y + dy * h;
      return `M${n(cx - 9)} ${n(cy + 5)}Q${n(cx - 5)} ${n(cy - 3)} ${n(cx)} ${n(cy - 6)}M${n(cx)} ${n(cy + 5)}V${n(cy - 7)}M${n(cx + 9)} ${n(cy + 5)}Q${n(cx + 5)} ${n(cy - 3)} ${n(cx)} ${n(cy - 6)}`;
    }).join('');
    return (
      inked(top, c.pine, ink)
      + path(`M${n(x - w / 2 + 3)} ${n(y - 2)}C${n(x - w * 0.3)} ${n(y - h * 0.24)} ${n(x + w * 0.2)} ${n(y - h * 0.2)} ${n(x + w / 2 + 2)} ${n(y - h * 0.24)}C${n(x + w * 0.53)} ${n(y - h * 0.1)} ${n(x + w * 0.5)} ${n(y - 1)} ${n(x + w / 2 - 3)} ${n(y)}C${n(x + w * 0.2)} ${n(y + h * 0.13)} ${n(x - w * 0.2)} ${n(y + h * 0.13)} ${n(x - w / 2 + 3)} ${n(y - 2)}Z`, c.pineShade)
      + line(tufts, 3, c.pineLight)
    );
  };
  return (
    line('M62 -236C96 -246 128 -238 158 -250M8 -160C-34 -176 -60 -172 -96 -190M56 -300C26 -312 -10 -306 -34 -322', 15)
    + line('M62 -236C96 -246 128 -238 158 -250M8 -160C-34 -176 -60 -172 -96 -190M56 -300C26 -312 -10 -306 -34 -322', 8, c.bark)
    + inked(trunk, c.bark, ink)
    + path('M20 6C10 -38 0 -86 18 -128C34 -168 80 -186 84 -234C88 -276 62 -304 60 -338L66 -340C66 -306 96 -282 92 -234C88 -186 44 -164 28 -126C12 -88 26 -40 38 6Z', c.barkShade)
    + line('M-12 -40C-8 -56 -10 -70 -4 -84M24 -154C36 -166 48 -176 54 -192M66 -262C66 -274 60 -284 58 -294', 3, c.barkShade)
    + pad(-104, -182, 172, 74) + pad(168, -240, 178, 78, -1) + pad(-38, -312, 160, 72) + pad(66, -350, 190, 92, -1)
  );
}

/** One five-petalled cherry blossom around (0, 0), 20 across. */
export const blossom = (c, tone = c.sakura) =>
  range(5, i => `<path transform="rotate(${i * 72})" d="M0 0C-7 -4 -8 -12 -3 -16L0 -13L3 -16C8 -12 7 -4 0 0Z" fill="${tone}"/>`) + circle(0, 0, 3, c.sakuraHeart);

/** A branch of cherry blossom coming in from the upper right corner of a 460 × 260 box. */
export function sakuraBranch(c, seed = 5) {
  const roll = dice(seed);
  const twigs = 'M470 10C400 30 352 34 300 66C256 94 210 96 158 128M352 42C330 74 322 104 286 134M412 24C404 62 412 88 392 124M236 98C214 90 190 66 150 62';
  const at = [[158, 128], [184, 112], [150, 62], [186, 76], [216, 94], [252, 88], [284, 136], [300, 112], [322, 80], [306, 60], [352, 40], [392, 126], [400, 92], [408, 56], [436, 22], [372, 30], [266, 108], [340, 104], [128, 142], [426, 88]];
  return (
    line(twigs, 13) + line(twigs, 7, c.bark)
    // Behind, the clouds of blossom; in front, single flowers.
    + at.map(([x, y]) => inked(puff(x, y, 21 + roll() * 9, 19 + roll() * 7, 7, 0.2, roll() * 6), c.sakuraDeep, 3.5)).join('')
    + at.map(([x, y]) => path(puff(x - 2, y - 3, 19 + roll() * 7, 16 + roll() * 6, 7, 0.2, roll() * 6), c.sakura)).join('')
    + at.map(([x, y]) => g(x + roll() * 12 - 6, y + roll() * 10 - 5, 0.72 + roll() * 0.3, blossom(c, c.sakuraLight), ` opacity=".96"`)).join('')
  );
}

/** Stalks of bamboo from the top to the bottom of the picture. */
export function bamboo(x, top, bottom, width, c, tones, ink = 0, seed = 1, planted = false) {
  const roll = dice(seed);
  const joint = width * 5.2;
  let out = '';
  // A stalk that goes off the picture ends anywhere below it; one that stands on the ground ends there.
  let y = bottom + (planted ? 0 : roll() * joint * 0.5);
  while (y > top - joint) {
    const h = joint * (0.92 + roll() * 0.16);
    const x0 = x - width / 2;
    const body = `M${n(x0)} ${n(y)}C${n(x0 + width * 0.1)} ${n(y - h * 0.3)} ${n(x0 + width * 0.1)} ${n(y - h * 0.7)} ${n(x0)} ${n(y - h)}H${n(x0 + width)}C${n(x0 + width * 0.9)} ${n(y - h * 0.7)} ${n(x0 + width * 0.9)} ${n(y - h * 0.3)} ${n(x0 + width)} ${n(y)}Z`;
    out += (ink ? inked(body, tones[0], ink) : path(body, tones[0]))
      + path(`M${n(x0 + width * 0.68)} ${n(y - 1)}V${n(y - h + 1)}H${n(x0 + width - (ink ? 1.5 : 0))}C${n(x0 + width * 0.88)} ${n(y - h * 0.7)} ${n(x0 + width * 0.88)} ${n(y - h * 0.3)} ${n(x0 + width - (ink ? 1.5 : 0))} ${n(y - 1)}Z`, tones[1])
      + rect(x0 + width * 0.2, y - h * 0.86, width * 0.14, h * 0.7, tones[2], width * 0.07)
      + rect(x0 - width * 0.08, y - h - width * 0.13, width * 1.16, width * 0.26, tones[2], width * 0.13, ink ? ` stroke="${INK}" stroke-width="${ink}"` : '');
    y -= h;
  }
  return out;
}

/** A spray of bamboo leaves around (0, 0). */
export const bambooLeaves = (tone, shade) => [[-62, 1.1], [-28, 1.25], [8, 1], [40, 1.2], [150, 0.8]].map(([turn, s], i) =>
  `<path transform="rotate(${turn}) scale(${s})" d="M0 0C10 -9 30 -10 46 0C30 7 12 7 0 0Z" fill="${i % 2 ? shade : tone}"/>`).join('');

/** A strip of sea `width` long with rows of round waves, each row a tone. The crest is at y 0. */
export function sea(width, rows, r, tones, foam) {
  return range(rows, row => {
    const y = row * r * 0.92;
    const shift = row % 2 ? r : 0;
    const tone = tones[Math.min(row, tones.length - 1)];
    return range(Math.ceil(width / (r * 2)) + 1, i => {
      const x = i * r * 2 - shift;
      return circle(x, y + r, r, tone, ` stroke="${foam}" stroke-width="${n(r * 0.09)}"`)
        + circle(x, y + r, r * 0.68, 'none', ` stroke="${foam}" stroke-width="${n(r * 0.07)}" opacity=".7"`)
        + circle(x, y + r, r * 0.36, 'none', ` stroke="${foam}" stroke-width="${n(r * 0.07)}" opacity=".5"`);
    });
  });
}

/** The great wave of the prints, breaking to the right. 330 wide, its base at y 0. */
export const greatWave = c =>
  inked('M-40 40C-30 -40 10 -150 110 -186C176 -208 250 -180 268 -128C276 -100 262 -78 240 -76C250 -92 244 -110 226 -116C230 -96 220 -80 202 -78C208 -94 202 -110 186 -114C188 -92 176 -78 158 -78C164 -92 160 -104 148 -108C116 -80 116 -30 160 0C200 26 270 34 340 40Z', c.waveDeep, 4)
  + path('M-26 40C-14 -36 24 -132 112 -166C90 -128 70 -90 74 -44C78 -6 110 24 160 40Z', c.wave)
  + path('M20 40C22 -16 40 -84 84 -128C70 -90 58 -52 66 -14C72 10 88 28 112 40Z', c.waveLight)
  + inked('M110 -186C176 -208 250 -180 268 -128C276 -100 262 -78 240 -76C250 -92 244 -110 226 -116C230 -96 220 -80 202 -78C208 -94 202 -110 186 -114C188 -92 176 -78 158 -78C164 -92 160 -104 148 -108C140 -124 118 -128 100 -120C108 -138 104 -150 92 -158C96 -170 102 -180 110 -186Z', c.foam, 4)
  + path('M128 -178C176 -192 232 -172 254 -134C226 -160 178 -170 132 -156Z', c.foamShade);

/** A tuft of grass on (0, 0). */
export const tuft = (tone, ink = 0) => (ink ? inked : path)('M-16 0C-18 -10 -22 -16 -26 -20C-16 -18 -10 -12 -8 -6C-8 -18 -6 -26 -2 -34C2 -24 4 -14 4 -6C8 -14 14 -20 24 -22C18 -16 16 -8 16 0Z', tone, ink || '');

export const stone = (c, w, h, ink = 4) =>
  inked(`M${n(-w / 2)} 0C${n(-w * 0.58)} ${n(-h * 0.5)} ${n(-w * 0.3)} ${n(-h)} ${n(-w * 0.04)} ${n(-h)}C${n(w * 0.3)} ${n(-h)} ${n(w * 0.56)} ${n(-h * 0.56)} ${n(w / 2)} 0C${n(w * 0.2)} ${n(h * 0.12)} ${n(-w * 0.2)} ${n(h * 0.12)} ${n(-w / 2)} 0Z`, c.stone, ink)
  + path(`M${n(w * 0.12)} ${n(-h * 0.94)}C${n(w * 0.34)} ${n(-h * 0.86)} ${n(w * 0.52)} ${n(-h * 0.46)} ${n(w / 2 - 2)} ${n(-1)}C${n(w * 0.24)} ${n(h * 0.08)} ${n(-w * 0.1)} ${n(h * 0.08)} ${n(-w * 0.3)} ${n(h * 0.02)}C${n(w * 0.16)} ${n(-h * 0.06)} ${n(w * 0.3)} ${n(-h * 0.5)} ${n(w * 0.12)} ${n(-h * 0.94)}Z`, c.stoneShade)
  + path(`M${n(-w * 0.34)} ${n(-h * 0.56)}C${n(-w * 0.3)} ${n(-h * 0.76)} ${n(-w * 0.18)} ${n(-h * 0.84)} ${n(-w * 0.08)} ${n(-h * 0.84)}C${n(-w * 0.16)} ${n(-h * 0.72)} ${n(-w * 0.22)} ${n(-h * 0.62)} ${n(-w * 0.26)} ${n(-h * 0.5)}Z`, c.stoneLight);

export { smooth, fade };
