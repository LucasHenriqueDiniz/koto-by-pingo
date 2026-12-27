import { useLayoutEffect, useRef } from 'react';

/**
 * Puts the page at its top when it changes what it shows without changing its address: a test that starts, its next
 * question, its result. The router does it only for a new address (components/scene/travel.ts), so without this the new
 * screen opens where the old one was scrolled to, with the question above it.
 */
export function useTopOf(screen: string | number | null): void {
  const shown = useRef(screen);
  useLayoutEffect(() => {
    if (shown.current === screen) return;
    shown.current = screen;
    window.scrollTo(0, 0);
  }, [screen]);
}
