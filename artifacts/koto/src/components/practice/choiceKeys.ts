/** The letter on each option, which is also the key that picks it. */
export const KEYS = ['A', 'B', 'C', 'D', 'E', 'F'];

type KeyPress = Pick<KeyboardEvent, 'key' | 'repeat' | 'defaultPrevented' | 'altKey' | 'ctrlKey' | 'metaKey'>;

/** The option a key press picks: A to F, or 1 upwards. */
export function choiceForKey<Choice>(event: KeyPress, choices: readonly Choice[]): Choice | undefined {
  // A key held down repeats: where an answer goes straight to the next question, it would answer them all.
  if (event.repeat || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return undefined;
  const key = event.key.toUpperCase();
  const index = /^[1-9]$/.test(key) ? Number(key) - 1 : KEYS.indexOf(key);
  return index >= 0 ? choices[index] : undefined;
}
