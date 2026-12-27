/**
 * What stands on the path itself: the lantern of a step in each place, lit and unlit, the ground under it and the
 * things at its sides. A lantern is 128 × 150, and the 66 × 66 around (64, 66) stay free for what the step teaches.
 */
import { INK, circle, dice, g, inked, line, n, path, puff, range, rect, svg } from './kit.mjs';
import * as N from './nature.mjs';
import * as B from './built.mjs';
import { blossomTree, lily, maple } from './places.mjs';

const glow = tone => `<radialGradient id="glow"><stop offset=".35" stop-color="${tone}" stop-opacity=".75"/><stop offset="1" stop-color="${tone}" stop-opacity="0"/></radialGradient>`;
const step = (lit, tone, body) => svg(128, 150, (lit ? '<circle cx="64" cy="66" r="64" fill="url(#glow)"/>' : '') + body, lit ? glow(tone) : '');
/** Paper with a light behind it, or without. */
const face = (lit, c) => (lit ? [c.goldLight, '#FFFBE6', c.gold] : [c.unlit, c.unlitLight, c.unlitShade]);

export const LANTERNS = {
  /** A round paper lantern on its post. */
  village(c, lit) {
    const [tone, light, shade] = face(lit, c);
    const oval = 'M34 24C8 40 8 92 34 108H94C120 92 120 40 94 24Z';
    return step(lit, c.gold,
      inked('M58 104H70V144H58Z', c.wood) + rect(65, 112, 4, 30, c.woodShade) + `<ellipse cx="64" cy="144" rx="24" ry="5" fill="${INK}" opacity=".2"/>`
      + inked(oval, tone) + `<clipPath id="o"><path d="${oval}"/></clipPath><g clip-path="url(#o)">` + path('M88 20C104 46 104 86 88 112H128V20Z', shade) + path('M34 22C20 42 20 90 34 110H24C4 90 4 42 24 22Z', light) + line('M10 44Q64 54 118 44M10 90Q64 100 118 90', 2.5, shade) + '</g>'
      + line(oval, 4) + inked('M40 14H88V25H40Z', lit ? c.red : c.redShade) + inked('M40 107H88V118H40Z', lit ? c.red : c.redShade) + line('M64 4V13', 5));
  },
  /** A small gate with a tablet hanging in it. */
  gates(c, lit) {
    const [tone, light, shade] = face(lit, c);
    const red = lit ? c.red : c.redDull;
    const dark = lit ? c.redShade : c.redDullShade;
    return step(lit, c.gold,
      `<ellipse cx="64" cy="144" rx="58" ry="5" fill="${INK}" opacity=".2"/>` + inked('M5 144L9 34H20L19 144Z', red) + inked('M123 144L119 34H108L109 144Z', red) + rect(14, 38, 4, 100, dark) + rect(114, 38, 4, 100, dark)
      + inked('M2.5 144V131H22.5V144Z', c.tileShade) + inked('M125.5 144V131H105.5V144Z', c.tileShade)
      + inked('M7 22H121L119 34H9Z', red) + inked('M3 4C36 13 92 13 125 4L122 22C88 27 40 27 6 22Z', lit ? c.tile : c.tileShade)
      // The tablet hangs free of the posts: each keeps the whole of its line.
      + line('M44 35V42M84 35V42', 4) + inked('M35 42H93Q95 42 95 44V102Q95 104 93 104H35Q33 104 33 102V44Q33 42 35 42Z', tone) + rect(35, 44, 58, 7, light) + rect(86, 44, 7, 58, shade));
  },
  /** The shining bamboo of the tale of Kaguya-hime. */
  bamboos(c, lit) {
    const [tone, light, shade] = face(lit, c);
    const [body, dark, bright] = lit ? c.bamboo : c.bambooDull;
    return step(lit, c.gold,
      `<ellipse cx="64" cy="144" rx="52" ry="6" fill="${INK}" opacity=".2"/>` + inked('M18 14C21 50 21 96 16 142H112C107 96 107 50 110 14Z', body) + path('M96 16C94 52 94 98 98 140H110C105 96 105 52 108 16Z', dark) + rect(24, 24, 7, 108, bright, 3.5)
      + `<ellipse cx="64" cy="14" rx="46" ry="10" fill="${bright}" stroke="${INK}" stroke-width="4"/><ellipse cx="64" cy="14" rx="33" ry="5.5" fill="${lit ? light : dark}"/>`
      + inked('M10 120H118V130H10Z', body) + rect(14, 125, 102, 4, dark)
      + inked('M34 62C34 30 94 30 94 62V104H34Z', tone) + path('M85 48C91 54 92 60 92 64V102H85Z', shade) + path('M37 62C38 44 52 39 62 38C48 44 44 52 44 64V102H37Z', light)
      + g(96, 34, 0.56, N.bambooLeaves(body, dark)));
  },
  /** A paper lantern set afloat on the lake. */
  lake(c, lit) {
    const [tone, light, shade] = face(lit, c);
    return step(lit, c.gold,
      `<ellipse cx="64" cy="132" rx="62" ry="14" fill="${c.lakeLight}" opacity=".8"/>` + line('M8 140Q30 148 52 142M76 146Q100 148 120 138', 3.5, c.foam)
      + inked('M10 112H118L108 132H20Z', c.wood) + path('M20 124H113L108 131H22Z', c.woodShade)
      + inked('M26 28H102L108 112H20Z', tone) + path('M92 30H100L106 110H94Z', shade) + path('M28 30H36L32 110H23Z', light)
      + line('M27 54H32M96 54H101M25 84H30M98 84H103', 3.5, c.woodShade) + inked('M20 18H108V30H20Z', c.wood) + rect(22, 25, 84, 4, c.woodShade));
  },
  /** A castle lantern: a fire box under a tiled roof. */
  castle(c, lit) {
    const [tone, light, shade] = face(lit, c);
    return step(lit, c.gold,
      `<ellipse cx="64" cy="145" rx="50" ry="5" fill="${INK}" opacity=".2"/>` + inked('M22 144L32 128H96L106 144Z', c.stone) + path('M88 130H95L104 142H92Z', c.stoneShade) + inked('M44 128V108H84V128Z', c.stone) + rect(74, 110, 8, 16, c.stoneShade)
      + inked('M20 98H108V110H20Z', c.stone) + inked('M28 36H100V98H28Z', tone) + rect(91, 38, 7, 58, shade) + rect(30, 38, 6, 58, light)
      + inked('M2 38C22 32 34 18 42 6H86C94 18 106 32 126 38C96 46 32 46 2 38Z', c.tile) + line('M34 26L26 36M50 12L44 38M64 10V40M78 12L84 38M94 26L102 36', 2.5, c.tileShade) + line('M44 9H84', 5, c.tileLight));
  },
  /** A neon sign. */
  city(c, lit) {
    const tube = lit ? '#FF6BB5' : '#8F7BE0';
    return step(lit, '#FF5FA8',
      inked('M56 112H72V146H56Z', '#4A3D8F') + inked('M40 138H88V146H40Z', '#352B70')
      + inked('M22 18H106Q116 18 116 28V104Q116 114 106 114H22Q12 114 12 104V28Q12 18 22 18Z', lit ? '#2B1A63' : '#33296F')
      + `<rect x="21" y="27" width="86" height="78" rx="7" fill="none" stroke="${tube}" stroke-width="5"/>` + (lit ? '<rect x="21" y="27" width="86" height="78" rx="7" fill="none" stroke="#fff" stroke-width="1.6"/>' : '')
      + range(5, i => circle(28 + i * 18, 11, 4.4, lit ? ['#FFD23F', '#5CE1FF'][i % 2] : '#8F7BE0', ` stroke="${INK}" stroke-width="2.5"`)));
  },
  /** A snow hut with a light in it. */
  summit(c, lit) {
    const [tone, light, shade] = face(lit, c);
    return step(lit, c.gold,
      `<ellipse cx="64" cy="142" rx="62" ry="7" fill="${c.snowShade}"/>` + inked('M2 142C-2 74 22 12 64 12C106 12 130 74 126 142Z', c.snow) + path('M84 18C112 34 122 86 120 140H104C108 88 104 44 84 18Z', c.snowShade)
      + line('M14 92H26M12 116H24M104 92H114M106 116H118M44 24H58M72 26H84', 3, c.snowShade)
      + inked('M28 142V70C28 40 100 40 100 70V142Z', tone) + path('M90 54C97 60 98 66 98 72V140H90Z', shade) + path('M31 72C32 54 44 50 54 49C42 56 40 64 40 74V140H31Z', light)
      + inked('M24 142C28 134 40 134 46 142Z', c.snow, 3) + inked('M84 142C90 132 104 134 106 142Z', c.snow, 3));
  },
};

