/** Where everything on a stretch of the path is: x in hundredths of the width, y in pixels from the top of the ground. */
export interface RoadPoint {
  x: number;
  y: number;
}

export interface Road {
  steps: RoadPoint[];
  gate: RoadPoint;
  height: number;
  /** Trees and houses, each in a gap the road leaves. */
  sides: RoadPoint[];
  /** One curve per stretch: from the entrance to the first step, between steps, and to the gate. */
  stretches: string[];
}

const NARROW = { left: 25, right: 75, first: 96, pitch: 158, extraBefore: 92, extraAfter: 30, gate: 190 };
const WIDE = { columns: [13, 37.6, 62.3, 87], first: 170, pitch: 262, extraBefore: 74, extraAfter: 26, gate: 296 };

const n = (value: number) => Math.round(value * 10) / 10;

/** From one point straight down into the next: an S. */
const down = (a: RoadPoint, b: RoadPoint) => {
  const half = (b.y - a.y) * 0.56;
  return `M${n(a.x)} ${n(a.y)}C${n(a.x)} ${n(a.y + half)} ${n(b.x)} ${n(b.y - half)} ${n(b.x)} ${n(b.y)}`;
};

/** A phone's road: from one side to the other, with the step's name on the free half. */
export function narrowRoad(count: number, currentIndex: number): Road {
  const steps: RoadPoint[] = [];
  let y = NARROW.first;
  for (let i = 0; i < count; i++) {
    if (i > 0) y += NARROW.pitch;
    if (i === currentIndex) y += NARROW.extraBefore;
    if (i === currentIndex + 1 && i > 0 && currentIndex >= 0) y += NARROW.extraAfter;
    steps.push({ x: i % 2 ? NARROW.right : NARROW.left, y });
  }
  const last = steps[steps.length - 1];
  const gate = { x: 50, y: last.y + NARROW.gate + (currentIndex === count - 1 ? NARROW.extraAfter : 0) };
  const stops = [{ x: 50, y: -30 }, ...steps, gate];
  return {
    steps,
    gate,
    height: gate.y + 84,
    sides: steps.slice(0, -1).map((step, i) => ({ x: step.x < 50 ? 90 : 10, y: n((step.y + steps[i + 1].y) / 2 - 2) })).filter((_, i) => i !== currentIndex - 1),
    stretches: stops.slice(1).map((stop, i) => down(stops[i], stop)),
  };
}

/** Lines a name takes under its step on a computer, about 27 characters each; two fit in the pitch as it is. */
const linesOver = (length: number) => Math.max(0, Math.ceil((length + 6) / 27) - 2);

/** A computer's road: four steps to the right, a bend, four to the left. A row with long names gets more room under it. */
export function wideRoad(names: string[], currentIndex: number): Road {
  const count = names.length;
  const { columns } = WIDE;
  const steps: RoadPoint[] = [];
  const sides: RoadPoint[] = [];
  let y = WIDE.first;
  for (let i = 0; i < count; i++) {
    const row = Math.floor(i / columns.length);
    const place = i % columns.length;
    if (place === 0) {
      if (i > 0) y += WIDE.pitch + Math.max(...names.slice(i - columns.length, i).map(name => linesOver(name.length))) * 20;
      if (currentIndex >= i && currentIndex < i + columns.length) y += WIDE.extraBefore;
      if (currentIndex >= 0 && i > currentIndex && i - columns.length <= currentIndex) y += WIDE.extraAfter;
    }
    steps.push({ x: columns[row % 2 ? columns.length - 1 - place : place], y: y + (place % 2 ? 14 : -8) });
    if (place > 0) sides.push({ x: (steps[i].x + steps[i - 1].x) / 2, y: y - 20 });
  }
  const last = steps[steps.length - 1];
  const lastRow = Math.floor((count - 1) / columns.length);
  const forward = lastRow % 2 === 0;
  const onRow = ((count - 1) % columns.length) + 1;
  // The gate is on the same row when there is room for it, else under the bend.
  const far = onRow === columns.length - 1 ? 86.5 : 80;
  const gate = onRow < columns.length ? { x: forward ? far : 100 - far, y: last.y + 4 } : { x: 50, y: last.y + WIDE.gate };
  const between = (a: RoadPoint, b: RoadPoint): string => {
    if (Math.abs(a.y - b.y) < 60) {
      const third = (b.x - a.x) / 2;
      return `M${n(a.x)} ${n(a.y)}C${n(a.x + third)} ${n(a.y + 16)} ${n(b.x - third)} ${n(b.y - 16)} ${n(b.x)} ${n(b.y)}`;
    }
    const out = a.x > 50 ? 1 : -1;
    // Out past the step, round and back in on the row below.
    const reach = Math.abs(a.x - b.x) < 5 ? 15.5 : 11;
    return `M${n(a.x)} ${n(a.y)}C${n(a.x + out * reach)} ${n(a.y)} ${n(b.x + out * reach)} ${n(b.y)} ${n(b.x)} ${n(b.y)}`;
  };
  const entrance = { x: 50, y: -30 };
  return {
    steps,
    gate,
    height: gate.y + 130 + (onRow < columns.length ? Math.max(...names.slice(-onRow).map(name => linesOver(name.length))) * 20 : 0),
    sides: sides.filter(side => Math.abs(side.x - (steps[currentIndex]?.x ?? -99)) > 14 || Math.abs(side.y - (steps[currentIndex]?.y ?? -999)) > 90),
    stretches: [
      `M${entrance.x} ${entrance.y}C50 ${n(steps[0].y * 0.62)} ${n(steps[0].x - 13)} ${n(steps[0].y * 0.3)} ${n(steps[0].x)} ${n(steps[0].y)}`,
      ...steps.slice(1).map((step, i) => between(steps[i], step)),
      between(last, gate),
    ],
  };
}
