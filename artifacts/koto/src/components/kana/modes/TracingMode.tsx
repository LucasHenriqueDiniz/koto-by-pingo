import { useState, useCallback, useEffect } from 'react';
import { Link } from 'wouter';
import type { KanaItem } from '../../../types/kana';
import { useKanaQueue } from '../../../hooks/useKanaQueue';
import { useStrokes } from '../../../hooks/useStrokes';
import { recordTracingPractice, getTracingPracticeMap, recordKanaAttempt } from '../../../services/progress/progress.local';
import { DrawingCanvas } from '../DrawingCanvas';
import { MaterialIcon } from '../../ui/MaterialIcon';
import { AnswerBar } from '../../practice/AnswerBar';
import { useStrings } from '../../../contexts/LocaleContext';

interface TracingModeProps {
  items: KanaItem[];
}

export function TracingMode({ items }: TracingModeProps) {
  const { current, currentIndex, next } = useKanaQueue(items);
  const [practiceMap, setPracticeMap] = useState(() => getTracingPracticeMap());
  const [hintRevealed, setHintRevealed] = useState(false);
  const t = useStrings().kana;

  // Free-practice (any kanji)
  const [freeChar, setFreeChar] = useState('');
  const [freeMode, setFreeMode] = useState(false);

  const activeChar = freeMode ? freeChar : (current?.character ?? '');

  // Loaded ahead, but in kana mode they are the canvas guide only once the hint is revealed.
  const { glyphs } = useStrokes(activeChar);

  useEffect(() => {
    setHintRevealed(false);
    // By the round, not the character: with one in the queue the next round has the same one.
  }, [currentIndex]);

  const handleRevealHint = useCallback(() => setHintRevealed(true), []);

  const handlePracticed = useCallback(() => {
    if (freeMode || !current) return;
    recordTracingPractice(current.id);
    recordKanaAttempt(current.id, !hintRevealed, { mode: 'tracing', group: current.group });
    setPracticeMap(getTracingPracticeMap());
    next();
  }, [current, freeMode, hintRevealed, next]);

  if (!freeMode && !current) {
    return <p className="pg-statement text-center text-(--color-text-secondary)">{t.trainer.noItems}</p>;
  }

  const practiceCount = !freeMode && current ? (practiceMap[current.id] ?? 0) : 0;

  return (
    <div className="grid gap-[18px]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* This is the drawing test: the stroke order lives on the learn page. */}
        <Link href="/kana/aprender" className="inline-flex items-center gap-1.5 text-sm font-extrabold text-pg-sky-ink hover:underline">
          <MaterialIcon name="info" size={18} />
          {t.tracing.strokeOrderLink}
        </Link>
        <button
          type="button"
          onClick={() => setFreeMode(f => !f)}
          aria-pressed={freeMode}
          className={`pg-chip cursor-pointer ${freeMode ? '' : 'hover:bg-[var(--pg-ice)]'}`}
          data-tone={freeMode ? 'sky' : undefined}
        >
          {freeMode ? t.tracing.backToKana : t.tracing.anyKanji}
        </button>
      </div>

      <div className="pg-statement grid gap-4">
        {freeMode && (
          <div className="flex gap-3 items-center">
            <input
              type="text"
              maxLength={1}
              value={freeChar}
              onChange={e => setFreeChar(e.target.value.slice(-1))}
              placeholder="漢"
              lang="ja"
              className="size-16 text-3xl text-center font-japanese border-2 border-pg-line-2 rounded-[16px] bg-[var(--pg-surface)] text-foreground focus:outline-none focus:border-pg-sky"
            />
            <p className="text-sm font-bold text-(--color-text-secondary) flex-1">{t.tracing.freeHint}</p>
          </div>
        )}

        {!freeMode && current && (
          <div className="flex flex-wrap items-start justify-between gap-3">
            {/* What to draw: the reading. The kana itself is the hint, and looking at it counts as a miss. */}
            <div className="grid gap-1">
              <p className="text-sm font-extrabold text-(--color-text-secondary)">{t.tracing.draw}</p>
              <p className="flex items-center gap-2">
                <span className="font-mono text-4xl font-black leading-none" data-testid="kana-tracing-prompt">{current.romaji}</span>
                <span className="pg-chip">{t.scripts[current.script]}</span>
              </p>
              {practiceCount > 0 && (
                <p className="text-sm font-bold text-(--color-text-secondary)">{t.tracing.practiced}{practiceCount}×</p>
              )}
            </div>
            {hintRevealed ? (
              <div className="grid justify-items-end gap-1">
                <span lang="ja" className="font-japanese text-6xl font-bold text-pg-red-ink leading-none" data-testid="kana-tracing-character">
                  {current.character}
                </span>
                <span className="text-sm font-bold text-pg-red-ink">{t.tracing.countsAsWrong}</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleRevealHint}
                className="pg-btn pg-btn-ghost pg-btn-small"
                data-testid="kana-tracing-reveal-hint-btn"
              >
                <MaterialIcon name="visibility" size={18} />
                {t.tracing.showHint}
              </button>
            )}
          </div>
        )}

        {activeChar && (
          <DrawingCanvas
            key={freeMode ? freeChar : currentIndex}
            guide={freeMode || hintRevealed ? glyphs : []}
          />
        )}
      </div>

      {!freeMode && current && (
        <AnswerBar outcome={null} hint={t.tracing.drawFromMemory}>
          <button type="button" onClick={() => next()} className="pg-btn pg-btn-ghost">
            {t.tracing.skip}
          </button>
          <button type="button" onClick={handlePracticed} className="pg-btn pg-btn-primary">
            {t.tracing.markPracticed}
          </button>
        </AnswerBar>
      )}
    </div>
  );
}
