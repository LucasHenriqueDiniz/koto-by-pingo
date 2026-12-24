import type { PathLevelId } from '@/types/path';
import { PLACES, type Place } from './places';
import scenes from './scenes.json';

/** Where things stand on a drawing of `scripts/art`, in its own units: 1366 across on a computer, 390 on a phone. */
export interface Spots {
  /** Height of the drawing. */
  h: number;
  /** The foot of each step, in order. */
  steps: number[][];
  /** The road: to the first step, from each to the next, and to the gate. */
  road: string[];
}

export interface SceneSpots extends Spots {
  gate: number[];
  /** What moves by itself: [what, x, y], and how wide when each has its own size. */
  movers: [what: string, x: number, y: number, width?: number][];
}

export interface Views<T> {
  wide: T;
  narrow: T;
}

export const MAP = scenes.map as Views<Spots>;
export const sceneOf = (level: PathLevelId) => (scenes as unknown as Record<Place['art'], Views<SceneSpots>>)[PLACES[level].art];

/** The window from which the drawings for a computer are used (trip.css). */
export const WIDE = '(min-width: 1180px)';
export const NARROW = '(max-width: 1179.98px)';
