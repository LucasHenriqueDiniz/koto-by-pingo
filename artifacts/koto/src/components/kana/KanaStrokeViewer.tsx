import { useState, useEffect, useRef, useCallback } from 'react';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { useStrokes } from '../../hooks/useStrokes';
import { useStrings } from '../../contexts/LocaleContext';

interface StrokePathProps {
  d: string;
  state: 'future' | 'active' | 'done';
  duration: number;
}

function StrokePath({ d, state, duration }: StrokePathProps) {
  const ref = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (state === 'active') {
      const len = el.getTotalLength();
      el.style.strokeDasharray = `${len}`;
      el.style.strokeDashoffset = `${len}`;
      el.style.transition = 'none';
      void el.getBoundingClientRect();
      requestAnimationFrame(() => {
        el.style.transition = `stroke-dashoffset ${duration}ms ease-in-out`;
        el.style.strokeDashoffset = '0';
      });
    } else {
      el.style.strokeDasharray = '';
      el.style.strokeDashoffset = '';
      el.style.transition = 'none';
    }
  }, [state, duration]);

  return (
    <path
      ref={ref}
      d={d}
      fill="none"
      stroke={state === 'future' ? '#d4d4d8' : state === 'active' ? '#E5484D' : '#1a1a1a'}
      strokeWidth={state === 'active' ? 4 : 3}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

interface KanaStrokeViewerProps {
  /** One character, or a combination such as きゃ: its two kana play one after the other. */
  character: string;
}

const STROKE_DURATION = 600;
const STROKE_PAUSE = 300;

export function KanaStrokeViewer({ character }: KanaStrokeViewerProps) {
  const t = useStrings().kana.strokeViewer;
  const { glyphs, loading } = useStrokes(character);
  const strokeTotal = glyphs.flat().length;
  const [revealed, setRevealed] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setRevealed(0);
    setPlaying(false);
  }, [character]);

  useEffect(() => {
    if (!playing) return;
    if (revealed >= strokeTotal) { setPlaying(false); return; }

    timerRef.current = setTimeout(() => {
      setRevealed(r => r + 1);
    }, STROKE_DURATION + STROKE_PAUSE);

    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [playing, revealed, strokeTotal]);

  const handlePlay = useCallback(() => {
    if (revealed >= strokeTotal) {
      setRevealed(0);
      setTimeout(() => setPlaying(true), 50);
    } else {
      setPlaying(p => !p);
    }
  }, [revealed, strokeTotal]);

  const handleNext = useCallback(() => {
    setPlaying(false);
    setRevealed(r => Math.min(r + 1, strokeTotal));
  }, [strokeTotal]);

  const handleReset = useCallback(() => {
    setPlaying(false);
    setRevealed(0);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-52 text-muted-foreground text-sm">
        {t.loading}
      </div>
    );
  }

  if (strokeTotal === 0) {
    return (
      <div className="flex items-center justify-center h-52 text-muted-foreground text-sm text-center px-4">
        {t.notFound}
      </div>
    );
  }

  const allDone = revealed >= strokeTotal;

  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <div className="flex justify-center gap-2 w-full">
        {glyphs.map((strokes, g) => {
          const before = glyphs.slice(0, g).flat().length;
          return (
            <div key={g} className="rounded-2xl bg-muted/20 border border-border p-2 min-w-0">
              <svg
                viewBox="0 0 109 109"
                width={192}
                height={192}
                xmlns="http://www.w3.org/2000/svg"
                className="block max-w-full h-auto"
              >
                {strokes.map((d, i) => {
                  const position = before + i;
                  return (
                    <StrokePath
                      key={i}
                      d={d}
                      state={position < revealed ? (position === revealed - 1 ? 'active' : 'done') : 'future'}
                      duration={STROKE_DURATION}
                    />
                  );
                })}
              </svg>
            </div>
          );
        })}
      </div>

      <p className="text-xs text-muted-foreground">
        {revealed === 0
          ? t.strokeCount(strokeTotal)
          : allDone
          ? t.complete
          : t.strokeProgress(revealed, strokeTotal)}
      </p>

      <div className="flex items-center gap-2">
        <button
          onClick={handleReset}
          type="button"
          className="pg-btn pg-btn-small size-11 p-0"
          title={t.restart}
          aria-label={t.restart}
        >
          <MaterialIcon name="skip_previous" size={20} />
        </button>
        <button
          onClick={handlePlay}
          type="button"
          className="pg-btn pg-btn-sky pg-btn-small"
        >
          {playing ? <MaterialIcon name="pause" filled size={20} /> : <MaterialIcon name="play_arrow" filled size={20} />}
          {playing ? t.pause : allDone ? t.replay : revealed === 0 ? t.play : t.resume}
        </button>
        <button
          onClick={handleNext}
          disabled={allDone}
          type="button"
          className="pg-btn pg-btn-small size-11 p-0"
          title={t.nextStroke}
          aria-label={t.nextStroke}
        >
          <MaterialIcon name="chevron_right" size={20} />
        </button>
      </div>
    </div>
  );
}
