/** Who reads aloud (src/data/voices.ts), as round portraits on a 160 × 160 card, and the device, for its own voice. */
import { INK, circle, g, inked, line, path, svg } from './kit.mjs';

const SKIN = '#FFDDC2';
const SHADE = '#F6BE9C';
const eyes = (x, y) => circle(-x, y, 5.2, INK) + circle(x, y, 5.2, INK) + circle(-x + 1.8, y - 1.8, 1.8, '#fff') + circle(x + 1.8, y - 1.8, 1.8, '#fff');
const cheeks = (x, y) => circle(-x, y, 6.5, '#FF9BA8', ' opacity=".8"') + circle(x, y, 6.5, '#FF9BA8', ' opacity=".8"');
/** A mouth in the middle of a word. */
const mouth = y => inked(`M-9 ${y}C-9 ${y + 14} 9 ${y + 14} 9 ${y}Z`, '#D9434F', 3) + path(`M-6 ${y + 1.5}H6V${y + 4}H-6Z`, '#fff');
const face = inked('M0 -34C26 -34 37 -16 37 4C37 26 20 40 0 40S-37 26 -37 4C-37 -16 -26 -34 0 -34Z', SKIN);

/** The round card, cut along its edge, with its line on top. */
const card = (back, body) => svg(160, 160, `<clipPath id="card"><circle cx="80" cy="80" r="74"/></clipPath><g clip-path="url(#card)">${circle(80, 80, 74, back)}${g(80, 82, 1, body)}</g>`
  + `<circle cx="80" cy="80" r="74" fill="none" stroke="${INK}" stroke-width="4"/>`);

/** Short straight hair, a fringe and a flower in it. */
const hana = c => card(c.sakura,
  inked('M-48 40C-58 -6 -50 -56 0 -58C50 -56 58 -6 48 40C38 48 28 46 24 40H-24C-28 46 -38 48 -48 40Z', '#3A2A3C')
  + inked('M-14 34H14V52C42 56 56 68 60 90H-60C-56 68 -42 56 -14 52Z', c.red) + path('M-13 34H13V46C6 54 -6 54 -13 46Z', SHADE) + inked('M-15 50C-8 60 8 60 15 50L22 58L0 74L-22 58Z', c.cream, 3)
  + face + inked('M-39 6C-44 -30 -24 -46 0 -46S44 -30 39 6C36 -4 33 -10 30 -14C18 -8 -18 -8 -30 -14C-33 -10 -36 -4 -39 6Z', '#3A2A3C') + line('M-22 -36C-14 -40 -6 -41 2 -40', 4, '#7C5F80')
  + eyes(16, 6) + cheeks(25, 17) + mouth(17)
  + g(33, -32, 1, [0, 72, 144, 216, 288].map(turn => `<g transform="rotate(${turn})">${inked('M0 0C-9 -4 -8 -15 0 -16C8 -15 9 -4 0 0Z', '#fff', 2.6)}</g>`).join('') + circle(0, 0, 4, c.gold)));

/** Hair up in a bun with a stick through it, and round glasses. */
const aiko = c => card(c.wave,
  line('M-34 -66L38 -38', 6, INK) + line('M-34 -66L38 -38', 2.4, c.gold) + inked('M0 -72C15 -72 24 -63 24 -52S15 -34 0 -34S-24 -41 -24 -52S-15 -72 0 -72Z', '#6B4430')
  + inked('M-14 34H14V52C42 56 56 68 60 90H-60C-56 68 -42 56 -14 52Z', c.cream) + path('M-13 34H13V46C6 54 -6 54 -13 46Z', SHADE) + inked('M-14 51L0 70L14 51L28 57L8 90H-8L-28 57Z', '#2E6E5E', 3)
  + inked('M-44 12C-50 -34 -28 -50 0 -50S50 -34 44 12C42 18 38 18 36 12H-36C-38 18 -42 18 -44 12Z', '#6B4430')
  + face + inked('M-39 0C-40 -30 -22 -46 0 -46S40 -30 39 0C34 -16 20 -24 4 -27C-8 -16 -28 -14 -39 0Z', '#6B4430') + line('M-20 -36C-13 -40 -6 -41 1 -40', 4, '#A3755B')
  + cheeks(27, 20) + eyes(15, 6) + `<g fill="none" stroke="${INK}" stroke-width="3.4"><circle cx="-15" cy="6" r="12.5"/><circle cx="15" cy="6" r="12.5"/><path d="M-3 5C-1 3 1 3 3 5"/></g>` + mouth(22));

