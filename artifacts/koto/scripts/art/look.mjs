/** To look at a level's ground while drawing it, with a card where each step goes: node scripts/art/look.mjs <out.html> <place> <wide|narrow> [night] */
import { writeFileSync } from 'node:fs';
import { DAY, NIGHT } from './palette.mjs';
import { VIEWS, layout, trip } from './trip.mjs';
import { LANTERNS } from './trail.mjs';

const [out, place, view, night] = process.argv.slice(2);
const c = night ? NIGHT : DAY;
const { picture, spots } = trip(place, view, c, Boolean(night));
const plan = layout(place, view);
const { core, total, lamp } = VIEWS[view];
const data = body => `data:image/svg+xml;base64,${Buffer.from(body).toString('base64')}`;
const lamps = [LANTERNS[place](c, true), LANTERNS[place](c, false)].map(data);
writeFileSync(out, `<!doctype html><meta charset="utf-8"><style>body{margin:0;width:${core}px;height:${spots.h}px;position:relative;overflow:hidden;font:700 14px system-ui}*{position:absolute}</style><img src="${data(picture)}" style="left:${-(total - core) / 2}px;top:0">`
  + plan.stops.map((s, i) => `<img src="${lamps[i < 4 ? 0 : 1]}" style="left:${s.x - lamp[0] / 2}px;top:${s.y - lamp[1] - 6}px;width:${lamp[0]}px">`).join('')
  + plan.names.map((b, i) => `<div style="left:${b.x0}px;top:${b.y0}px;width:${b.x1 - b.x0 - 6}px;height:${b.y1 - b.y0 - 6}px;border:3px solid #141829;border-radius:14px;background:#fffdf6">${i + 1}</div>`).join('')
  + `<div style="left:${plan.gate.x - 135}px;top:${plan.gate.y - 180}px;width:270px;height:180px;border:3px dashed #d00"></div>`);
console.log(place, view, spots.h, (picture.length / 1024).toFixed(0), 'KB');
