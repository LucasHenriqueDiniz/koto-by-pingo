import { flushSync } from 'react-dom';
import type { AroundNavHandler } from 'wouter';
import { PLACES } from '../path/places';

/** The places of the path, in the order they are visited: /trilha/<id>. */
const ORDER = Object.keys(PLACES) as (keyof typeof PLACES)[];
const placeIn = (path: string) => ORDER.findIndex(id => id === /\/trilha\/([a-z0-9-]+)$/.exec(path)?.[1]);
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

/** The window from which the drawings for a computer are used, as in path/scenes.ts, which brings too much to be read here. */
const WIDE = '(min-width: 1180px)';

const drawings = new Map<string, Promise<unknown>>();

/** Fetches the drawings a place opens with, once each: without them the page would arrive as a plain field. */
function prepare(index: number) {
  const { art } = PLACES[ORDER[index]];
  const size = window.matchMedia(WIDE).matches ? 'wide' : 'narrow';
  const night = document.documentElement.classList.contains('dark') ? '-night' : '';
  return Promise.all([`far-${art}`, `near-${art}`, `trip-${art}-${size}`, `step-${art}-on`, `step-${art}-off`].map(name => {
    const src = `/art/${name}${night}.svg`;
    if (!drawings.has(src)) {
      const image = new Image();
      image.src = src;
      drawings.set(src, image.decode().catch(() => undefined));
    }
    return drawings.get(src);
  }));
}

/** Prepares a place as soon as a finger, a pointer or the keyboard reaches a link to it. Returns how to stop. */
export function prepareOnApproach() {
  const approach = (event: Event) => {
    const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href]');
    const index = link ? placeIn(link.pathname) : -1;
    if (index >= 0) void prepare(index);
  };
  const events = ['pointerover', 'pointerdown', 'focusin'];
  events.forEach(name => document.addEventListener(name, approach, { passive: true }));
  return () => events.forEach(name => document.removeEventListener(name, approach));
}

/** The longest a tap waits for the drawings, in ms: after it the page opens as it is. */
const PATIENCE = 350;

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
  const index = placeIn(trip === 'leave' ? window.location.pathname : target);
  const place = ORDER[index];
  const mark = (on: boolean) => document.querySelector<HTMLElement>(`[data-mark="${place}"]`)?.style.setProperty('view-transition-name', on ? 'place' : '');
  root.dataset.trip = trip;
  if (trip === 'enter') mark(true);
  const change = document.startViewTransition(async () => {
    if (trip !== 'leave') await Promise.race([prepare(index), new Promise(resolve => window.setTimeout(resolve, PATIENCE))]);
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
