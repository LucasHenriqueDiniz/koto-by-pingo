import { useEffect, type RefObject } from 'react';

/** What is left of the screen with a phone's keyboard open is under this share of it, or under these pixels. */
const OPEN_SHARE = 0.72;
const OPEN_PX = 480;

/**
 * While the keyboard is open for this field, marks the page (`data-keyboard`, index.css), so that the question shrinks to
 * what is left of the screen, and brings the page to its top: on opening, the browser scrolls to the field and can leave
 * the question above the screen. `--keyboard-h` is how much of the page the keyboard covers: none in the Android app,
 * where the page itself gets shorter.
 */
export function useKeyboardRoom(field: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const view = window.visualViewport;
    if (!view) return;
    const root = document.documentElement;
    let frame = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const clear = () => {
      cancelAnimationFrame(frame);
      delete root.dataset.keyboard;
      root.style.removeProperty('--keyboard-h');
    };
    // The answer bar too: a tap on its buttons takes the focus before it counts, and the bar must not move under the finger.
    const isAnswering = () => document.activeElement === field.current || !!document.activeElement?.closest('.pg-answer-bar');
    const isOpen = () => {
      const { width, height } = window.screen;
      // iOS keeps the upright sides when the device is turned.
      const upright = window.innerWidth > window.innerHeight ? Math.min(width, height) : Math.max(width, height);
      // Zoomed in, the height says nothing of the keyboard.
      return view.scale <= 1.05 && view.height < Math.max(OPEN_PX, upright * OPEN_SHARE);
    };
    const place = () => {
      const covered = Math.max(0, Math.round(window.innerHeight - view.height - view.offsetTop));
      root.style.setProperty('--keyboard-h', `${covered}px`);
    };
    const measure = () => {
      if (!window.matchMedia('(pointer: coarse)').matches || !isOpen() || !isAnswering()) return clear();
      root.dataset.keyboard = '';
      place();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => window.scrollTo(0, 0));
    };
    const onPan = () => {
      if (root.dataset.keyboard !== undefined) place();
    };
    // Later, when the tap that took the focus is over.
    const onBlur = () => {
      clearTimeout(timer);
      timer = setTimeout(measure, 300);
    };

    measure();
    view.addEventListener('resize', measure);
    view.addEventListener('scroll', onPan);
    document.addEventListener('focusin', measure);
    document.addEventListener('focusout', onBlur);
    return () => {
      clearTimeout(timer);
      view.removeEventListener('resize', measure);
      view.removeEventListener('scroll', onPan);
      document.removeEventListener('focusin', measure);
      document.removeEventListener('focusout', onBlur);
      clear();
    };
  }, [field]);
}
