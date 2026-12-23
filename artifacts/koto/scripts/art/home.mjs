/**
 * The front page's landscape, in layers: each is a picture of its own, so the page can put Pingo in front of the
 * mountain at any width and move the planes a little apart from each other.
 */
import { circle, dice, fade, g, inked, line, n, path, puff, range, rect, smooth, svg } from './kit.mjs';
import * as N from './nature.mjs';
import * as B from './built.mjs';

/** The mountain and the sun behind its shoulder, 1000 × 470. */
export function mountain(c) {
  return svg(1000, 470,
    circle(700, 142, 104, c.sun) + g(66, 22, 1.12, N.fuji(c))
    + N.mist(6, 300, 300, c.mist, 1) + N.mist(640, 330, 330, c.mist, 1.05) + N.mist(330, 392, 250, c.mistWarm, 0.9));
}

/** Clouds for the sky, 1600 × 300, on nothing. */
export function clouds(c) {
  return svg(1600, 300, N.mist(40, 120, 300, c.mist, 1) + N.mist(330, 30, 190, c.mistWarm, 0.8) + N.mist(1130, 46, 240, c.mistWarm, 0.85) + N.mist(1300, 150, 280, c.mist, 1));
}

/** Hills with woods and roofs between the mountain and the sea: 2000 × 300, the shore at the bottom. */
export function hills(c, night) {
  const roll = dice(11);
  const far = smooth([[0, 150], [160, 96], [340, 128], [520, 60], [700, 116], [900, 150], [1120, 118], [1320, 58], [1500, 112], [1700, 70], [1860, 110], [2000, 86]], 'V300H0Z');
  const near = smooth([[0, 214], [220, 164], [430, 206], [640, 232], [860, 246], [1080, 238], [1300, 210], [1520, 168], [1760, 204], [2000, 156]], 'V300H0Z');
  const wood = (points, make) => points.map(([x, y, s]) => g(x, y, s, make())).join('');
  return svg(2000, 300,
    path(far, c.hillFar) + wood([[60, 132, 0.5], [104, 122, 0.6], [150, 112, 0.52], [470, 88, 0.55], [520, 76, 0.62], [566, 82, 0.5], [1290, 76, 0.6], [1336, 74, 0.52], [1660, 90, 0.52], [1706, 84, 0.62], [1750, 92, 0.5]], () => N.cedar(c, c.hillFarTree, c.hillFarTreeShade))
    + g(1398, 98, 0.86, B.pagoda(c, 5, night))
    + path(near, c.grass) + path(smooth([[0, 236], [240, 196], [440, 232], [660, 254], [1000, 262], [1300, 238], [1540, 200], [1780, 230], [2000, 190]], 'V300H0Z'), c.grassShade)
    + wood([[30, 214, 0.8], [96, 200, 1], [170, 188, 0.86], [250, 190, 0.74], [1470, 196, 0.8], [1540, 190, 1], [1614, 196, 0.86], [1900, 190, 0.9], [1964, 180, 1]], () => (roll() > 0.5 ? N.tree(c) : N.cedar(c)))
    + g(330, 226, 0.62, B.farmhouse(c, night, 5)) + g(430, 240, 0.5, B.farmhouse(c, night, 5)) + g(1236, 236, 0.6, B.farmhouse(c, night, 5)) + g(1700, 224, 0.62, B.farmhouse(c, night, 5))
    + wood([[384, 246, 0.6], [490, 250, 0.56], [1180, 250, 0.62], [1296, 246, 0.7], [1780, 232, 0.7]], () => N.tree(c))
    + g(560, 254, 0.7, g(0, 0, 1, line('M0 0C2 -20 -4 -34 2 -56', 9, c.bark)) + path(puff(0, -76, 46, 36, 9, 0.16), c.sakuraDeep) + path(puff(-5, -82, 40, 29, 9, 0.16, 0.4), c.sakura))
    + g(1640, 226, 0.76, line('M0 0C2 -20 -4 -34 2 -56', 9, c.bark) + path(puff(0, -76, 46, 36, 9, 0.16), c.sakuraDeep) + path(puff(-5, -82, 40, 29, 9, 0.16, 0.4), c.sakura)));
}

/** The sea, 2000 × 190, with a gate standing in it and a boat. */
export function water(c) {
  return svg(2000, 190,
    rect(0, 20, 2000, 170, c.waveDeep)
    + `<rect y="0" width="2000" height="26" fill="${c.waveLight}"/>` + path(`M0 20${range(40, i => `q25 -9 50 0`)}V60H0Z`, c.wave)
    + line(range(18, i => `M${60 + i * 112} ${10 + (i % 3) * 3}h${34 + (i % 4) * 8}`), 3, c.foam)
    + g(0, 48, 1, N.sea(2000, 4, 34, [c.waveLight, c.wave, c.waveDeep, c.waveDeep], c.foam)));
}

/** The bank in front, where Pingo and the board stand: 2000 × 130. */
export function bank(c) {
  const roll = dice(4);
  const top = [[0, 44], [200, 26], [420, 38], [660, 20], [1000, 14], [1340, 20], [1580, 36], [1800, 24], [2000, 40]];
  return svg(2000, 130,
    inked(smooth(top, 'V140H0Z'), c.grass, 4.5)
    + path(smooth(top.map(([x, y]) => [x, y + 34]), 'V140H0Z'), c.grassShade) + path(smooth(top.map(([x, y], i) => [x, y + 66 + (i % 2) * 8]), 'V140H0Z'), c.grassDeep)
    + range(26, i => g(40 + i * 76 + roll() * 30, 66 + roll() * 44, 0.7 + roll() * 0.5, N.tuft(i % 3 ? c.grassLight : c.grass)))
    + range(15, i => g(90 + i * 132 + roll() * 50, 60 + roll() * 46, 0.5 + roll() * 0.25, N.blossom(c, i % 2 ? c.sakura : c.sakuraLight)))
    + g(150, 60, 1, N.stone(c, 96, 58)) + g(222, 70, 1, N.stone(c, 58, 34)) + g(1846, 60, 1, N.stone(c, 104, 62)) + g(1766, 72, 1, N.stone(c, 60, 36)));
}

/** The little roof over the board where あ is written, 500 × 78. */
export const roof = c => svg(500, 78,
  inked('M62 6H438C448 34 470 56 496 66C420 78 80 78 4 66C30 56 52 34 62 6Z', c.tile, 5)
  + path('M12 64C90 74 410 74 488 64C478 60 470 55 463 50C380 60 120 60 37 50C30 55 22 60 12 64Z', c.tileShade) + path('M68 12H432L436 22H64Z', c.tileLight)
  + range(9, i => line(`M${82 + i * 42} 24C${80 + i * 42.4} 38 ${74 + i * 43.5} 50 ${66 + i * 45.8} 58`, 3.5, c.tileShade)));
