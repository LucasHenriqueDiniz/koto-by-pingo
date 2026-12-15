/** The family's five colours (docs/claude/brand.md), set on an element with `data-tone`. */
export type Tone = 'red' | 'sky' | 'green' | 'beak' | 'grape';

/** The tone of an accuracy: green from 75%, beak from 50%, red below. */
export function accuracyTone(accuracy: number): Tone {
  if (accuracy >= 75) return 'green';
  if (accuracy >= 50) return 'beak';
  return 'red';
}
