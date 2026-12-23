import { INK, circle, g, inked, line, n, path, range, rect } from './kit.mjs';

/** A shrine gate, 240 wide and 220 high, standing on (0, 0). */
export function torii(c, ink = 4.5) {
  return (
    // Posts, leaning in.
    inked('M-86 0L-74 -178H-50L-56 0Z', c.red, ink) + inked('M86 0L74 -178H50L56 0Z', c.red, ink)
    + path('M-66 -2L-59 -176H-52L-58 -2Z', c.redShade) + path('M84 -2L72 -176H63L72 -2Z', c.redShade)
    + inked('M-90 0V-22H-52V0Z', INK, ink) + inked('M90 0V-22H52V0Z', INK, ink)
    // The lower beam, its wedges and the tablet.
    + inked('M-102 -132H102V-112H-102Z', c.red, ink) + path('M-100 -119H100V-114H-100Z', c.redShade)
    + inked('M-18 -168H18V-108H-18Z', c.goldShade, ink) + rect(-11, -160, 22, 44, c.gold, 2)
    // The two upper beams, the top one curling up.
    + inked('M-112 -186H112L108 -166H-108Z', c.red, ink)
    + inked('M-128 -218C-84 -200 84 -200 128 -218L122 -188C80 -178 -80 -178 -122 -188Z', c.tileShade, ink)
    + path('M-121 -212C-80 -196 80 -196 121 -212L119 -204C80 -189 -80 -189 -119 -204Z', c.tileLight)
  );
}

/** A farmhouse with a thatched roof, about 190 wide, on (0, 0). `lit` lights its windows. */
export function farmhouse(c, lit = false, ink = 4) {
  const glow = lit ? c.window : c.paper;
  return (
    inked('M-66 0V-58H66V0Z', c.wall, ink)
    + path('M40 -2V-56H64V-2Z', c.wallShade)
    + line('M-66 -22H-34M34 -22H66', 5, c.woodShade)
    // Sliding doors.
    + inked('M-30 0V-46H30V0Z', glow, ink) + line('M0 -44V-2M-15 -44V-2M15 -44V-2M-28 -30H28M-28 -16H28', 2.5, c.woodShade)
    + rect(-58, -46, 18, 18, glow, 2, ` stroke="${c.woodShade}" stroke-width="3"`) + rect(42, -46, 18, 18, glow, 2, ` stroke="${c.woodShade}" stroke-width="3"`)
    + inked('M-96 -48C-74 -62 -48 -112 -34 -140C-12 -148 12 -148 34 -140C48 -112 74 -62 96 -48C60 -38 -60 -38 -96 -48Z', c.thatch, ink)
    + path('M34 -140C48 -112 74 -62 94 -48C66 -41 34 -39 8 -39C30 -66 40 -108 34 -140Z', c.thatchShade)
    + line('M-60 -58C-46 -76 -38 -92 -28 -114M-32 -54C-24 -70 -18 -86 -14 -104M-4 -54C-2 -70 0 -84 0 -98', 3, c.thatchLight)
    + inked('M-42 -136C-14 -150 14 -150 42 -136L38 -124C12 -136 -12 -136 -38 -124Z', c.woodShade, ink)
  );
}

/** A small town house with a tiled roof, on (0, 0). */
export function townhouse(c, w, h, wall, lit, ink = 3.5) {
  const glow = lit ? c.window : c.paper;
  const x = -w / 2;
  const cols = Math.max(2, Math.round(w / 30));
  return (
    inked(`M${n(x)} 0V${n(-h)}H${n(-x)}V0Z`, wall, ink)
    + rect(w / 2 - w * 0.18, -h + 2, w * 0.18 - 2, h - 4, INK, 0, ' opacity=".12"')
    + range(cols, i => rect(x + (i + 0.5) * (w / cols) - 8, -h + 22, 16, 20, glow, 2, ` stroke="${c.woodShade}" stroke-width="2.5"`))
    + inked(`M${n(x - 14)} ${n(-h + 8)}C${n(x + 6)} ${n(-h - 6)} ${n(x + 16)} ${n(-h - 22)} ${n(x + 26)} ${n(-h - 34)}H${n(-x - 26)}C${n(-x - 16)} ${n(-h - 22)} ${n(-x - 6)} ${n(-h - 6)} ${n(-x + 14)} ${n(-h + 8)}Z`, c.tile, ink)
    + line(range(Math.round(w / 18), i => {
      const at = x + 22 + i * 18;
      return at < -x - 16 ? `M${n(at)} ${n(-h - 28)}L${n(at + (at / w) * 26)} ${n(-h + 2)}` : '';
    }), 2.5, c.tileShade)
    + line(`M${n(x + 28)} ${n(-h - 32)}H${n(-x - 28)}`, 4, c.tileLight)
  );
}

