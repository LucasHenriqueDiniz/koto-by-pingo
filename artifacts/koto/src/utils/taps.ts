/** Two taps closer than this are one gesture: a double tap, not a second choice. */
export const DOUBLE_TAP_MS = 400;

/**
 * Whether a tap comes too soon after `since`, both read from `performance.now()`. Not `Date.now()`: a device
 * whose clock is set back would keep the button locked.
 */
export function isSecondTap(since: number, now = performance.now()): boolean {
  return now - since < DOUBLE_TAP_MS;
}

/** How far from the first tap the second one of a double tap can land, in CSS pixels. */
const SAME_SPOT_PX = 40;

/** A click, as far as telling a double tap goes. */
export interface Press {
  x: number;
  y: number;
  /** When it was made, not when the page got to it: a slow phone may take longer than a double tap to draw. */
  at: number;
  byKey: boolean;
  /** What it pressed. */
  button: unknown;
}

/**
 * Whether `second` is the other half of the gesture of `first`: right after it, at the same spot or by the same key, but
 * on something that was not there before. On the same button it is a choice made twice, as in going fast through a list.
 */
export function isSameGesture(first: Press, second: Press): boolean {
  if (first.button === second.button || first.byKey !== second.byKey || second.at - first.at >= DOUBLE_TAP_MS) return false;
  return first.byKey || Math.hypot(second.x - first.x, second.y - first.y) < SAME_SPOT_PX;
}

let held: Press | null = null;

function pressOf(event: MouseEvent): Press {
  const button = event.target instanceof Element ? event.target.closest('button, a') : null;
  // `detail` is 0 when a key made the click.
  return { x: event.clientX, y: event.clientY, at: event.timeStamp, byKey: event.detail === 0, button };
}

function dropSecond(event: MouseEvent): void {
  if (!held || !isSameGesture(held, pressOf(event))) return;
  event.preventDefault();
  event.stopImmediatePropagation();
}

/**
 * Call it with a click that changes what is under the finger: the second half of a double tap then does nothing,
 * whatever came up there. It listens on the window, since the click may take its own button, or the whole drill, away.
 */
export function holdSecondTap(event: MouseEvent): void {
  const press = pressOf(event);
  // A finger that missed the buttons changed nothing, and its next tap is the one that counts.
  if (!press.button) return;
  held = press;
  // The same function is only added once.
  window.addEventListener('click', dropSecond, { capture: true });
}
