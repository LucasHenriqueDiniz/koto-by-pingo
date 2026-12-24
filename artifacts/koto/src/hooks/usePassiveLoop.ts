import { useEffect, useState, type RefObject } from 'react';
import { wantsStillness } from '../utils/motion';

interface PassiveLoopOptions {
  /** Milliseconds from one turn to the next. */
  period: number;
  /** Turns before it rests for good: a page left open does not keep moving. */
  turns?: number;
}

/**
 * The clock of a small animation nobody asked for: 0, then one more every `period`. It only runs while the
 * element is on screen and the tab in front, and never when the visitor asks for less motion.
 */
export function usePassiveLoop(ref: RefObject<Element | null>, { period, turns = 12 }: PassiveLoopOptions): number {
  const [turn, setTurn] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element || wantsStillness()) return;
    let timer = 0;
    const stop = () => window.clearInterval(timer);
    const watcher = new IntersectionObserver(([entry]) => {
      stop();
      if (!entry.isIntersecting) return;
      timer = window.setInterval(() => {
        if (document.hidden) return;
        setTurn(count => {
          if (count + 1 >= turns) stop();
          return Math.min(count + 1, turns);
        });
      }, period);
    });
    watcher.observe(element);
    return () => {
      stop();
      watcher.disconnect();
    };
  }, [ref, period, turns]);

  return turn;
}
