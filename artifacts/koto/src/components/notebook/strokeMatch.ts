/** Comparing a stroke drawn by hand with KanjiVG's, on its 109 × 109 square. No DOM here, so tests can run it. */
export type Point = readonly [number, number];

/** Why a stroke was not accepted; the catalogue has a line for each (`kana.board.misses`). */
export type StrokeMiss = 'tooShort' | 'backwards' | 'wrongStart' | 'unfinished' | 'offPath';

export type StrokeMatch = { miss: StrokeMiss } | { points: Point[] };

/** How many points a stroke is compared by, spread evenly along it. */
export const SAMPLES = 36;

const distance = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);

export const lengthOf = (points: readonly Point[]) =>
  points.reduce((sum, point, i) => (i ? sum + distance(point, points[i - 1]) : 0), 0);

export const toPath = (points: readonly Point[]) =>
  `M${points.map(([x, y]) => `${Math.round(x * 10) / 10} ${Math.round(y * 10) / 10}`).join('L')}`;

/** The same line as `count` points at even distances. */
export function resample(points: readonly Point[], count: number): Point[] {
  const total = lengthOf(points);
  const result: Point[] = [points[0]];
  let walked = 0;
  let next = 1;
  for (let i = 1; i < points.length; i++) {
    const from = points[i - 1];
    const to = points[i];
    const step = distance(from, to);
    while (next < count - 1 && walked + step >= (total * next) / (count - 1)) {
      const t = ((total * next) / (count - 1) - walked) / (step || 1);
      result.push([from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t]);
      next++;
    }
    walked += step;
  }
  while (result.length < count) result.push(points[points.length - 1]);
  return result;
}

/**
 * Whether the drawn line is the model's stroke: where it starts, which way it goes, where it ends and how far it
 * strays. A finger is not a brush, so the tolerance is wide, and wider when there is no model to follow.
 */
export function matchStroke(drawn: readonly Point[], model: readonly Point[], fromMemory: boolean): StrokeMatch {
  const modelLength = lengthOf(model);
  const drawnLength = lengthOf(drawn);
  const tolerance = 14 + Math.min(8, modelLength * 0.06) + (fromMemory ? 6 : 0);
  if (drawnLength < Math.min(5, modelLength * 0.3)) return { miss: 'tooShort' };

  const points = resample(drawn, model.length);
  const last = model.length - 1;
  const start = distance(points[0], model[0]);
  const end = distance(points[last], model[last]);
  const opposite =
    (points[last][0] - points[0][0]) * (model[last][0] - model[0][0]) +
      (points[last][1] - points[0][1]) * (model[last][1] - model[0][1]) < 0;
  if (opposite && distance(points[0], model[last]) < tolerance + 8 && distance(points[last], model[0]) < tolerance + 8) {
    return { miss: 'backwards' };
  }
  if (start > tolerance + 6) return { miss: 'wrongStart' };
  if (drawnLength < modelLength * 0.55) return { miss: 'unfinished' };
  const stray = points.reduce((sum, point, i) => sum + distance(point, model[i]), 0) / model.length;
  if (end > tolerance + 8 || drawnLength > modelLength * 2.2 + 22 || stray > tolerance) return { miss: 'offPath' };
  return { points };
}