/** Short hair standing up, and thick eyebrows. */
const kenji = c => card(c.gold,
  inked('M-16 34H16V50C46 54 62 66 66 90H-66C-62 66 -46 54 -16 50Z', '#2F5FC4') + path('M-15 34H15V46C6 54 -6 54 -15 46Z', SHADE) + line('M-17 50C-10 62 10 62 17 50', 4) + line('M0 60V90', 4)
  + inked('M-36 0C-46 -2 -46 18 -35 17Z', SKIN) + inked('M36 0C46 -2 46 18 35 17Z', SKIN) + face
  + inked('M-40 0C-48 -26 -44 -42 -34 -46C-34 -54 -20 -62 -12 -56C-4 -64 12 -64 18 -56C30 -58 38 -50 38 -42C46 -36 46 -18 40 0C37 -8 34 -14 30 -18C22 -14 14 -16 10 -22C2 -14 -10 -14 -16 -20C-22 -14 -28 -14 -31 -17C-35 -12 -38 -6 -40 0Z', '#23263A') + line('M-22 -44C-14 -50 -4 -51 4 -49', 4, '#5B5F7E')
  + line('M-24 -5C-20 -9 -14 -9 -10 -6M24 -5C20 -9 14 -9 10 -6', 4.6) + eyes(16, 7) + cheeks(26, 18) + mouth(18));

/** Hair to one side, a short beard and a scarf. */
const hiro = c => card(c.tea,
  inked('M-16 34H16V50C46 54 62 66 66 90H-66C-62 66 -46 54 -16 50Z', '#8A4B2F') + path('M-15 34H15V48C6 56 -6 56 -15 48Z', SHADE)
  + inked('M-36 0C-46 -2 -46 18 -35 17Z', SKIN) + inked('M36 0C46 -2 46 18 35 17Z', SKIN) + face
  + inked('M-37 6C-34 14 -28 16 -22 13C-14 8 14 8 22 13C28 16 34 14 37 6C40 30 22 45 0 45S-40 30 -37 6Z', '#5A3A28') + inked('M-26 48C-12 56 12 56 26 48L30 62C12 72 -12 72 -30 62Z', c.cream, 3)
  + inked('M-40 2C-46 -22 -42 -44 -22 -52C2 -62 38 -52 41 -24C42 -14 41 -6 39 2C36 -10 32 -16 28 -20C10 -16 -10 -20 -22 -32C-26 -20 -36 -12 -40 2Z', '#5A3A28') + line('M-6 -48C6 -50 18 -46 26 -39', 4, '#936650')
  + line('M-24 -7C-20 -11 -14 -11 -10 -8M24 -7C20 -11 14 -11 10 -8', 4.2) + eyes(16, 3) + inked('M-11 20C-11 34 11 34 11 20Z', '#D9434F', 3) + path('M-8 21.5H8V24H-8Z', '#fff'));

/** A phone that speaks. */
const device = c => card(c.creamShade,
  g(-10, -2, 1, inked('M-28 -50C-28 -56 -24 -60 -18 -60H18C24 -60 28 -56 28 -50V50C28 56 24 60 18 60H-18C-24 60 -28 56 -28 50Z', '#2A3050') + inked('M-20 -44H20V40H-20Z', '#EAF4FF', 3) + circle(0, 50, 4, c.creamShade)
    + inked('M-12 -8H-4L6 -18V14L-4 4H-12Z', c.red, 3))
  + line('M30 -18C38 -8 38 8 30 18M42 -30C56 -12 56 12 42 30', 6));

export const VOICES = { hana, aiko, hiro, kenji, device };
