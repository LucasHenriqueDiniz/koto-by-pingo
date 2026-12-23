import { useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState, type PointerEvent, type Ref } from 'react';
import { matchStroke, resample, toPath, SAMPLES, type Point, type StrokeMiss } from './strokeMatch';
import { Stamp } from './Stamp';

/** The side of a KanjiVG drawing. */
const GLYPH = 109;
/** Points kept of a stroke of the learner's, enough for the little squares of the table. */
const KEPT_POINTS = 20;

export interface WritingBoardHandle {
  /** Draws the stroke that comes next, in red. */
  showStroke: () => void;
  /** An empty square again. */
  clear: () => void;
  focus: () => void;
}

export interface WritingBoardProps {
  /** What is written: one kana, or a combination such as きゃ, side by side. */
  text: string;
  /** Its strokes, one list per character (useStrokes); empty while they load. */
  glyphs: string[][];
  /** Without the grey model: written from memory. */
  fromMemory?: boolean;
  /** Opens with the kana already written. */
  written?: boolean;
  /** A picture, not a place to write: the home shows あ this way before it asks for it. */
  still?: boolean;
  /** The teacher's red pen over the finished kana: a circle for right, a flower for right from memory. */
  mark?: 'circle' | 'flower';
  /** Pingo's stamp over the top edge, off the drawing: the kana is mastered. */
  stamped?: boolean;
  label: (done: number, total: number) => string;
  onProgress?: (done: number, total: number) => void;
  onMiss?: (miss: StrokeMiss) => void;
  /** All the strokes are down: the learner's own, and how many it took wrong or needed shown. */
  onFinish?: (result: { strokes: string[]; misses: number; helped: boolean }) => void;
  ref?: Ref<WritingBoardHandle>;
}

const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function samplePath(path: SVGPathElement, dx: number, count = SAMPLES): Point[] {
  const length = path.getTotalLength();
  return Array.from({ length: count }, (_, i) => {
    const point = path.getPointAtLength((length * i) / (count - 1));
    return [point.x + dx, point.y] as const;
  });
}

/**
 * The square of the notebook where a kana is written by hand, stroke by stroke, over KanjiVG's drawing. A stroke
 * in the right place and the right way turns to ink; another shakes the paper and says what went wrong. With a
 * keyboard, Enter writes the next stroke.
 */
