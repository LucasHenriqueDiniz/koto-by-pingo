import { expect, it } from 'vitest';
import { reducer } from './use-toast';

it('a toast that never expires is not pushed out by the next one', () => {
  const add = (toasts: Parameters<typeof reducer>[0]['toasts'], id: string, duration?: number) =>
    reducer({ toasts }, { type: 'ADD_TOAST', toast: { id, duration } }).toasts;

  const pinned = add([], 'not-saved', Infinity);
  const later = add(add(pinned, 'no-voice', 8000), 'no-voice-again', 8000);
  expect(later.map(t => t.id)).toEqual(['no-voice-again', 'not-saved']);
});