/** A pagoda of `floors`, on (0, 0); about 150 wide. */
export function pagoda(c, floors = 5, lit = false, ink = 3.5) {
  let out = '';
  let y = 0;
  for (let i = 0; i < floors; i++) {
    const w = 104 - i * 13;
    const h = 34;
    out += inked(`M${n(-w * 0.32)} ${n(y)}V${n(y - h)}H${n(w * 0.32)}V${n(y)}Z`, c.red, ink)
      + rect(-w * 0.32 + 5, y - h + 6, w * 0.64 - 10, 14, lit ? c.window : c.paper, 1) + line(`M${n(-w * 0.12)} ${n(y - h + 6)}V${n(y - 14)}M${n(w * 0.12)} ${n(y - h + 6)}V${n(y - 14)}`, 2.5, c.redShade)
      + inked(`M${n(-w * 0.72)} ${n(y - h + 1)}C${n(-w * 0.48)} ${n(y - h - 4)} ${n(-w * 0.36)} ${n(y - h - 12)} ${n(-w * 0.26)} ${n(y - h - 20)}H${n(w * 0.26)}C${n(w * 0.36)} ${n(y - h - 12)} ${n(w * 0.48)} ${n(y - h - 4)} ${n(w * 0.72)} ${n(y - h + 1)}C${n(w * 0.4)} ${n(y - h + 6)} ${n(-w * 0.4)} ${n(y - h + 6)} ${n(-w * 0.72)} ${n(y - h + 1)}Z`, c.tile, ink)
      + path(`M${n(w * 0.26)} ${n(y - h - 19)}C${n(w * 0.36)} ${n(y - h - 12)} ${n(w * 0.48)} ${n(y - h - 4)} ${n(w * 0.68)} ${n(y - h + 1)}C${n(w * 0.4)} ${n(y - h + 4)} ${n(w * 0.2)} ${n(y - h + 4)} 0 ${n(y - h + 4)}C${n(w * 0.16)} ${n(y - h - 4)} ${n(w * 0.22)} ${n(y - h - 12)} ${n(w * 0.26)} ${n(y - h - 19)}Z`, c.tileShade);
    y -= h + 18;
  }
  return out + line(`M0 ${n(y - 2)}V${n(y - 54)}`, 6) + line(`M0 ${n(y - 2)}V${n(y - 54)}`, 2.5, c.gold)
    + range(4, i => line(`M${n(-9 + i)} ${n(y - 16 - i * 9)}H${n(9 - i)}`, 3, c.gold));
}