export function WritingBoard({
  text, glyphs, fromMemory = false, written = false, still = false, mark, stamped = false, label, onProgress, onMiss, onFinish, ref,
}: WritingBoardProps) {
  const strokes = useMemo(() => glyphs.flatMap((paths, g) => paths.map(d => ({ d, dx: g * GLYPH }))), [glyphs]);
  const total = strokes.length;
  const width = GLYPH * Math.max(1, [...text].length);

  const [done, setDone] = useState(written ? Infinity : 0);
  const [shake, setShake] = useState(0);
  const svgRef = useRef<SVGSVGElement>(null);
  const modelRef = useRef<SVGGElement>(null);
  const liveRef = useRef<SVGPathElement>(null);
  const demoRef = useRef<SVGPathElement>(null);
  const drawn = useRef<Point[] | null>(null);
  const mine = useRef<string[]>([]);
  const busy = useRef(false);
  const tally = useRef({ misses: 0, inARow: 0, helped: false });
  const [start, setStart] = useState<Point | null>(null);

  const finished = total > 0 && done >= total;
  const at = Math.min(done, total);
  const writable = !still && total > 0 && !finished;

  const modelPath = useCallback((i: number) => modelRef.current?.querySelectorAll('path')[i] ?? null, []);

  const clear = useCallback(() => {
    demoRef.current?.getAnimations().forEach(animation => animation.cancel());
    liveRef.current?.removeAttribute('d');
    mine.current = [];
    drawn.current = null;
    busy.current = false;
    tally.current = { misses: 0, inARow: 0, helped: false };
    setDone(0);
  }, []);

  // The number of the stroke sits where it starts.
  useEffect(() => {
    if (!writable) return setStart(null);
    const path = modelPath(at);
    if (path) setStart(samplePath(path, strokes[at].dx, 2)[0]);
  }, [at, writable, strokes, modelPath]);

  const showStroke = useCallback(() => {
    const demo = demoRef.current;
    const path = modelPath(at);
    if (!demo || !path || finished || busy.current) return;
    tally.current.helped = true;
    demo.getAnimations().forEach(animation => animation.cancel());
    demo.setAttribute('d', strokes[at].d);
    demo.setAttribute('transform', `translate(${strokes[at].dx} 0)`);
    const moving = !prefersStill();
    demo.animate(
      moving
        ? [{ strokeDashoffset: 1, opacity: 1 }, { strokeDashoffset: 0, opacity: 1, offset: 0.72 }, { strokeDashoffset: 0, opacity: 0 }]
        : [{ strokeDashoffset: 0, opacity: 1 }, { strokeDashoffset: 0, opacity: 1 }],
      { duration: moving ? 420 + path.getTotalLength() * 11 : 1500, easing: 'cubic-bezier(.4,.05,.5,1)' },
    );
  }, [at, finished, modelPath, strokes]);

  useImperativeHandle(ref, () => ({ showStroke, clear, focus: () => svgRef.current?.focus({ preventScroll: true }) }), [showStroke, clear]);

  const accept = useCallback((own: string) => {
    mine.current.push(own);
    tally.current.inARow = 0;
    liveRef.current?.removeAttribute('d');
    busy.current = false;
    const next = at + 1;
    setDone(next);
    onProgress?.(next, total);
    if (next === total) onFinish?.({ strokes: mine.current, misses: tally.current.misses, helped: tally.current.helped });
  }, [at, total, onProgress, onFinish]);

  /** The learner's line slides onto the model before it dries, so the kana on the page is always a good one. */
  const settle = useCallback((from: Point[], to: Point[], own: string) => {
    const live = liveRef.current;
    if (!live || prefersStill()) return accept(own);
    busy.current = true;
    const began = performance.now();
    const frame = (now: number) => {
      const t = Math.min(1, (now - began) / 190);
      const eased = 1 - (1 - t) ** 3;
      live.setAttribute('d', toPath(from.map(([x, y], i) => [x + (to[i][0] - x) * eased, y + (to[i][1] - y) * eased] as const)));
      if (t < 1) requestAnimationFrame(frame);
      else accept(own);
    };
    requestAnimationFrame(frame);
  }, [accept]);

  const pointOf = (clientX: number, clientY: number): Point => {
    const box = svgRef.current!.getBoundingClientRect();
    return [((clientX - box.left) / box.width) * width, ((clientY - box.top) / box.height) * GLYPH];
  };

  // On a phone the page still scrolls when the finger lands far from the stroke. React's touchstart is passive.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !writable) return;
    const hold = (event: TouchEvent) => {
      const path = modelPath(at);
      if (!path || event.touches.length > 1) return;
      const finger = pointOf(event.touches[0].clientX, event.touches[0].clientY);
      const near = samplePath(path, strokes[at].dx, 14).some(([x, y], i) => Math.hypot(finger[0] - x, finger[1] - y) < (i ? 11 : 27));
      if (fromMemory || near) event.preventDefault();
    };
    svg.addEventListener('touchstart', hold, { passive: false });
    return () => svg.removeEventListener('touchstart', hold);
  }, [at, writable, fromMemory, modelPath, strokes]);

  const handleDown = (event: PointerEvent<SVGSVGElement>) => {
    if (!writable || busy.current || drawn.current || (event.pointerType === 'mouse' && event.button !== 0)) return;
    drawn.current = [pointOf(event.clientX, event.clientY)];
    event.currentTarget.setPointerCapture(event.pointerId);
    demoRef.current?.getAnimations().forEach(animation => animation.cancel());
    liveRef.current?.removeAttribute('data-miss');
  };

  const handleMove = (event: PointerEvent<SVGSVGElement>) => {
    const points = drawn.current;
    if (!points) return;
    for (const { clientX, clientY } of event.nativeEvent.getCoalescedEvents?.() ?? [event]) {
      const point = pointOf(clientX, clientY);
      const last = points[points.length - 1];
      if (Math.hypot(point[0] - last[0], point[1] - last[1]) > 0.8) points.push(point);
    }
    liveRef.current?.setAttribute('d', toPath(points));
  };

  const handleUp = (event: PointerEvent<SVGSVGElement>) => {
    const points = drawn.current;
    if (!points) return;
    drawn.current = null;
    const path = modelPath(at);
    if (event.type === 'pointercancel' || !path) return liveRef.current?.removeAttribute('d');
    if (points.length < 2) points.push([points[0][0] + 0.1, points[0][1]]);
    const model = samplePath(path, strokes[at].dx);
    const match = matchStroke(points, model, fromMemory);
    if ('points' in match) return settle(match.points, model, toPath(resample(points, Math.min(KEPT_POINTS, points.length))));

    tally.current.misses++;
    tally.current.inARow++;
    liveRef.current?.setAttribute('data-miss', '');
    setShake(n => n + 1);
    onMiss?.(match.miss);
    // Twice wrong in a row: the paper shows how it goes.
    if (tally.current.inARow > 1) window.setTimeout(showStroke, 250);
    window.setTimeout(() => { if (!drawn.current && !busy.current) liveRef.current?.removeAttribute('d'); }, 560);
  };

  return (
    <div className="nb-paper" data-writable={writable || undefined} data-shake={shake || undefined}
      onAnimationEnd={event => { if (event.animationName === 'pg-shake') setShake(0); }}>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${GLYPH}`}
        {...(still ? { 'aria-hidden': true } : { tabIndex: 0, role: 'button', 'aria-label': label(at, total) })}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerUp={handleUp}
        onPointerCancel={handleUp}
        onKeyDown={event => {
          if ((event.key !== 'Enter' && event.key !== ' ') || !writable || busy.current) return;
          event.preventDefault();
          tally.current.helped = true;
          accept(strokes[at].d);
        }}
        data-testid="writing-board"
      >
        <path className="nb-cross" d={`${[...text].map((_, i) => `M${i * GLYPH + GLYPH / 2} 0V${GLYPH}`).join('')}M0 ${GLYPH / 2}H${width}`} />
        {total === 0 && (
          // The printed kana holds the place until its strokes arrive.
          <text x={width / 2} y={GLYPH * 0.795} textAnchor="middle" fontSize={GLYPH * 0.86} fontWeight={600} fill="var(--pg-model)" fontFamily="var(--app-font-japanese)" lang="ja">
            {text}
          </text>
        )}
        <g ref={modelRef} className="nb-model" style={{ opacity: finished || fromMemory ? 0 : 1 }}>
          {strokes.map((stroke, i) => <path key={i} d={stroke.d} transform={`translate(${stroke.dx} 0)`} />)}
        </g>
        <g className="nb-ink">
          {strokes.slice(0, at).map((stroke, i) => <path key={i} d={stroke.d} transform={`translate(${stroke.dx} 0)`} />)}
        </g>
        <path ref={demoRef} className="nb-demo" pathLength={1} />
        <path ref={liveRef} className="nb-live" />
        {writable && start && !fromMemory && (
          <g className="nb-start" transform={`translate(${start[0]} ${start[1]})`} pointerEvents="none">
            <circle r={5.2} />
            <text y={2.3}>{at + 1}</text>
          </g>
        )}
        {finished && mark && <PenMark kind={mark} width={width} />}
      </svg>
      {finished && stamped && <Stamp fresh className="absolute right-1 -top-[46px] w-[58px] h-auto rotate-12" />}
    </div>
  );
}

/** In a Japanese school a circle is "right", and a flower "very well done". */
function PenMark({ kind, width }: { kind: 'circle' | 'flower'; width: number }) {
  if (kind === 'circle') {
    return (
      <path
        className="nb-pen"
        pathLength={1}
        d="M66 6C34 0 6 24 5 55c-1 29 21 49 50 49 28 0 49-21 49-50C104 27 84 7 55 7"
        transform={`translate(${(width - GLYPH) / 2} 0)`}
      />
    );
  }
  return (
    <path
      className="nb-pen"
      pathLength={1}
      transform={`translate(${width - 39} 3) scale(.36)`}
      d="M50 52c-2-5 6-8 9-2 4 8-5 16-14 13-12-4-13-20-2-27 14-9 33 0 34 17 1 18-17 30-35 25-20-5-29-26-20-44 9-19 32-26 50-16M71 17c4-15 27-13 25 5 16-3 22 18 7 25 13 8 6 28-10 26 2 16-20 22-28 9-7 14-29 9-28-7-15 4-24-16-11-26-14-7-8-28 8-26-3-16 18-23 27-10 2-3 6-3 10 4"
    />
  );
}
