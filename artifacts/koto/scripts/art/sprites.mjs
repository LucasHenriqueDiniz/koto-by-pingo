/** The small things that move over the scenery: each a picture the page carries with a transform, never a redraw. */
import { INK, circle, g, line, path, rect, svg } from './kit.mjs';
import { N, rice } from './props.mjs';
import { ginkgoLeaf, koi, mapleLeaf } from './trail.mjs';

export const SPRITES = {
  petal: c => svg(24, 24, path('M12 2C20 6 21 15 12 22C4 15 4 6 12 2Z', c.sakura) + path('M12 2C16 8 16 15 12 22C8 16 8 8 12 2Z', c.sakuraLight)),
  maple: c => svg(34, 34, g(17, 18, 1, mapleLeaf(c.maple))),
  ginkgo: c => svg(32, 32, g(16, 16, 1, ginkgoLeaf(c.ginkgoShade))),
  bamboo: c => svg(38, 16, path('M1 8Q18 -3 37 8Q18 17 1 8Z', c.bamboo[0]) + line('M4 8H33', 1.6, c.bamboo[1])),
  flake: c => svg(20, 20, circle(10, 10, 8, c.snow, ` stroke="${c.iceShade}" stroke-width="2"`)),
  glint: c => svg(28, 28, `<radialGradient id="g"><stop offset=".12" stop-color="${c.goldLight}"/><stop offset=".3" stop-color="${c.goldLight}" stop-opacity=".6"/><stop offset="1" stop-color="${c.goldLight}" stop-opacity="0"/></radialGradient><circle cx="14" cy="14" r="14" fill="url(#g)"/>`),
  koi: c => svg(96, 44, `<g opacity=".25" transform="translate(4 10)">${path('M16 20C26 7 56 7 72 18C80 12 88 8 92 10C88 18 88 24 92 32C86 32 78 28 72 23C56 33 26 33 16 20Z', INK)}</g>` + g(46, 20, 1, koi(c, 1))),
  /** The rice of one field, to lie on its water: three rows that lean with the wind. */
  rice: c => svg(170, 74, `<g transform="translate(0 2)">${rice(c, 170, 72)}</g>`),
  /** Light on the water. */
  ripple: c => svg(64, 14, rect(4, 1.5, 34, 4, c.foam, 2) + rect(24, 8, 36, 4, c.foam, 2)),
  smoke: c => svg(40, 40, circle(20, 20, 15, c.mist, ' opacity=".85"')),
  butterfly: c => svg(40, 34, `<g stroke="${INK}" stroke-width="2.6" stroke-linejoin="round">${path('M20 18C10 2 1 6 4 14C6 20 14 20 20 18C10 20 7 28 12 30C17 31 20 24 20 18Z', c.gold)}${path('M20 18C30 2 39 6 36 14C34 20 26 20 20 18C30 20 33 28 28 30C23 31 20 24 20 18Z', c.goldLight)}</g>` + line('M20 12V25M20 12L16 5M20 12L24 5', 2.6)),
  dragonfly: c => svg(52, 34, `<g fill="${c.foam}" stroke="${INK}" stroke-width="2.2" opacity=".92"><ellipse cx="17" cy="10" rx="13" ry="4.4" transform="rotate(18 17 10)"/><ellipse cx="17" cy="23" rx="12" ry="4" transform="rotate(-14 17 23)"/><ellipse cx="36" cy="10" rx="13" ry="4.4" transform="rotate(-18 36 10)"/><ellipse cx="36" cy="23" rx="12" ry="4" transform="rotate(14 36 23)"/></g>` + line('M26 7V30', 6.4) + line('M26 7V30', 3, c.red)),
  cloud: c => svg(300, 96, N.mist(20, 8, 260, c.mist, 1)),
  bird: () => svg(54, 24, line('M3 16Q14 2 27 15Q40 2 51 16', 4)),
};
