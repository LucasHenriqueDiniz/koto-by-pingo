/**
 * The city of N2, at night whatever the theme: streets of shops with the light of their windows on the pavement, a
 * canal that mirrors the signs, and the towers behind. Buildings start at (0, 0), their lower left corner.
 */
import { INK, circle, crown, dice, g, inked, line, n, path, puff, range, rect } from './kit.mjs';

export const FONT = `font-family="'Klee One','Hiragino Maru Gothic ProN','Yu Gothic',sans-serif"`;
const written = (word, x, y, size, color = '#fff', extra = '') => `<text x="${n(x)}" y="${n(y)}" font-size="${n(size)}" font-weight="700" text-anchor="middle" fill="${color}" ${FONT}${extra}>${word}</text>`;

/** Walls in the light of the street: colour, shade, light. */
const WALLS = { plum: ['#7B4AA8', '#5C3483', '#9C6CC8'], navy: ['#3A5AB4', '#294286', '#5F82D8'], teal: ['#22808F', '#175F6D', '#45A9B8'], rose: ['#B24F86', '#883763', '#D67BAA'], slate: ['#5457B0', '#3C3F87', '#777BD2'], brick: ['#A9553F', '#80392A', '#CE7D62'] };
const NEON = { pink: '#FF6BB5', blue: '#5CE1FF', gold: '#FFD23F', green: '#7CFFB2', orange: '#FF9A4D' };
const WARM = '#FFE3A3';

/** A sign down the side of a building, a letter under another. */
const upright = (x, y, word, tone, size = 19) => {
  const letters = [...word];
  const h = letters.length * (size + 3) + 11;
  return inked(`M${n(x)} ${n(y + 4)}Q${n(x)} ${n(y)} ${n(x + 4)} ${n(y)}h${size + 4}q4 0 4 4v${n(h - 8)}q0 4 -4 4h-${size + 4}q-4 0 -4 -4Z`, '#1D1550', 3.4)
    + `<rect x="${n(x + 4)}" y="${n(y + 4)}" width="${size + 4}" height="${n(h - 8)}" rx="2.5" fill="none" stroke="${tone}" stroke-width="2.6"/>`
    + letters.map((ch, i) => written(ch === 'ー' ? '｜' : ch, x + size / 2 + 6, y + 4 + size * 0.93 + i * (size + 3), size)).join('');
};

