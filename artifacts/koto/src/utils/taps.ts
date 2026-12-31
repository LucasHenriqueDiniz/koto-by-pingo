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

/** What a click says of where it came from. `detail` is 0 when a key made it. */
export type Click = Pick<MouseEvent, 'clientX' | 'clientY' | 'detail'>;

/**
 * Whether `second` is the other half of the gesture of `first`, `elapsed` ms later: a tap at the same spot, or a key
 * pressed again on the buttons of the bar (`inBar`), which take the focus from one another.
 */
export function isSameGesture(first: Click, second: Click, elapsed: number, inBar: boolean): boolean {
  if (elapsed >= DOUBLE_TAP_MS) return false;
  if (first.detail === 0 || second.detail === 0) return first.detail === second.detail && inBar;
  return Math.hypot(second.clientX - first.clientX, second.clientY - first.clientY) < SAME_SPOT_PX;
}

let held: { click: Click; at: number } | null = null;

function dropSecond(event: MouseEvent): void {
  if (!held) return;
  const inBar = event.target instanceof Element && event.target.closest('.pg-answer-actions') !== null;
  if (!isSameGesture(held.click, event, performance.now() - held.at, inBar)) return;
  event.preventDefault();
  event.stopImmediatePropagation();
}

/**
 * Call it with a click that changes what is under the finger: the second half of a double tap then does nothing,
 * whatever came up there. It listens on the window, since the click may take its own button, or the whole drill, away.
 */
export function holdSecondTap({ clientX, clientY, detail }: Click): void {
  held = { click: { clientX, clientY, detail }, at: performance.now() };
  // The same function is only added once.
  window.addEventListener('click', dropSecond, { capture: true });
}
