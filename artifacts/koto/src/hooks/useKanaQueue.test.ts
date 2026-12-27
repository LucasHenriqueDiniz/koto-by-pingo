import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getSessions } from '../services/progress/progress.local';
import { FakeStorage } from '../test/fakeStorage';
import { useKanaQueue } from './useKanaQueue';

type Queue = ReturnType<typeof useKanaQueue<string>>;

/** Runs the hook in one server render, which needs no DOM. The numbers on screen do not update there; what it stores does. */
function mountQueue(module?: 'kanji'): Queue {
  let queue: Queue | undefined;
  function Drill() {
    queue = useKanaQueue(['あ', 'い', 'う'], module);
    return null;
  }
  renderToString(createElement(Drill));
  return queue!;
}

function answer(queue: Queue, results: boolean[]) {
  for (const correct of results) {
    vi.advanceTimersByTime(2_000);
    queue.registerResult(correct);
  }
}

const stored = () => getSessions().map(({ module, itemsCount, correctCount }) => ({ module, itemsCount, correctCount }));

beforeEach(() => {
  vi.stubGlobal('localStorage', new FakeStorage());
  vi.useFakeTimers({ now: new Date('2026-12-22T10:00:00-03:00') });
});

describe('the session of a drill', () => {
  it('is one row with its ten answers, saved without waiting for the way out', () => {
    answer(mountQueue(), [true, true, false, true, true, true, false, true, true, true]);
    expect(stored()).toEqual([{ module: 'kana', itemsCount: 10, correctCount: 8 }]);
    expect(getSessions()[0]).toMatchObject({ startedAt: '2026-12-22T13:00:00.000Z', endedAt: '2026-12-22T13:00:20.000Z' });
  });

  it('is not there before the first answer', () => {
    mountQueue();
    expect(stored()).toEqual([]);
  });

  it('ends when the list changes, and the next one starts from zero', () => {
    const queue = mountQueue();
    answer(queue, [true, false, true, true]);
    queue.reset(['ア', 'イ']);
    answer(queue, [false, true]);
    expect(stored()).toEqual([
      { module: 'kana', itemsCount: 4, correctCount: 3 },
      { module: 'kana', itemsCount: 2, correctCount: 1 },
    ]);
  });

  it('says it is a kanji drill', () => {
    answer(mountQueue('kanji'), [true, true]);
    expect(stored()).toEqual([{ module: 'kanji', itemsCount: 2, correctCount: 2 }]);
  });
});
