import { useRef, useEffect, useCallback } from 'react';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { useStrings } from '../../contexts/LocaleContext';

interface DrawingCanvasProps {
  /** The strokes to show under the drawing, one list per character; empty for none. */
  guide: string[][];
}

const SIZE = 300;
/** The side of a KanjiVG drawing. */
const GLYPH_SIZE = 109;

/**
 * A square to draw on. The guide is a layer of its own behind the canvas, so when it appears or changes
 * the drawing stays. For an empty square, mount a new one with another `key`.
 */
export function DrawingCanvas({ guide }: DrawingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const points = useRef<{ x: number; y: number }[]>([]);
  const clearLabel = useStrings().kana.canvas.clear;
  const scale = SIZE / GLYPH_SIZE / Math.max(guide.length, 1);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;
    canvas.style.width = `${SIZE}px`;
    canvas.style.height = `${SIZE}px`;
    canvas.getContext('2d')?.scale(dpr, dpr);
  }, []);

  const getPoint = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left),
      y: (e.clientY - rect.top),
    };
  }, []);

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawing.current = true;
    const pt = getPoint(e);
    if (!pt) return;
    points.current = [pt];

    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 2, 0, Math.PI * 2);
    ctx.fillStyle = '#1a1a1a';
    ctx.fill();
  }, [getPoint]);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const pt = getPoint(e);
    if (!pt) return;

    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;

    points.current.push(pt);
    const pts = points.current;

    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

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
  }, [getPoint]);

  const handlePointerUp = useCallback(() => {
    drawing.current = false;
    points.current = [];
  }, []);

  const handleClear = useCallback(() => {
    canvasRef.current?.getContext('2d')?.clearRect(0, 0, SIZE, SIZE);
  }, []);

  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <div
        className="relative rounded-[20px] overflow-hidden border-2 border-pg-line-2 bg-white"
        style={{ touchAction: 'none', lineHeight: 0 }}
      >
        <svg
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          width={SIZE}
          height={SIZE}
          fill="none"
          stroke="#000"
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          data-testid="drawing-guide"
        >
          <path
            d={`M${SIZE / 2} 4V${SIZE - 4}M4 ${SIZE / 2}H${SIZE - 4}`}
            strokeOpacity={0.06}
            strokeDasharray="4 4"
          />
          {/* The characters of a combination share the width, side by side. */}
          {guide.map((strokes, i) => (
            <g
              key={i}
              transform={`translate(${(i * SIZE) / guide.length} ${(SIZE - GLYPH_SIZE * scale) / 2}) scale(${scale})`}
              strokeOpacity={0.08}
              strokeWidth={4 / scale}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {strokes.map((d, j) => <path key={j} d={d} />)}
            </g>
          ))}
        </svg>
        <canvas
          ref={canvasRef}
          className="relative"
          style={{ display: 'block', cursor: 'crosshair', touchAction: 'none' }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        />
      </div>
      <button type="button" onClick={handleClear} className="pg-btn pg-btn-ghost pg-btn-small">
        <MaterialIcon name="ink_eraser" size={18} />
        {clearLabel}
      </button>
    </div>
  );
}