/** A maple leaf and a ginkgo leaf around (0, 0). */
export const mapleLeaf = tone => path('M0 14L-2 6L-10 9L-8 3L-15 0L-10 -3L-12 -9L-5 -7L0 -16L5 -7L12 -9L10 -3L15 0L8 3L10 9L2 6Z', tone);
export const ginkgoLeaf = tone => path('M0 14C-1 6 -4 2 -14 -3C-10 -13 -3 -13 0 -8C3 -13 10 -13 14 -3C4 2 1 6 0 14Z', tone);
export const koi = (c, flip) => `<g transform="scale(${flip} 1)">${path('M-30 0C-20 -13 10 -13 26 -2C34 -8 42 -12 46 -10C42 -2 42 4 46 12C40 12 32 8 26 3C10 13 -20 13 -30 0Z', c.cream)}${path('M-22 -7C-14 -12 -4 -11 2 -9C-2 -2 -10 2 -18 0ZM8 -8C14 -7 20 -5 25 -2C20 2 12 3 6 0Z', c.red)}${circle(-22, -2, 2, INK)}</g>`;

/** The meadow at the start of the road, 1280 × 560, to repeat: patches and grass in its own tones, for lanterns and names stand on it. */
export const ground = c => {
  const roll = dice(41);
  return svg(1280, 560,
    range(9, i => { const rx = 80 + roll() * 90; return path(puff(180 + (i % 3) * 440 + roll() * 60, 70 + Math.floor(i / 3) * 190 + roll() * 60, rx, rx * 0.24, 9, 0.1, i), c.patches.village[i % 2]); })
    + range(20, i => g((i % 5) * 252 + 50 + roll() * 140, Math.floor(i / 5) * 138 + 50 + roll() * 50, 0.6 + roll() * 0.3, N.tuft(i % 3 ? c.grassShade : c.grassLight))));
};

