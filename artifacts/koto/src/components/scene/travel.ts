import { flushSync } from 'react-dom';
import type { AroundNavHandler } from 'wouter';

/** The places of the path, in the order they are visited: /trilha/<id>. */
const PLACES = ['nivel-0', 'nivel-1', 'n5', 'n4', 'n3', 'n2', 'n1'];
const placeIn = (path: string) => PLACES.indexOf(/\/trilha\/([a-z0-9-]+)$/.exec(path)?.[1] ?? '');
const isMap = (path: string) => /\/trilha$/.test(path);

type Trip = 'enter' | 'leave' | 'next' | 'previous';

/** How the page changes between two addresses of the path; every other pair changes at once. */
export function tripBetween(from: string, to: string): Trip | undefined {
  const a = placeIn(from);
  const b = placeIn(to);
  if (isMap(from) && b >= 0) return 'enter';
  if (a >= 0 && isMap(to)) return 'leave';
  if (a >= 0 && b >= 0 && a !== b) return b > a ? 'next' : 'previous';
  return undefined;
}

export const wantsStillness = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Wraps every navigation of the router. A new page opens at its top, which nothing else does for a link inside the app;
 * and between the map and a place, or a place and the next, the picture travels (trip.css). A touch or a key ends the
 * travel at once, and it never happens for whoever asks for less motion or in a browser without view transitions.
 */
export const travel: AroundNavHandler = (navigate, to, options) => {
  const target = to.split(/[?#]/)[0];
  const moved = target !== window.location.pathname;
  const go = () => {
    navigate(to, options);
    if (moved && !to.includes('#')) window.scrollTo(0, 0);
  };
  const trip = tripBetween(window.location.pathname, target);
  if (!trip || !document.startViewTransition || wantsStillness()) return go();

  const root = document.documentElement;
  // The one picture that both pages have: the landmark on the map and the view of the place.
  const place = PLACES[trip === 'leave' ? placeIn(window.location.pathname) : placeIn(target)];
  const mark = (on: boolean) => document.querySelector<HTMLElement>(`[data-mark="${place}"]`)?.style.setProperty('view-transition-name', on ? 'place' : '');
  root.dataset.trip = trip;
  if (trip === 'enter') mark(true);
  const change = document.startViewTransition(() => {
    flushSync(go);
    if (trip === 'leave') mark(true);
  });
  const skip = () => change.skipTransition();
  window.addEventListener('pointerdown', skip, { once: true });
  window.addEventListener('keydown', skip, { once: true });
  change.ready.catch(() => undefined);
  void change.finished.finally(() => {
    window.removeEventListener('pointerdown', skip);
    window.removeEventListener('keydown', skip);
    delete root.dataset.trip;
    mark(false);
  });
};
