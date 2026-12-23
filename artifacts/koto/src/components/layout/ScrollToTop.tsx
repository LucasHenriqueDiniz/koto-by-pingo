import { useEffect, useRef } from 'react';
import { useLocation } from 'wouter';

/**
 * Opens every new page at its top. Wouter only changes the address, so a link far down a long page
 * opened the next page just as far down, and so did a tap on the daily reminder with the app left on
 * the settings page. Back and forward are left alone: there the browser puts the page back where it
 * was.
 *
 * It renders before the routes (App.tsx), so a page's own effect still runs after it and can scroll
 * somewhere else, like the path page does for `/trilha#path-level-n5`.
 */
export function ScrollToTop() {
  const [path] = useLocation();
  const shown = useRef(path);
  /** The address that back or forward went to, until its page has rendered. */
  const popped = useRef<string | null>(null);

  useEffect(() => {
    const onPop = () => {
      popped.current = window.location.pathname;
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    if (path === shown.current) return;
    shown.current = path;
    const restoring = popped.current === window.location.pathname;
    popped.current = null;
    if (!restoring) window.scrollTo(0, 0);
  }, [path]);

  return null;
}
