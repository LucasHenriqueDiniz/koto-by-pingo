import { useRef, useEffect, useCallback, type PointerEvent } from 'react';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { useStrings } from '../../contexts/LocaleContext';

interface DrawingCanvasProps {
  /** The strokes to show under the drawing, one list per character; empty for none. */
  guide: string[][];
}

/** The side of the drawing, whatever its size on the screen. */
const SIZE = 360;
/** The side of a KanjiVG drawing. */
const GLYPH_SIZE = 109;
const PEN = 11;

/**
 * A square to draw on. The guide is a layer of its own behind the canvas, so when it appears or changes
 * the drawing stays. For an empty square, mount a new one with another `key`.
 */
export function DrawingCanvas({ guide }: DrawingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const points = useRef<{ x: number; y: number }[]>([]);
  const clearLabel = useStrings().kana.canvas.clear;
  const scale = 1 / Math.max(guide.length, 1);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;
    canvas.getContext('2d')?.scale(dpr, dpr);
  }, []);

  const getPoint = useCallback((e: PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const zoom = SIZE / rect.width;
    return { x: (e.clientX - rect.left) * zoom, y: (e.clientY - rect.top) * zoom };
  }, []);

  /** The pen, in the ink of the page: the theme may have changed since the last stroke. */
  const getPen = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return null;
    const ink = getComputedStyle(canvas).color;
    ctx.fillStyle = ink;
    ctx.strokeStyle = ink;
    ctx.lineWidth = PEN;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    return ctx;
  }, []);

  const handlePointerDown = useCallback((e: PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawing.current = true;
    const pt = getPoint(e);
    points.current = [pt];

    const ctx = getPen();
    if (!ctx) return;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, PEN / 2, 0, Math.PI * 2);
    ctx.fill();
  }, [getPoint, getPen]);

  const handlePointerMove = useCallback((e: PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const pt = getPoint(e);
    const ctx = getPen();
    if (!ctx) return;

    points.current.push(pt);
    const pts = points.current;

    if (pts.length < 3) {
      const prev = pts[pts.length - 2] ?? pt;
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
    } else {
      const p0 = pts[pts.length - 3];
      const p1 = pts[pts.length - 2];
      const p2 = pt;
      const mid01 = { x: (p0.x + p1.x) / 2, y: (p0.y + p1.y) / 2 };
      const mid12 = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
      ctx.beginPath();
      ctx.moveTo(mid01.x, mid01.y);
      ctx.quadraticCurveTo(p1.x, p1.y, mid12.x, mid12.y);
      ctx.stroke();
    }
  }, [getPoint, getPen]);

  const handlePointerUp = useCallback(() => {
    drawing.current = false;
    points.current = [];
  }, []);

  const handleClear = useCallback(() => {
    canvasRef.current?.getContext('2d')?.clearRect(0, 0, SIZE, SIZE);
  }, []);

  return (
    <div className="nb-canvas">
      <div className="nb-paper">
        <svg viewBox={`0 0 ${GLYPH_SIZE} ${GLYPH_SIZE}`} aria-hidden="true" className="pointer-events-none" data-testid="drawing-guide">
          <path className="nb-cross" d="M54.5 3V106M3 54.5H106" />
          {/* The characters of a combination share the width, side by side. */}
          {guide.map((strokes, i) => (
            <g key={i} transform={`translate(${(i * GLYPH_SIZE) / guide.length} ${(GLYPH_SIZE * (1 - scale)) / 2}) scale(${scale})`}>
              {strokes.map((d, j) => <path key={j} className="nb-model" d={d} />)}
            </g>
          ))}
        </svg>
        <canvas
          ref={canvasRef}
          className="absolute inset-0 size-full cursor-crosshair touch-none text-foreground"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        />
      </div>
      <div className="nb-tray" data-plain>
        <button type="button" onClick={handleClear}>
          <MaterialIcon name="ink_eraser" size={22} />
          {clearLabel}
        </button>
      </div>
    </div>
  );
}
