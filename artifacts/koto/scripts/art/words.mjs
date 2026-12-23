/** The three first words of the landing, as stickers on a 200 × 180 card: a dog, a cat and a book. */
import { INK, circle, g, inked, line, path, svg } from './kit.mjs';

const eyes = (x, y) => circle(-x, y, 7, INK) + circle(x, y, 7, INK) + circle(-x + 2.4, y - 2.4, 2.4, '#fff') + circle(x + 2.4, y - 2.4, 2.4, '#fff');
const cheeks = (x, y) => circle(-x, y, 9, '#FF9BA8', ' opacity=".85"') + circle(x, y, 9, '#FF9BA8', ' opacity=".85"');

/** A shiba's face. */
export const dog = c => svg(200, 180, g(100, 96, 1,
  inked('M-62 -14C-74 -50 -70 -72 -58 -78C-44 -74 -32 -62 -24 -50Z', c.amber) + inked('M62 -14C74 -50 70 -72 58 -78C44 -74 32 -62 24 -50Z', c.amber)
  + path('M-56 -26C-62 -46 -60 -60 -56 -64C-48 -60 -42 -54 -36 -46Z', c.creamShade) + path('M56 -26C62 -46 60 -60 56 -64C48 -60 42 -54 36 -46Z', c.creamShade)
  + inked('M0 -58C42 -58 70 -32 72 6C74 46 42 70 0 70S-74 46 -72 6C-70 -32 -42 -58 0 -58Z', c.amber)
  + path('M0 66C38 66 66 46 69 16C52 -2 30 2 20 12C10 -2 6 -20 0 -34C-6 -20 -10 -2 -20 12C-30 2 -52 -2 -69 16C-66 46 -38 66 0 66Z', c.cream)
  + circle(-26, -26, 7, c.cream) + circle(26, -26, 7, c.cream) + eyes(27, 2) + cheeks(46, 24)
  + inked('M-10 16C-10 10 10 10 10 16C10 24 4 28 0 28S-10 24 -10 16Z', INK, 2) + line('M0 28V34M0 34C-4 44 -18 44 -21 35M0 34C4 44 18 44 21 35', 4)
  + inked('M-8 41C-8 56 8 56 8 41C5 43 2 41 0 38C-2 41 -5 43 -8 41Z', '#FF7C8E', 3)));

/** A cat with a lucky bell. */
export const cat = c => svg(200, 180, g(100, 94, 1,
  inked('M-66 -4L-62 -72L-22 -48Z', c.cream) + inked('M66 -4L62 -72L22 -48Z', c.cream) + path('M-56 -22L-54 -56L-32 -42Z', c.sakura) + path('M56 -22L54 -56L32 -42Z', c.sakura)
  + inked('M0 -54C42 -54 72 -32 72 6C72 44 42 64 0 64S-72 44 -72 6C-72 -32 -42 -54 0 -54Z', c.cream)
  + path('M22 -49C44 -44 60 -30 66 -10C48 -8 30 -20 22 -49Z', c.amber) + path('M-20 -50C-8 -53 8 -53 20 -50C16 -36 8 -30 0 -30S-16 -36 -20 -50Z', '#5B5F7E')
  + eyes(28, 2) + cheeks(48, 22) + inked('M-7 14H7L0 22Z', '#FF7C8E', 3) + line('M0 22C-2 32 -16 33 -19 25M0 22C2 32 16 33 19 25', 4)
  + line('M-92 6L-64 10M-90 26L-62 24M92 6L64 10M90 26L62 24', 3.5)
  + inked('M-44 56C-18 66 18 66 44 56V68C18 78 -18 78 -44 68Z', c.red) + `<circle cy="74" r="12" fill="${c.gold}" stroke="${INK}" stroke-width="4"/>` + line('M-9 73H9M0 76V84', 3)));

/** An open book. */
export const book = c => svg(200, 180, g(100, 96, 1,
  inked('M-86 -46L0 -34L86 -46V56L0 68L-86 56Z', c.red) + path('M-86 44L0 56L86 44V54L0 66L-86 54Z', c.redShade)
  + inked('M-76 -58C-46 -66 -14 -62 0 -46V52C-14 38 -46 34 -76 42Z', c.cream) + inked('M76 -58C46 -66 14 -62 0 -46V52C14 38 46 34 76 42Z', c.cream)
  + path('M-14 -54C-8 -52 -4 -48 -2 -44V46C-6 42 -10 40 -14 38Z', c.creamShade) + path('M14 -54C8 -52 4 -48 2 -44V46C6 42 10 40 14 38Z', c.creamShade)
  + line('M-62 -38C-48 -42 -36 -41 -26 -37M-62 -18C-48 -22 -36 -21 -26 -17M-62 2C-48 -2 -36 -1 -26 3M-62 22C-48 18 -36 19 -26 23', 5, '#9FB3DA')
  + `<text x="46" y="8" font-size="50" font-weight="600" text-anchor="middle" fill="${INK}" font-family="'Klee One','YuKyokasho','Hiragino Maru Gothic ProN',sans-serif">あ</text>`
  + inked('M52 -62V-92L62 -84L72 -92V-60Z', c.wave, 3.5)));
