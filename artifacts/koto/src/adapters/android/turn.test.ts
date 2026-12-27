import { describe, expect, it } from 'vitest';
import { createTurn } from './turn';

const settled = async (promise: Promise<void>) => {
  let done = false;
  void promise.then(() => (done = true));
  await new Promise(resolve => setTimeout(resolve, 0));
  return done;
};

describe('the turn to cover the screen', () => {
  it('is not given before the app says where it is', async () => {
    expect(await settled(createTurn().whenOpen())).toBe(false);
  });

  it('waits for the end of a drill, and comes once', async () => {
    const turn = createTurn();
    turn.set(false);
    const form = turn.whenOpen();
    expect(await settled(form)).toBe(false);
    turn.set(true);
    expect(await settled(form)).toBe(true);
    turn.set(false);
    expect(await settled(turn.whenOpen())).toBe(false);
  });

  it('is given at once outside a drill', async () => {
    const turn = createTurn();
    turn.set(true);
    expect(await settled(turn.whenOpen())).toBe(true);
  });
});
