import { useStrings } from '../../contexts/LocaleContext';

const GLYPH = 109;

/** The character growing stroke by stroke, a square for each, the new one in red: the row printed at the top of a Japanese copybook. */
export function StrokeOrder({ glyphs, className = '' }: { /** One list of strokes per character. */ glyphs: string[][]; className?: string }) {
  const t = useStrings().notebook.board;
  const steps = glyphs.flatMap((strokes, g) => strokes.map((_, i) => ({ g, upTo: i + 1 })));
  if (steps.length === 0) return null;
  return (
    <ol className={`nb-order ${className}`} aria-label={t.order}>
      {steps.map(({ g, upTo }, i) => (
        <li key={i}>
          <span className="sr-only">{t.stroke(i + 1, steps.length)}</span>
          <svg viewBox={`0 0 ${GLYPH} ${GLYPH}`} aria-hidden="true">
            <path className="nb-cross" d={`M${GLYPH / 2} 0V${GLYPH}M0 ${GLYPH / 2}H${GLYPH}`} />
            {glyphs[g].slice(0, upTo).map((d, n) => <path key={n} d={d} data-new={n === upTo - 1 || undefined} />)}
          </svg>
        </li>
      ))}
    </ol>
  );
}