/** What a shop shows to the street, 62 high and `w` wide. */
const FRONTS = {
  /** A curtain with its name under a tiled eave: noodles, fish, a bath. */
  curtain(w, word, tone, shade) {
    const flaps = Math.max(2, Math.min(4, [...word].length));
    const each = (w - 16) / flaps;
    return inked(`M6 0V-50H${w - 6}V0Z`, WARM, 3.2) + rect(8, -14, w - 16, 12, '#E8B86B') + line(range(Math.floor((w - 24) / 13), i => `M${18 + i * 13} -48V-14`) + `M8 -31H${w - 8}`, 2.2, '#D9A761')
      + range(flaps, i => inked(`M${n(8 + i * each)} -50h${n(each)}v26q${n(-each / 2)} 7 ${n(-each)} 0Z`, i % 2 ? shade : tone, 2.8))
      + [...word].map((ch, i) => written(ch, 8 + ((i + 0.5) * (w - 16)) / [...word].length, -31, 17)).join('')
      + inked(`M-7 -48L6 -66H${w - 6}L${w + 7} -48Z`, '#33407E', 3.4) + line(range(Math.floor(w / 15), i => `M${12 + i * 15} -64V-50`), 2.2, '#24306A') + line(`M8 -65H${w - 8}`, 3, '#5C6DB8');
  },
  /** The shop that never closes: a wall of light, with its shelves behind the glass. */
  always(w, word) {
    return inked(`M5 0V-46H${w - 5}V0Z`, '#EAFBFF', 3.2)
      + range(2, r => rect(12, -34 + r * 15, w * 0.52 - 12, 3, '#9FB8CC') + range(Math.floor((w * 0.52 - 16) / 9), i => rect(14 + i * 9, -42 + r * 15, 6, 8, ['#E8352E', '#FFC83A', '#2FAE77', '#2C6BD6', '#F58A2E'][(i * 3 + r) % 5], 1)))
      + inked(`M${n(w * 0.58)} 0V-38H${n(w * 0.88)}V0Z`, '#C9F0FA', 2.6) + line(`M${n(w * 0.73)} -37V-1`, 2.4) + path(`M${n(w * 0.6)} -2L${n(w * 0.7)} -36H${n(w * 0.65)}L${n(w * 0.6)} -20Z`, '#FFFFFF', ' opacity=".8"')
      + inked(`M-3 -66H${w + 3}V-46H-3Z`, '#FFFFFF', 3.4) + rect(-1, -52, w + 2, 4.4, '#F58A2E') + rect(-1, -64.5, w + 2, 4.4, '#2FAE77') + written(word, w / 2, -50.8, 11.5, '#1D3F8F');
  },
  /** A coffee shop: an awning in stripes, a round table light and plants at the door. */
  coffee(w, word, tone) {
    const each = (w + 8) / 7;
    return inked(`M6 0V-46H${w - 6}V0Z`, '#5A3527', 3.2) + inked(`M13 -8V-38H${n(w * 0.58)}V-8Z`, '#FFD98A', 2.8) + line(`M${n(w * 0.355)} -37V-9M14 -23H${n(w * 0.58 - 1)}`, 2.4) + inked(`M${n(w * 0.66)} 0V-36Q${n(w * 0.77)} -46 ${n(w * 0.88)} -36V0Z`, '#FFE9B8', 2.8) + circle(w * 0.84, -17, 2.2, INK)
      + range(7, i => inked(`M${n(-4 + i * each)} -46h${n(each)}v9q${n(-each / 2)} 8 ${n(-each)} 0Z`, i % 2 ? '#FFF6E4' : tone, 2.6)) + inked(`M-4 -46L4 -64H${w - 4}L${w + 4} -46Z`, tone, 3.4)
      + written(word, w / 2, -49.5, 14) + g(w - 13, 0, 0.8, inked('M-7 0L-9 -12H9L7 0Z', '#D97B4A', 2.6) + inked(puff(0, -20, 11, 10, 7, 0.16), '#3FAE6B', 2.6));
  },
  /** An evening place: wood, a low door and red lanterns in a row. */
  tavern(w, word) {
    const many = Math.max(3, Math.floor(w / 24));
    return inked(`M5 0V-52H${w - 5}V0Z`, '#8A5232', 3.2) + rect(w - 17, -50, 10, 48, '#6B3D24') + inked(`M${n(w * 0.3)} 0V-34H${n(w * 0.72)}V0Z`, WARM, 2.8) + line(range(5, i => `M${n(w * 0.3 + ((i + 1) * w * 0.42) / 6)} -33V-1`) + `M${n(w * 0.31)} -17H${n(w * 0.71)}`, 2, '#B97F43')
      + inked(`M${n(w * 0.09)} 0V-16H${n(w * 0.23)}V0Z`, '#E7AE6C', 2.6) + line(`M${n(w * 0.09)} -8H${n(w * 0.23)}`, 2.2)
      + inked(`M-7 -50L5 -66H${w - 5}L${w + 7} -50Z`, '#5B3622', 3.4) + line(`M7 -64.5H${w - 7}`, 3, '#8A5A3A')
      + range(many, i => { const x = 10 + ((i + 0.5) * (w - 20)) / many; return inked(`M${n(x - 6)} -47C${n(x - 10)} -42 ${n(x - 10)} -35 ${n(x - 6)} -30H${n(x + 6)}C${n(x + 10)} -35 ${n(x + 10)} -42 ${n(x + 6)} -47Z`, '#FF5B45', 2.6) + ([...word][i] ? written([...word][i], x, -34.4, 11) : ''); });
  },
  /** Songs or games: a dark front with a door of light and a neon name. */
  neon(w, word, tone) {
    return inked(`M5 0V-52H${w - 5}V0Z`, '#231A5C', 3.2) + inked(`M${n(w * 0.36)} 0V-30Q${n(w * 0.5)} -44 ${n(w * 0.64)} -30V0Z`, tone, 2.8) + path(`M${n(w * 0.41)} -1V-28Q${n(w * 0.5)} -37 ${n(w * 0.59)} -28V-1Z`, '#FFFFFF', ' opacity=".75"') + line(`M${n(w * 0.5)} -35V-1`, 2.4)
      + `<rect x="${n(w * 0.09)}" y="-40" width="${n(w * 0.19)}" height="26" rx="3" fill="#3B2D86" stroke="${NEON.blue}" stroke-width="2.6"/><rect x="${n(w * 0.72)}" y="-40" width="${n(w * 0.19)}" height="26" rx="3" fill="#3B2D86" stroke="${NEON.gold}" stroke-width="2.6"/>`
      + inked(`M-2 -70H${w + 2}V-48H-2Z`, '#1D1550', 3.4) + `<rect x="2" y="-66" width="${w - 4}" height="14" rx="4" fill="none" stroke="${tone}" stroke-width="2.6"/>` + written(word, w / 2, -53.6, 13.5);
  },
};

