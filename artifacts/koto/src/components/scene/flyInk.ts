/** The side of a KanjiVG drawing. */
const GLYPH = 109;
const FLIGHT_MS = 720;

/**
 * The learner's own strokes leave the board and land on their square of the notebook. Resolves when they are there;
 * at once for whoever asked for less motion or cannot see the square.
 */
export async function flyInk(strokes: string[], from: Element, to: Element): Promise<void> {
  const start = from.getBoundingClientRect();
  const end = to.getBoundingClientRect();
  const hidden = end.top > window.innerHeight - 20 || end.bottom < 0 || end.width === 0;
  if (hidden || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', `0 0 ${GLYPH} ${GLYPH}`);
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('st-flying');
  for (const d of strokes) {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    svg.append(path);
  }
  Object.assign(svg.style, { left: `${start.left}px`, top: `${start.top}px`, width: `${start.width}px`, height: `${start.width}px` });
  document.body.append(svg);

  const x = end.left - start.left;
  const y = end.top - start.top;
  const scale = end.width / start.width;
  try {
    await svg.animate(
      [
        { transform: 'none' },
        { transform: `translate(${x * 0.45}px, ${Math.min(0, y * 0.45) - 60}px) rotate(-9deg) scale(${(1 + scale) / 2})`, offset: 0.5 },
        { transform: `translate(${x}px, ${y}px) scale(${scale})` },
      ],
      { duration: FLIGHT_MS, easing: 'cubic-bezier(.5,.05,.35,1)' },
    ).finished;
  } finally {
    svg.remove();
  }
}
