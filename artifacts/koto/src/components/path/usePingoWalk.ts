import { useEffect, useRef, useState } from 'react';
import { wantsStillness } from '@/components/scene/travel';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { WIDE, type Views } from './scenes';

interface Walk {
  /** The roads, cut at each stop: stretch 0 arrives at stop 0, stretch 1 goes from it to stop 1. */
  roads: Views<string[]>;
  /** The stop where Pingo has to be; undefined when he is somewhere else. */
  to: number | undefined;
  /** What to remember for that stop, and the stop a remembered name stands for (-1 is the way in; undefined, not here). */
  nameOf: (stop: number) => string;
  stopOf: (name: string) => number | undefined;
  /** The page goes along with him. */
  follow?: boolean;
}

/**
 * Pingo walks from where the learner last saw him to the step of now, along the road, lighting it. `path_pingo` keeps
 * where he was last seen. Any touch, key or turn of the wheel takes him straight there, and he does not walk for
 * whoever asks for less motion.
 */
export function usePingoWalk({ roads, to, nameOf, stopOf, follow }: Walk) {
  const pingo = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useLocalStorage('path_pingo', '');
  const [from] = useState(() => {
    const stop = to === undefined || seen === '' ? undefined : stopOf(seen);
    return stop !== undefined && to !== undefined && stop < to ? stop : undefined;
  });
  const [walking, setWalking] = useState(from !== undefined);

  useEffect(() => {
    if (to !== undefined && stopOf(seen) !== to) setSeen(nameOf(to));
    // Written only when he moves: the map says less than the page of a level, and must not take its place.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [to]);

  useEffect(() => {
    const el = pingo.current;
    if (from === undefined || to === undefined || !el || wantsStillness()) {
      setWalking(false);
      return;
    }
    const view = window.matchMedia(WIDE).matches ? 'wide' : 'narrow';
    const rail = el.parentElement!;
    const unit = () => rail.clientWidth / (view === 'wide' ? 1366 : 390);
    const paths = roads[view].slice(from + 1, to + 1).map(d => {
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', d);
      return path;
    });
    const lit = [...rail.querySelectorAll<SVGPathElement>(`[data-view="${view}"] [data-lit]`)].slice(from + 1, to + 1);
    const lengths = paths.map(path => path.getTotalLength());
    const whole = lengths.reduce((sum, length) => sum + length, 0);
    const time = Math.min(2600, 900 + whole * (view === 'wide' ? 1.5 : 3));
    let frame = 0;
    let began = 0;

    const stand = (done: number) => {
      let left = done * whole;
      let i = 0;
      while (i < paths.length - 1 && left > lengths[i]) left -= lengths[i++];
      const at = paths[i].getPointAtLength(left);
      const ahead = paths[i].getPointAtLength(Math.min(lengths[i], left + 4));
      el.style.setProperty('--x', at.x.toFixed(1));
      el.style.setProperty('--y', at.y.toFixed(1));
      el.dataset.facing = ahead.x < at.x - 0.4 ? 'left' : 'right';
      lit.forEach((path, k) => { path.style.strokeDashoffset = String(k < i ? 0 : k > i ? 1 : 1 - left / lengths[i]); });
      if (follow) window.scrollTo(0, window.scrollY + rail.getBoundingClientRect().top + at.y * unit() - window.innerHeight * 0.52);
    };
    const end = () => {
      cancelAnimationFrame(frame);
      stop();
      lit.forEach(path => path.style.removeProperty('stroke-dashoffset'));
      setWalking(false);
    };
    const step = (now: number) => {
      began ||= now;
      const t = Math.min(1, Math.max(0, now - began - 350) / time);
      stand(t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
      if (t < 1) frame = requestAnimationFrame(step);
      else end();
    };
    const events = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const;
    const stop = () => events.forEach(name => window.removeEventListener(name, end));
    events.forEach(name => window.addEventListener(name, end, { passive: true }));
    stand(0);
    frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      stop();
    };
    // The walk happens once, on arriving at the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { pingo, walking, walked: from !== undefined };
}