/** What stands on a flat roof. */
const ROOFS = [
  w => inked(`M${n(w * 0.58)} -8H${n(w * 0.86)}V-26Q${n(w * 0.72)} -34 ${n(w * 0.58)} -26Z`, '#8E97C8', 3) + line(`M${n(w * 0.62)} -8V0M${n(w * 0.82)} -8V0`, 3.2) + path(`M${n(w * 0.78)} -9V-27Q${n(w * 0.84)} -26 ${n(w * 0.86)} -25V-9Z`, '#6A73A8'),
  w => line(`M${n(w * 0.24)} 0V-32M${n(w * 0.16)} -26H${n(w * 0.32)}M${n(w * 0.18)} -18H${n(w * 0.3)}`, 3) + circle(w * 0.24, -34, 3.4, '#FF5F5F', ` stroke="${INK}" stroke-width="2.4"`) + inked(`M${n(w * 0.62)} 0V-13H${n(w * 0.84)}V0Z`, '#A6ADD6', 2.8) + circle(w * 0.73, -6.5, 4, '#6A73A8', ` stroke="${INK}" stroke-width="2"`),
  w => inked(`M${n(w * 0.12)} 0V-14H${n(w * 0.36)}V0Z`, '#A6ADD6', 2.8) + circle(w * 0.24, -7, 4.2, '#6A73A8', ` stroke="${INK}" stroke-width="2"`) + line(`M${n(w * 0.56)} 0V-9H${n(w * 0.94)}V0M${n(w * 0.68)} -9V0M${n(w * 0.81)} -9V0`, 2.6),
];

/** A building with a shop below and lit rooms above. */
export function building({ w, h, wall, front, word, tone, shade, side, neon, roof }, seed) {
  const [colour, dark, light] = WALLS[wall];
  const roll = dice(seed);
  const floors = Math.max(1, Math.floor((h - 78) / 31));
  const cols = Math.max(2, Math.floor((w - (side ? 34 : 14)) / 27));
  const from = side ? 31 : 9;
  const step = (w - from - 9) / cols;
  return g(0, -h, 1, ROOFS[roof % ROOFS.length](w))
    + inked(`M0 0V${-h}H${w}V0Z`, colour, 3.6) + rect(w - 13, -h + 2, 11, h - 4, dark)
    + inked(`M-4 ${-h - 3}H${w + 4}V${-h + 6}H-4Z`, light, 3.2)
    + range(floors, r => range(cols, i => {
      const x = from + (i + 0.5) * step - 8.5;
      const y = -h + 17 + r * ((h - 88) / floors);
      const on = roll();
      return rect(x, y, 17, 17, on < 0.52 ? '#FFDC7C' : on < 0.66 ? '#A9ECFF' : dark, 2, ` stroke="${INK}" stroke-width="2.6"`) + (on < 0.52 ? path(`M${n(x + 1.4)} ${n(y + 1.4)}h5v14.2h-5Z`, '#FFF1C4') : '') + line(`M${n(x - 2)} ${n(y + 19.5)}h21`, 2.6, light);
    }))
    + FRONTS[front](w, word, tone, shade) + (side ? upright(-8, -h + 16, side, NEON[neon], 17) : '');
}

/** The shops of the streets, in the order they come. */
const SHOPS = [
  { wall: 'navy', front: 'curtain', word: 'そば', tone: '#E8352E', shade: '#B81F22', side: 'ラーメン', neon: 'gold' },
  { wall: 'slate', front: 'always', word: '24時間' },
  { wall: 'rose', front: 'coffee', word: 'カフェ', tone: '#1E9E77' },
  { wall: 'brick', front: 'tavern', word: 'おでん', side: '居酒屋', neon: 'orange' },
  { wall: 'plum', front: 'neon', word: 'カラオケ', tone: NEON.pink, side: '歌', neon: 'pink' },
  { wall: 'teal', front: 'curtain', word: '本屋', tone: '#2C6BD6', shade: '#1F4FA6' },
  { wall: 'navy', front: 'coffee', word: 'パン', tone: '#E8862E', side: 'パン屋', neon: 'green' },
  { wall: 'slate', front: 'neon', word: 'ゲーム', tone: NEON.blue, side: '遊', neon: 'blue' },
  { wall: 'rose', front: 'curtain', word: '花屋', tone: '#1E9E77', shade: '#157558', side: '花', neon: 'pink' },
  { wall: 'plum', front: 'tavern', word: 'すし', side: '寿司', neon: 'blue' },
  { wall: 'teal', front: 'always', word: '薬' },
  { wall: 'brick', front: 'curtain', word: '銭湯', tone: '#3A5AB4', shade: '#294286', side: 'ゆ', neon: 'blue' },
];