/** A castle keep on its stone base, 420 wide and about 420 high, on (0, 0). */
export function castle(c, lit = false, ink = 4) {
  const glow = lit ? c.window : c.tileShade;
  const roof = (y, w, h) =>
    inked(`M${n(-w / 2 - 26)} ${n(y - 4)}C${n(-w / 2)} ${n(y - 8)} ${n(-w / 2 + 14)} ${n(y - h * 0.6)} ${n(-w / 2 + 26)} ${n(y - h)}H${n(w / 2 - 26)}C${n(w / 2 - 14)} ${n(y - h * 0.6)} ${n(w / 2)} ${n(y - 8)} ${n(w / 2 + 26)} ${n(y - 4)}C${n(w * 0.3)} ${n(y + 8)} ${n(-w * 0.3)} ${n(y + 8)} ${n(-w / 2 - 26)} ${n(y - 4)}Z`, c.tile, ink)
    + line(range(Math.floor(w / 22), i => { const at = -w / 2 + 30 + i * 22; return at < w / 2 - 24 ? `M${n(at)} ${n(y - h + 5)}L${n(at + (at / w) * 40)} ${n(y - 1)}` : ''; }), 2.5, c.tileShade)
    + line(`M${n(-w / 2 + 28)} ${n(y - h + 1)}H${n(w / 2 - 28)}`, 5, c.tileLight);
  const gable = (x, y, w, h) =>
    inked(`M${n(x - w / 2)} ${n(y)}C${n(x - w * 0.24)} ${n(y - h * 0.3)} ${n(x - w * 0.1)} ${n(y - h * 0.7)} ${n(x)} ${n(y - h)}C${n(x + w * 0.1)} ${n(y - h * 0.7)} ${n(x + w * 0.24)} ${n(y - h * 0.3)} ${n(x + w / 2)} ${n(y)}Z`, c.tile, ink)
    + path(`M${n(x - w * 0.3)} ${n(y - 3)}C${n(x - w * 0.14)} ${n(y - h * 0.3)} ${n(x - w * 0.06)} ${n(y - h * 0.5)} ${n(x)} ${n(y - h * 0.72)}C${n(x + w * 0.06)} ${n(y - h * 0.5)} ${n(x + w * 0.14)} ${n(y - h * 0.3)} ${n(x + w * 0.3)} ${n(y - 3)}Z`, c.wall)
    + circle(x, y - h * 0.26, 5, c.gold);
  const wall = (y, w, h, windows) =>
    inked(`M${n(-w / 2)} ${n(y)}V${n(y - h)}H${n(w / 2)}V${n(y)}Z`, c.wall, ink) + rect(w / 2 - w * 0.2, y - h + 2, w * 0.2 - 2, h - 4, c.wallShade)
    + range(windows, i => rect(-w / 2 + (i + 0.5) * (w / windows) - 8, y - h * 0.62, 16, 20, glow, 2, ` stroke="${INK}" stroke-width="2.5"`));
  return (
    // The stone base spreads as it goes down.
    inked('M-196 0C-172 -30 -158 -66 -152 -104H152C158 -66 172 -30 196 0Z', c.stone, ink)
    + path('M84 -102H150C156 -66 170 -30 192 -2H100C112 -34 104 -68 84 -102Z', c.stoneShade)
    + line('M-158 -72H-110M-96 -72H-40M-26 -72H34M50 -72H112M-172 -38H-128M-112 -38H-58M-40 -38H20M36 -38H92M-134 -102V-74M-70 -102V-74M-8 -102V-74M-146 -70V-40M-84 -70V-40M-10 -70V-40M66 -70V-40M-150 -36V-4M-86 -36V-4M-10 -36V-4M56 -36V-4', 3, c.stoneShade)
    + wall(-104, 264, 62, 6) + roof(-160, 276, 40) + gable(0, -164, 120, 60)
    + wall(-196, 196, 52, 4) + roof(-242, 206, 38) + gable(-52, -246, 74, 40) + gable(52, -246, 74, 40)
    + wall(-276, 134, 50, 3) + roof(-318, 150, 50)
    // The golden fish of the ridge.
    + [-1, 1].map(side => `<g transform="translate(${side * 46} -368) scale(${side} 1)">${inked('M-10 2C-12 -10 -2 -16 4 -24C8 -30 4 -36 10 -46C14 -40 22 -40 26 -44C24 -34 18 -30 16 -22C14 -10 14 -4 8 2Z', c.gold, 3)}${line('M2 -10C6 -10 8 -8 10 -4', 2, c.goldShade)}</g>`).join('')
  );
}