const snowCedar = c => N.cedar(c, c.cedar, c.cedarShade, 4) + [[-18, 78, 62], [-52, 62, 56], [-84, 46, 50]].map(([y, w, h]) => path(`M0 ${y - h + 3}C${n(w * 0.16)} ${n(y - h * 0.62)} ${n(w * 0.36)} ${n(y - h * 0.3)} ${n(w * 0.44)} ${n(y - h * 0.24)}C${n(w * 0.3)} ${n(y - h * 0.14)} ${n(w * 0.22)} ${n(y - h * 0.3)} ${n(w * 0.1)} ${n(y - h * 0.18)}C0 ${n(y - h * 0.3)} ${n(-w * 0.16)} ${n(y - h * 0.12)} ${n(-w * 0.44)} ${n(y - h * 0.24)}C${n(-w * 0.3)} ${n(y - h * 0.4)} ${n(-w * 0.16)} ${n(y - h * 0.62)} 0 ${y - h + 3}Z`, c.snow)).join('');

/** The things at the sides of the path: name → [width, height, drawing on its own ground line]. */
export const SIDES = {
  'farmhouse': [210, 164, (c, night) => g(105, 158, 1, B.farmhouse(c, night))],
  'tree': [116, 128, c => g(58, 124, 1, N.tree(c, c.leaf, c.leafShade, c.leafLight, 4))],
  'cedar': [108, 146, c => g(54, 142, 1, N.cedar(c, c.cedar, c.cedarShade, 4))],
  'cherry': [190, 162, c => g(93, 156, 1, blossomTree(c, 4))],
  'torii': [270, 232, c => g(135, 227, 1, B.torii(c))],
  'stone-lantern': [84, 140, c => g(42, 136, 1, B.stoneLantern(c, true))],
  'bamboo': [150, 250, c => N.bamboo(40, 10, 246, 22, c, c.bamboo, 3.5, 2) + N.bamboo(76, 40, 246, 26, c, c.bamboo, 3.5, 7) + N.bamboo(112, 20, 246, 20, c, c.bamboo, 3.5, 4) + g(58, 70, 1.2, N.bambooLeaves(c.bamboo[2], c.bamboo[0])) + g(100, 110, -1.1, N.bambooLeaves(c.bamboo[2], c.bamboo[0]))],
  'boat': [170, 120, c => `<ellipse cx="85" cy="102" rx="80" ry="12" fill="${c.lakeLight}" opacity=".7"/>` + inked('M8 70C40 84 130 84 162 66C156 96 140 106 118 106H44C26 106 12 92 8 70Z', c.wood) + path('M24 92C60 100 120 100 152 86C144 100 134 104 118 104H44C36 104 28 98 24 92Z', c.woodShade) + inked('M58 80V52C58 30 112 30 112 52V78Z', c.red) + line('M58 56H112M72 40V79M98 40V78', 3, c.redShade) + line('M136 74L158 20', 5) + line('M136 74L158 20', 2, c.woodLight)],
  'lily': [130, 66, c => g(46, 44, 1.2, lily(c)) + g(98, 32, 0.8, lily(c)) + line('M8 60Q40 66 70 60', 3.5, c.lakeLight)],
  'maple': [160, 150, c => g(77, 146, 1, maple(c, c.maple, c.mapleShade, c.mapleLight, 4))],
  'ginkgo': [160, 150, c => g(77, 146, 1, maple(c, c.ginkgo, c.ginkgoShade, c.ginkgoLight, 4))],
  'banner': [80, 210, c => line('M16 206V8', 9) + line('M16 206V8', 4, c.wood) + inked('M18 14H72V150Q58 158 45 150T18 150Z', c.maple) + path('M60 16H70V148Q65 153 60 153Z', c.mapleShade) + circle(44, 58, 17, c.cream) + g(44, 60, 0.9, mapleLeaf(c.maple)) + line('M30 96H58M30 112H58M30 128H58', 4, c.cream) + circle(16, 6, 5, c.gold, ` stroke="${INK}" stroke-width="3"`)],
  'stall': [190, 176, () => `<ellipse cx="95" cy="168" rx="88" ry="7" fill="${INK}" opacity=".3"/>` + inked('M20 168V62H170V168Z', '#FFE3A3') + inked('M20 168V116H170V168Z', '#8A5A34') + rect(24, 120, 142, 8, '#B47A48') + range(3, i => inked(`M${44 + i * 42} 116C${44 + i * 42} 100 ${70 + i * 42} 100 ${70 + i * 42} 116Z`, '#fff', 3) + line(`M${52 + i * 42} 96q4 -7 0 -14M${62 + i * 42} 96q4 -7 0 -14`, 2.5, '#C9A56A')) + inked('M4 62L22 24H168L186 62Z', '#E8352E') + path('M130 26H166L183 60H144Z', '#B81F22') + range(6, i => inked(`M${8 + i * 29} 62H${37 + i * 29}V76Q${22.5 + i * 29} 88 ${8 + i * 29} 76Z`, i % 2 ? '#FFF6E4' : '#E8352E', 3)) + `<text x="95" y="51" font-size="24" font-weight="800" text-anchor="middle" fill="#fff" font-family="'Klee One','Hiragino Maru Gothic ProN','Yu Gothic',sans-serif">ラーメン</text>`],
  'vending': [96, 166, () => `<ellipse cx="48" cy="160" rx="44" ry="6" fill="${INK}" opacity=".3"/>` + inked('M12 158V14Q12 6 20 6H76Q84 6 84 14V158Z', '#2C6BD6') + path('M70 8H76Q82 8 82 14V156H70Z', '#1F4FA6') + inked('M20 18H64V92H20Z', '#DFF6FF', 3) + range(3, r => range(3, i => rect(25 + i * 13, 24 + r * 23, 8, 15, ['#E8352E', '#FFC83A', '#2FAE77', '#F58A2E'][(r * 2 + i) % 4], 2))) + inked('M22 118H62V140H22Z', '#17224A', 3) + rect(24, 100, 38, 8, '#FFC83A', 2) + circle(76, 60, 4, '#FFE48A')],
  'snow-cedar': [108, 150, c => g(54, 144, 1, snowCedar(c))],
  'snowman': [110, 132, c => `<ellipse cx="55" cy="126" rx="44" ry="6" fill="${c.snowShade}"/>` + inked(puff(55, 92, 40, 34, 14, 0.02), c.snow) + path('M76 66C94 78 96 108 74 122C88 104 86 82 76 66Z', c.snowShade) + inked(puff(55, 44, 29, 27, 14, 0.02), c.snow) + inked('M27 26C34 6 76 6 83 26C70 32 40 32 27 26Z', c.red) + circle(55, 9, 6, c.cream, ` stroke="${INK}" stroke-width="3.5"`) + circle(45, 42, 3.4, INK) + circle(65, 42, 3.4, INK) + inked('M53 48L72 53L53 56Z', c.amber, 3) + line('M20 84L4 68M90 84L106 70', 4.5, c.bark) + circle(55, 82, 3.2, INK) + circle(55, 96, 3.2, INK)],
};

