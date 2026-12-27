import { useLayoutEffect, useRef } from 'react';

/** The top bar and a little air under it, in px. */
const UNDER_THE_BAR = 84;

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

/**
 * Brings the next question of a drill into view, for the modes that ask one after another. In a page that is all drill the
 * page goes to its top; in a step of the path, where the drill is one part of the page, only the drill does, and only if it
 * starts above the screen.
 */
export function useQuestionInView(question: string | number): void {
  const shown = useRef(question);
  useLayoutEffect(() => {
    if (shown.current === question) return;
    shown.current = question;
    if (document.querySelector('.k-session')) {
      window.scrollTo(0, 0);
      return;
    }
    const drill = document.querySelector('.pg-answer-bar')?.parentElement;
    const top = drill?.getBoundingClientRect().top;
    if (top !== undefined && top < UNDER_THE_BAR) window.scrollBy(0, top - UNDER_THE_BAR);
  }, [question]);
}
