import { useState, useCallback, useEffect } from 'react';
import { Link } from 'wouter';
import type { KanjiItem } from '../../../types/kanji';
import { useKanaQueue } from '../../../hooks/useKanaQueue';
import { useStrokes } from '../../../hooks/useStrokes';
import { recordTracingPractice, getTracingPracticeMap, recordKanjiAttempt } from '../../../services/progress/progress.local';
import { DrawingCanvas } from '../../kana/DrawingCanvas';
import { MaterialIcon } from '../../ui/MaterialIcon';
import { AnswerBar } from '../../practice/AnswerBar';
import { useLocale, useStrings } from '../../../contexts/LocaleContext';
import { meaningIn } from '../../../strings/locale';

interface TracingModeProps {
  items: KanjiItem[];
}

export function TracingMode({ items }: TracingModeProps) {
  const { current, currentIndex, next } = useKanaQueue(items);
  const [practiceMap, setPracticeMap] = useState(() => getTracingPracticeMap());
  const [hintRevealed, setHintRevealed] = useState(false);
  const t = useStrings();
  const copy = t.kanji.tracing;
  const { locale } = useLocale();

  const { glyphs } = useStrokes(current?.character ?? '');

  useEffect(() => {
    setHintRevealed(false);
    // By the round, not the character: with one in the queue the next round has the same one.
  }, [currentIndex]);

  const handleRevealHint = useCallback(() => setHintRevealed(true), []);

  const handlePracticed = useCallback(() => {
    if (!current) return;
    recordTracingPractice(current.id);
    recordKanjiAttempt(current.id, !hintRevealed, { mode: 'tracing', jlptLevel: current.jlptLevel });
    setPracticeMap(getTracingPracticeMap());
    next();
  }, [current, hintRevealed, next]);

  if (!current) {
    return <p className="pg-statement text-(--color-text-secondary)">{t.kanji.session.empty}</p>;
  }

  const practiceCount = practiceMap[current.id] ?? 0;
  const readings = [current.onyomi.join('、'), current.kunyomi.join('、')].filter(Boolean).join(' · ');

  return (
    <div className="grid gap-[18px]">
      <div className="nb-ask" data-draw>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
          {/* What to draw: the meaning and the readings. The kanji itself is the hint, and looking at it counts as a miss. */}
          <div className="grid gap-1 min-w-0">
            <p className="text-(--color-text-secondary)">{copy.draw}</p>
            <strong className="text-[28px] lg:text-[34px] font-black leading-tight break-words" data-testid="kanji-tracing-prompt">{meaningIn(current, locale)}</strong>
            {readings && <p lang="ja" className="font-japanese text-[19px]">{readings}</p>}
            {practiceCount > 0 && (
              <p className="text-[15px] text-(--color-text-secondary)">{copy.practicedPrefix}{practiceCount}×</p>
            )}
          </div>
          {hintRevealed ? (
            <div className="grid justify-items-end gap-1 text-pg-red-ink">
              <span lang="ja" className="font-japanese text-6xl leading-none" data-testid="kanji-tracing-character">
                {current.character}
              </span>
              <span className="text-[15px]">{copy.countsAsWrong}</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleRevealHint}
              className="pg-btn pg-btn-small"
              data-testid="kanji-tracing-reveal-hint-btn"
            >
              <MaterialIcon name="visibility" size={20} />
              {copy.showHint}
            </button>
          )}
        </div>

        <div>
          <DrawingCanvas key={currentIndex} guide={hintRevealed ? glyphs : []} />
        </div>

        {/* This is the drawing test: the stroke order lives on the learn page. */}
        <Link href="/kanji/aprender" className="pg-link justify-self-start self-start">
          {copy.strokeOrderLink}
        </Link>
      </div>

      <AnswerBar outcome={null} hint={copy.drawFromMemory}>
        <button type="button" onClick={() => next()} className="pg-btn">
          {copy.skip}
        </button>
        {/* A button for each character, so a double tap does not count the next one as well (utils/taps.ts). */}
        <button key={current.id} type="button" onClick={handlePracticed} className="pg-btn pg-btn-primary" data-testid="kanji-tracing-practiced">
          {copy.markPracticed}
        </button>
      </AnswerBar>
    </div>
  );
}
