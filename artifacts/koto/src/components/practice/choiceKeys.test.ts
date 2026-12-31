import { describe, expect, it } from 'vitest';
import { choiceForKey } from './choiceKeys';

const choices = ['first', 'second', 'third', 'fourth'];
const press = (key: string, more: Partial<Parameters<typeof choiceForKey>[0]> = {}) =>
  choiceForKey({ key, repeat: false, defaultPrevented: false, altKey: false, ctrlKey: false, metaKey: false, ...more }, choices);

describe('the keys that pick an option', () => {
  it('are A to D, in either case, and 1 to 4', () => {
    for (const keys of [['A', 'B', 'C', 'D'], ['a', 'b', 'c', 'd'], ['1', '2', '3', '4']]) {
      expect(keys.map(key => press(key))).toEqual(choices);
    }
  });

  it('pick nothing where there is no option', () => {
    for (const key of ['E', '5', '0', 'Z', 'Enter', ' ']) expect(press(key)).toBeUndefined();
  });

  it('leave a shortcut, or a key somebody else took, alone', () => {
    for (const taken of ['altKey', 'ctrlKey', 'metaKey', 'defaultPrevented'] as const) {
      expect(press('a', { [taken]: true })).toBeUndefined();
    }
  });

  it('pick once while held down', () => {
    expect(press('a', { repeat: true })).toBeUndefined();
  });
});