/** A round red paper lantern hanging from (0, 0), about 60 wide. */
export const lantern = (c, lit = true, ink = 3.5) =>
  line('M0 0V12', 3.5)
  + inked('M-14 12H14V20H-14Z', c.tileShade, ink)
  + inked('M-14 20C-34 26 -36 62 -14 68H14C36 62 34 26 14 20Z', lit ? c.red : c.redShade, ink)
  + (lit ? path('M-12 22C-26 30 -28 56 -12 66H4C-8 54 -8 34 4 22Z', c.redLight) : '')
  + line('M-25 32C-10 36 10 36 25 32M-28 44C-10 48 10 48 28 44M-25 56C-10 60 10 60 25 56', 2.5, c.redShade)
  + inked('M-12 68H12V75H-12Z', c.tileShade, ink) + line('M0 76V88', 3.5, c.gold);

/** A stone lantern of a garden, 70 wide and 120 high, on (0, 0). */
export const stoneLantern = (c, lit = true, ink = 4) =>
  inked('M-28 0L-22 -14H22L28 0Z', c.stone, ink) + inked('M-10 -14V-52H10V-14Z', c.stone, ink) + rect(2, -50, 6, 34, c.stoneShade)
  + inked('M-26 -52H26L20 -62H-20Z', c.stone, ink)
  + inked('M-18 -62V-88H18V-62Z', lit ? c.window : c.stoneShade, ink) + line('M0 -86V-64', 3)
  + inked('M-38 -86C-22 -92 -12 -104 -8 -112H8C12 -104 22 -92 38 -86C20 -80 -20 -80 -38 -86Z', c.stone, ink) + path('M8 -110C12 -102 22 -92 36 -86C24 -82 12 -81 2 -81C10 -90 10 -100 8 -110Z', c.stoneShade)
  + inked('M-6 -112C-8 -122 -2 -124 0 -130C2 -124 8 -122 6 -112Z', c.stone, ink);

/** A wooden boat with a square sail far away, 70 wide. */
export const boat = c =>
  path('M-34 -8H34C30 6 20 10 8 10H-10C-22 10 -30 4 -34 -8Z', c.woodShade) + rect(-2, -62, 4, 54, c.woodShade)
  + path('M-22 -58H22C26 -42 26 -28 22 -14H-22C-18 -28 -18 -42 -22 -58Z', c.wall) + path('M8 -58H22C26 -42 26 -28 22 -14H8C12 -28 12 -42 8 -58Z', c.wallShade) + circle(-2, -36, 8, c.red);

/** An arched red bridge from (-w/2, 0) to (w/2, 0). */
export function bridge(c, w, rise, ink = 4) {
  const at = t => [(-w / 2) + w * t, -4 * rise * t * (1 - t)];
  const posts = 9;
  const rail = lift => `M${n(-w / 2)} ${n(-lift)}Q0 ${n(-rise * 2 - lift)} ${n(w / 2)} ${n(-lift)}`;
  return (
    inked(`M${n(-w / 2)} 0Q0 ${n(-rise * 2)} ${n(w / 2)} 0V18Q0 ${n(-rise * 2 + 22)} ${n(-w / 2)} 18Z`, c.red, ink)
    + path(`M${n(-w / 2 + 2)} 10Q0 ${n(-rise * 2 + 12)} ${n(w / 2 - 2)} 10V16Q0 ${n(-rise * 2 + 20)} ${n(-w / 2 + 2)} 16Z`, c.redShade)
    + range(posts, i => { const [x, y] = at((i + 0.5) / posts); return inked(`M${n(x - 5)} ${n(y)}V${n(y - 40)}H${n(x + 5)}V${n(y)}Z`, c.red, ink * 0.8) + inked(`M${n(x - 6)} ${n(y - 40)}C${n(x - 8)} ${n(y - 50)} ${n(x - 2)} ${n(y - 50)} ${n(x)} ${n(y - 56)}C${n(x + 2)} ${n(y - 50)} ${n(x + 8)} ${n(y - 50)} ${n(x + 6)} ${n(y - 40)}Z`, c.gold, ink * 0.7); })
    + line(rail(30), 9) + line(rail(30), 4, c.red) + line(rail(15), 7) + line(rail(15), 3, c.red)
  );
}