/** The gate at the end of a level, 360 × 240: closed and grey until every step is done. */
export const arrival = (c, lit) => {
  const flag = (x, tone) => `<path d="M${x} 44l13 26l13 -26Z" fill="${tone}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
  const tones = lit ? [c.red, c.gold, c.wave, c.leaf, c.sakura] : [c.unlit, c.unlitShade];
  return svg(360, 240,
    (lit ? `<circle cx="180" cy="110" r="150" fill="url(#glow)"/>` : '') + `<ellipse cx="180" cy="230" rx="160" ry="8" fill="${INK}" opacity=".18"/>`
    + inked('M46 230V30H66V230Z', lit ? c.red : c.redDull) + inked('M294 230V30H314V230Z', lit ? c.red : c.redDull) + rect(58, 34, 6, 192, lit ? c.redShade : c.redDullShade) + rect(306, 34, 6, 192, lit ? c.redShade : c.redDullShade)
    + inked('M36 230V206H76V230Z', c.tileShade) + inked('M284 230V206H324V230Z', c.tileShade)
    + line('M66 44Q180 84 294 44', 4) + range(9, i => { const t = (i + 0.7) / 9.4; return g(66 + t * 228 - 13, 20 * 4 * t * (1 - t), 1, flag(0, tones[i % tones.length])); })
    + inked('M14 8C100 24 260 24 346 8L338 36C260 46 100 46 22 36Z', c.tile) + path('M26 16C104 30 256 30 334 16L332 24C256 36 104 36 28 24Z', c.tileLight)
    + (lit ? g(104, 40, 0.86, B.lantern(c, true)) + g(256, 40, 0.86, B.lantern(c, true)) : g(104, 40, 0.86, B.lantern({ ...c, redShade: c.redDull }, false)) + g(256, 40, 0.86, B.lantern({ ...c, redShade: c.redDull }, false))),
  lit ? glow(c.gold) : '');
};
