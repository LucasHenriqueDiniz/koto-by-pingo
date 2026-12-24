/** Whoever asks for less motion, on the system or with the pause button of the path (index.html keeps that choice). */
export const wantsStillness = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.hasAttribute('data-still');