/** A row of shops from `from` to `to`, their feet on y; `free` says where the street has room. */
export function street(from, to, y, k, seed, free) {
  const roll = dice(seed);
  let out = '';
  let lights = '';
  let x = from;
  for (let i = seed * 5; x < to; i++) {
    const shop = SHOPS[i % SHOPS.length];
    const w = Math.round((shop.front === 'always' ? 128 : 104) + roll() * 30);
    const h = Math.round(128 + roll() * 66);
    const wide = w * k;
    if (free({ x0: x - 10 * k, x1: x + wide + 6 * k, y0: y - 122 * k, y1: y + 6 })) {
      out += g(x, y, k, building({ ...shop, w, h, roof: i }, seed + i));
      lights += `<ellipse cx="${n(x + wide / 2)}" cy="${n(y + 7 * k)}" rx="${n(wide * 0.52)}" ry="${n(11 * k)}" fill="${shop.front === 'neon' ? shop.tone : shop.front === 'always' ? '#CFF6FF' : '#FFD07A'}" opacity=".3"/>`;
      x += wide + (roll() < 0.24 ? 34 + roll() * 30 : 9) * k;
    } else x += 12 * k;
  }
  return { out, lights };
}

/** The towers far behind, without a line: only their shape against the night and a few lit rooms. */
export function skyline(from, to, y, high, seed) {
  const roll = dice(seed);
  const row = (tone, lit, tall, step) => {
    let out = '';
    for (let x = from + roll() * 30; x < to;) {
      const w = step * (0.7 + roll() * 0.7);
      const h = high * tall * (0.5 + roll() * 0.5);
      out += rect(x, y - h, w, h, tone, 3) + (roll() < 0.3 ? rect(x + w * 0.44, y - h - 13, 3, 14, tone) : '');
      for (let r = y - h + 12; r < y - 50; r += 17) for (let i = x + 9; i < x + w - 9; i += 15) if (roll() < 0.3) out += rect(i, r, 6.5, 8, lit, 1);
      x += w + (roll() < 0.3 ? 26 : 5);
    }
    return out;
  };
  return row('#352D7E', '#5D54B4', 1, 74) + row('#3E3590', '#8B7CE0', 0.76, 58);
}

/** A canal between two streets: the signs shake in it. `over` is the parapet where the road crosses. */
export function canal(from, to, y, k, seed) {
  const roll = dice(seed);
  const deep = 62 * k;
  const w = to - from;
  const tones = Object.values(NEON);
  let mirror = '';
  for (let x = from + 30; x < to; x += (34 + roll() * 60) * k) {
    const tone = tones[Math.floor(roll() * tones.length)];
    const wide = (20 + roll() * 26) * k;
    mirror += range(4, i => rect(x + (i % 2 ? 5 : 0) * k + roll() * 5 - (wide * i * 0.12) / 2, y + (17 + i * 10.5) * k, wide * (1 + i * 0.12), 4.4 * k, tone, 2.2 * k, ` opacity="${n(0.72 - i * 0.15)}"`));
  }
  return inked(`M${n(from)} ${n(y)}H${n(to)}V${n(y + deep)}H${n(from)}Z`, '#1C2F7E', 3.8) + rect(from, y + 2, w, 11 * k, '#13225F') + mirror
    // Its walls: a coping of pale stone on each side, and the rail with its lamps.
    + inked(`M${n(from)} ${n(y - 9 * k)}H${n(to)}V${n(y + 3 * k)}H${n(from)}Z`, '#8C84DA', 3.4) + line(range(Math.floor(w / (46 * k)), i => `M${n(from + i * 46 * k)} ${n(y - 7 * k)}v${n(8 * k)}`), 2.2, '#6258B0')
    + inked(`M${n(from)} ${n(y + deep - 4 * k)}H${n(to)}V${n(y + deep + 12 * k)}H${n(from)}Z`, '#7B72CC', 3.4) + line(range(Math.floor(w / (46 * k)), i => `M${n(from + 20 + i * 46 * k)} ${n(y + deep - 2 * k)}v${n(12 * k)}`), 2.2, '#5A50A6');
}

