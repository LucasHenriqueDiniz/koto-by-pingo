import { useRef, type CSSProperties } from 'react';
import { usePassiveLoop } from '../../hooks/usePassiveLoop';
import { useStrokes } from '../../hooks/useStrokes';

/** The side of a KanjiVG drawing. */
const GLYPH = 109;
/** From one stroke to the next, as in `.nb-draw` (index.css), and how long the word rests before it is written again. */
const STROKE_MS = 720;
const REST_MS = 6500;

interface SelfWritingProps {
  /** One character per square. */
  text: string;
  /** Its strokes, when the page has them at hand; without it they are loaded, and the printed text holds the place. */
  glyphs?: string[][];
  className?: string;
}

/** Squares of the notebook where a word writes itself, stroke after stroke, now and again. Decoration. */
export function SelfWriting({ text, glyphs, className = '' }: SelfWritingProps) {
  const loaded = useStrokes(glyphs ? '' : text);
  const drawn = glyphs ?? loaded.glyphs;
  const strokes = drawn.flatMap((paths, g) => paths.map(d => ({ d, dx: g * GLYPH })));
  const characters = [...text];
  const width = GLYPH * characters.length;
  const ref = useRef<HTMLDivElement>(null);
  const take = usePassiveLoop(ref, { period: strokes.length * STROKE_MS + REST_MS, turns: 6 });

  return (
    <div ref={ref} className={`nb-paper nb-paper-still ${className}`} aria-hidden="true">
      <svg viewBox={`0 0 ${width} ${GLYPH}`}>
        <path className="nb-cross" d={`${characters.map((_, i) => `M${i * GLYPH + GLYPH / 2} 0V${GLYPH}`).join('')}M0 ${GLYPH / 2}H${width}`} />
        {characters.slice(1).map((_, i) => <path key={i} className="nb-divide" d={`M${(i + 1) * GLYPH} 0V${GLYPH}`} />)}
        {strokes.length === 0 ? (
          characters.map((character, i) => (
            <text key={i} x={(i + 0.5) * GLYPH} y={GLYPH * 0.795} textAnchor="middle" fontSize={GLYPH * 0.86} fontWeight={600} fill="currentColor" fontFamily="var(--app-font-japanese)" lang="ja">
              {character}
            </text>
          ))
        ) : (
          <>
            <g className="nb-model">{strokes.map((stroke, i) => <path key={i} d={stroke.d} transform={`translate(${stroke.dx} 0)`} />)}</g>
            <g className="nb-ink nb-draw" key={`${text}-${take}`}>
              {strokes.map((stroke, i) => <path key={i} d={stroke.d} pathLength={1} transform={`translate(${stroke.dx} 0)`} style={{ '--n': i } as CSSProperties} />)}
            </g>
          </>
        )}
      </svg>
    </div>
  );
}
