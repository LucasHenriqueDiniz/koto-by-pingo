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
    return <p className="pg-statement text-center text-(--color-text-secondary)">{t.kanji.session.empty}</p>;
  }

  const practiceCount = practiceMap[current.id] ?? 0;
  const readings = [current.onyomi.join('、'), current.kunyomi.join('、')].filter(Boolean).join(' · ');

  return (
    <div className="grid gap-[18px]">
      {/* This is the drawing test: the stroke order lives on the learn page. */}
      <Link href="/kanji/aprender" className="inline-flex items-center gap-1.5 text-sm font-extrabold text-pg-sky-ink hover:underline w-fit">
        <MaterialIcon name="info" size={18} />
        {copy.strokeOrderLink}
      </Link>

      <div className="pg-statement grid gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          {/* What to draw: the meaning and the readings. The kanji itself is the hint, and looking at it counts as a miss. */}
          <div className="grid gap-1 min-w-0">
            <p className="text-sm font-extrabold text-(--color-text-secondary)">{copy.draw}</p>
            <p className="text-2xl sm:text-3xl font-black leading-tight break-words" data-testid="kanji-tracing-prompt">{meaningIn(current, locale)}</p>
            {readings && <p lang="ja" className="font-japanese text-[15px] font-bold text-(--color-text-secondary)">{readings}</p>}
            {practiceCount > 0 && (
              <p className="text-sm font-bold text-(--color-text-secondary)">{copy.practicedPrefix}{practiceCount}×</p>
            )}
          </div>
          {hintRevealed ? (
            <div className="grid justify-items-end gap-1 flex-shrink-0">
              <span lang="ja" className="font-japanese text-6xl font-bold text-pg-red-ink leading-none" data-testid="kanji-tracing-character">
                {current.character}
              </span>
              <span className="text-sm font-bold text-pg-red-ink">{copy.countsAsWrong}</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleRevealHint}
              className="pg-btn pg-btn-ghost pg-btn-small flex-shrink-0"
              data-testid="kanji-tracing-reveal-hint-btn"
            >
              <MaterialIcon name="visibility" size={18} />
              {copy.showHint}
            </button>
          )}
        </div>

        <DrawingCanvas key={currentIndex} guide={hintRevealed ? glyphs : []} />
      </div>

      <AnswerBar outcome={null} hint={copy.drawFromMemory}>
        <button type="button" onClick={() => next()} className="pg-btn pg-btn-ghost">
          {copy.skip}
        </button>
        <button type="button" onClick={handlePracticed} className="pg-btn pg-btn-primary">
          {copy.markPracticed}
        </button>
      </AnswerBar>
    </div>
  );
}
