/** Two taps closer than this are one gesture: a double tap, not a second choice. */
export const DOUBLE_TAP_MS = 400;

/**
 * Whether a tap comes too soon after `since`, both read from `performance.now()`. Not `Date.now()`: a device
 * whose clock is set back would keep the button locked.
 */
export function isSecondTap(since: number, now = performance.now()): boolean {
  return now - since < DOUBLE_TAP_MS;
}
