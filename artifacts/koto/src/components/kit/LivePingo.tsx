import { useEffect, useRef, type CSSProperties } from 'react';

export type Mood = 'calm' | 'party' | 'oops';

interface LivePingoProps {
  mood?: Mood;
  /** Counts what went right: each time it changes, he nods with his eyes closed for joy. */
  beat?: number;
  /** What a screen reader hears; without it he is decoration. */
  alt?: string;
  /** On the first screen he is fetched ahead of everything. */
  first?: boolean;
  /** Width on screen, for the browser to pick the file. */
  sizes: string;
  className?: string;
}

const PETALS = 14;
/** Where his eyes are, in the units of the picture (299 × 475). */
const EYES = [94.7, 204.8];
/** At this distance from him, in his own widths, he looks as far to the side as he can. */
const FAR = 1.1;

/**
 * Pingo sitting with his red notebook, awake: the eyes follow the pointer or the finger, he nods at a right stroke,
 * tilts his head at a wrong one and jumps under petals at the end. The eyes are drawn over the picture (kit.css), which
 * has none.
 */
export function LivePingo({ mood = 'calm', beat = 0, alt = '', first, sizes, className = '' }: LivePingoProps) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const look = (event: PointerEvent) => {
      const { clientX, clientY } = event;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = box.current;
        if (!el) return;
        const { left, top, width, height } = el.getBoundingClientRect();
        const x = (clientX - left - width / 2) / (width * FAR);
        const y = (clientY - top - height * 0.4) / (width * FAR);
        const far = Math.max(1, Math.hypot(x, y));
        el.style.setProperty('--gx', (x / far).toFixed(2));
        el.style.setProperty('--gy', (y / far).toFixed(2));
      });
    };
    // While a finger writes, the browser only tells the element that holds it: the event is caught on its way down.
    window.addEventListener('pointermove', look, { passive: true, capture: true });
    window.addEventListener('pointerdown', look, { passive: true, capture: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', look, { capture: true });
      window.removeEventListener('pointerdown', look, { capture: true });
    };
  }, []);

  return (
    <div ref={box} className={`lp ${className}`} data-mood={mood} data-beat={beat ? (beat % 2 ? 'odd' : 'even') : undefined}>
      <span className="lp-shadow" aria-hidden="true" />
      <div className="lp-body">
        <img src="/pingo-sit-720.webp" srcSet="/pingo-sit-400.webp 400w, /pingo-sit-720.webp 720w" sizes={sizes} width={720} height={1144} alt={alt} fetchPriority={first ? 'high' : undefined} loading={first ? undefined : 'lazy'} draggable={false} />
        <svg viewBox="0 0 299 475" aria-hidden="true">
          <g className="lp-eyes">
            {EYES.map(x => (
              <g key={x}>
                <ellipse cx={x} cy={188.4} rx={26.6} ry={27.4} fill="#0d0f1c" />
                <g className="lp-shine" fill="#fff">
                  <circle cx={x + 7} cy={176.4} r={9.8} />
                  <circle cx={x + 14.6} cy={193} r={4.8} />
                </g>
              </g>
            ))}
          </g>
          <g className="lp-glad" fill="none" stroke="#141829" strokeWidth={9.5} strokeLinecap="round">
            {EYES.map(x => <path key={x} d={`M${x - 23} 197C${x - 17} 173 ${x + 17} 173 ${x + 23} 197`} />)}
          </g>
          <path className="lp-drop" d="M262 104C272 120 277 128 277 137A15 15 0 0 1 247 137C247 128 252 120 262 104Z" fill="#8ad4f5" stroke="#141829" strokeWidth={5} strokeLinejoin="round" />
        </svg>
      </div>
      {mood === 'party' && (
        <>
          <img className="lp-party" src="/pingo-jump-720.webp" srcSet="/pingo-jump-400.webp 400w, /pingo-jump-720.webp 720w" sizes={sizes} width={720} height={891} alt="" />
          <span className="lp-petals" aria-hidden="true">{Array.from({ length: PETALS }, (_, i) => <i key={i} style={{ '--i': i } as CSSProperties} />)}</span>
        </>
      )}
    </div>
  );
}
