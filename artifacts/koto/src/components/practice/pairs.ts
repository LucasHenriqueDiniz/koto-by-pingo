/** A tile of a matching board, as far as the rules care: a wrong pair stays `wrong` for a moment. */
interface Tile {
  state: string;
}

/** Whether a wrong pair is still marked. Until it is gone, a tap counts for nothing. */
export const isShowingMiss = (column: readonly Tile[]) => column.some(tile => tile.state === 'wrong');

/** Whether a tap on the right column makes a pair (true), misses (false) or does not count (null). */
export function judgePair<T extends Tile>(selectedLeft: string | null, rightId: string, right: readonly T[], idOf: (tile: T) => string): boolean | null {
  if (selectedLeft === null || isShowingMiss(right)) return null;
  const tile = right.find(t => idOf(t) === rightId);
  if (!tile || tile.state === 'correct') return null;
  return selectedLeft === rightId;
}
