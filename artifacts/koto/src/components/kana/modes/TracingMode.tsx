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
    return <p className="pg-statement text-(--color-text-secondary)">{t.trainer.noItems}</p>;
  }

  const practiceCount = !freeMode && current ? (practiceMap[current.id] ?? 0) : 0;

  return (
    <div className="grid gap-[18px]">
      <div className="nb-ask" data-draw>
        <div className="grid gap-4 content-start">
          {!freeMode && current && (
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
              {/* What to draw: the reading. The kana itself is the hint, and looking at it counts as a miss. */}
              <div className="grid gap-1">
                <p className="text-(--color-text-secondary)">{t.tracing.draw}</p>
                <p className="flex flex-wrap items-baseline gap-x-3">
                  <strong className="font-hand text-[52px] leading-none" data-testid="kana-tracing-prompt">{current.romaji}</strong>
                  <span>{t.scripts[current.script]}</span>
                </p>
                {practiceCount > 0 && (
                  <p className="text-[15px] text-(--color-text-secondary)">{t.tracing.practiced}{practiceCount}×</p>
                )}
              </div>
              {hintRevealed ? (
                <div className="grid justify-items-end gap-1 text-pg-red-ink">
                  <span lang="ja" className="font-japanese text-6xl leading-none" data-testid="kana-tracing-character">
                    {current.character}
                  </span>
                  <span className="text-[15px]">{t.tracing.countsAsWrong}</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleRevealHint}
                  className="pg-btn pg-btn-small"
                  data-testid="kana-tracing-reveal-hint-btn"
                >
                  <MaterialIcon name="visibility" size={20} />
                  {t.tracing.showHint}
                </button>
              )}
            </div>
          )}

          {freeMode && (
            <label className="grid grid-cols-[72px_minmax(0,1fr)] gap-4 items-center text-(--color-text-secondary)">
              <input
                type="text"
                maxLength={1}
                value={freeChar}
                onChange={e => setFreeChar(e.target.value.slice(-1))}
                placeholder="漢"
                lang="ja"
                className="size-[72px] text-[40px] text-center font-japanese border-[1.5px] border-foreground rounded-[10px] bg-(--pg-surface) text-foreground placeholder:text-(--pg-pencil)"
              />
              {t.tracing.freeHint}
            </label>
          )}
        </div>

        <div>
          {activeChar && (
            <DrawingCanvas
              key={freeMode ? freeChar : currentIndex}
              guide={freeMode || hintRevealed ? glyphs : []}
            />
          )}
        </div>

        <div className="grid justify-items-start gap-1 content-start">
          <button type="button" onClick={() => setFreeMode(f => !f)} aria-pressed={freeMode} className="pg-link">
            {freeMode ? t.tracing.backToKana : t.tracing.anyKanji}
          </button>
          {/* This is the drawing test: the stroke order lives on the learn page. */}
          <Link href="/kana/aprender" className="pg-link">
            {t.tracing.strokeOrderLink}
          </Link>
        </div>
      </div>

      {!freeMode && current && (
        <AnswerBar outcome={null} hint={t.tracing.drawFromMemory}>
          <button type="button" onClick={() => next()} className="pg-btn">
            {t.tracing.skip}
          </button>
          {/* A button for each character, so a double tap does not count the next one as well (utils/taps.ts). */}
          <button key={current.id} type="button" onClick={handlePracticed} className="pg-btn pg-btn-primary" data-testid="kana-tracing-practiced">
            {t.tracing.markPracticed}
          </button>
        </AnswerBar>
      )}
    </div>
  );
}