/* ---------- what stands on the pavement ---------- */
/** A street tree with a string of lights. */
export const litTree = (c, tones = ['#2E8F6B', '#1F6E55', '#4FB588']) => inked('M-5 0C-4 -16 -4 -28 -5 -44H6C4 -28 5 -14 8 0Z', '#6B4630', 3.6)
  + crown([puff(0, -78, 34, 30, 9, 0.14), puff(-20, -62, 22, 18, 7, 0.14, 1), puff(21, -64, 22, 18, 7, 0.14, 2)], tones[0], 3.6, path(puff(16, -58, 30, 18, 8, 0.12, 2), tones[1]) + path(puff(-10, -94, 18, 9, 7, 0.14, 1), tones[2]))
  + [[-24, -66], [-8, -58], [10, -56], [26, -64], [-16, -86], [2, -78], [18, -84], [-2, -100]].map(([x, y], i) => circle(x, y, 3.6, ['#FFE48A', '#FF9CCB', '#A9ECFF'][i % 3], ` stroke="${INK}" stroke-width="1.8"`)).join('')
  + inked('M-15 2V-9H16V2Z', '#8C84DA', 3);
/** A lamp and the circle of light under it. */
export const lamp = () => `<ellipse cx="14" cy="0" rx="46" ry="11" fill="#FFE48A" opacity=".2"/><path d="M4 -104L-22 -2H50L26 -104Z" fill="#FFE48A" opacity=".13"/>` + line('M-12 0V-108Q-12 -120 4 -120', 8) + line('M-12 0V-108Q-12 -120 4 -120', 3.8, '#A79EEB') + inked('M2 -124H28L34 -106H-4Z', '#FFE48A', 3) + inked('M-20 1V-9H-4V1Z', '#6A60B8', 3);
export const bicycle = () => line('M-24 -14L-10 -14L4 -36L-14 -36ZM4 -36L22 -14M-10 -14L-18 -42M4 -36L8 -46H16M-24 -44H-12', 4.6) + line('M-24 -14L-10 -14L4 -36L-14 -36ZM4 -36L22 -14', 2, '#FF7A5C') + [-24, 22].map(x => `<circle cx="${x}" cy="-14" r="13" fill="none" stroke="${INK}" stroke-width="4.4"/><circle cx="${x}" cy="-14" r="8" fill="none" stroke="#C9C2F5" stroke-width="1.8"/>`).join('') + inked('M8 -44H26V-32H8Z', '#E7AE6C', 2.6);
export const board = () => inked('M-17 0L-13 -46H13L17 0H10L9 -8H-9L-10 0Z', '#8A5232', 3) + inked('M-10 -40H10L11 -13H-11Z', '#234F45', 2.6) + line('M-5 -32H6M-5 -26H3M-5 -20H5', 2.2, '#EAFBFF');
export const planter = () => inked('M-28 0L-31 -17H31L28 0Z', '#8C84DA', 3) + path('M16 -2L18 -15H29L27 -2Z', '#6A60B8') + [[-18, '#FF9CCB'], [0, '#FFE48A'], [18, '#FF9CCB']].map(([x, tone]) => inked(puff(x, -25, 12, 10, 7, 0.16, x), '#3FAE6B', 2.8) + circle(x - 4, -28, 3.2, tone) + circle(x + 4, -23, 3.2, tone)).join('');
/** A bench under the lights, with the cat of the street on it. */
export const bench = cat => line('M-36 0V-22M36 0V-22', 6) + inked('M-44 -26H44V-18H-44Z', '#C98545', 3) + inked('M-44 -44H44V-35H-44Z', '#C98545', 3) + line('M-36 -35V-26M36 -35V-26', 5) + g(-8, -26, 0.74, cat);
/** What is left of the rain, with a sign in it. */
export const puddle = tone => `<ellipse cy="-10" rx="52" ry="10" fill="#4A3FA0"/><ellipse cx="-4" cy="-11" rx="34" ry="5.6" fill="${tone}" opacity=".55"/><ellipse cx="-10" cy="-12" rx="15" ry="2.4" fill="#fff" opacity=".6"/>`;
export { NEON };
