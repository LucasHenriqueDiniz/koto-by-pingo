import { useState, useCallback, useEffect, useMemo } from 'react';
import type { KanaItem } from '../../../types/kana';
import { kanaWords, type KanaWord } from '../../../data/kanaWords';
import { hiragana } from '../../../data/kana';
import { shuffle } from '../../../utils/scoring';
import { recordKanaAttempt } from '../../../services/progress/progress.local';
import { useKanaQueue } from '../../../hooks/useKanaQueue';
import { SessionStats } from '../../practice/SessionStats';
import { AnswerBar, NextButton, useFeedbackTitle } from '../../practice/AnswerBar';
import { useLocale, useStrings } from '../../../contexts/LocaleContext';
import { meaningIn } from '../../../strings/locale';

interface WordBuilderModeProps {
  items: KanaItem[];
}

interface BlockItem {
  uid: string;
  kanaId: string;
  character: string;
}

function buildBlocks(word: KanaWord): BlockItem[] {
  const correctBlocks: BlockItem[] = word.kanaIds.map((id, i) => {
    const kana = hiragana.find(k => k.id === id);
    return { uid: `${id}-${i}`, kanaId: id, character: kana?.character ?? '' };
  });

  const usedIds = new Set(word.kanaIds);
  const distractorPool = shuffle(hiragana.filter(k => !usedIds.has(k.id)));
  const distractorCount = Math.min(2, Math.max(0, 8 - correctBlocks.length));
  const distractors: BlockItem[] = distractorPool.slice(0, distractorCount).map((k, i) => ({
    uid: `d-${k.id}-${i}`,
    kanaId: k.id,
    character: k.character,
  }));

  return shuffle([...correctBlocks, ...distractors]);
}

export function WordBuilderMode({ items }: WordBuilderModeProps) {
  const ids = useMemo(() => new Set(items.map(k => k.id.replace(/^k-/, 'h-'))), [items]);
  const availableWords = useMemo(() => {
    const filtered = kanaWords.filter(w => w.kanaIds.every(id => ids.has(id)));
    return filtered.length > 0 ? filtered : kanaWords;
  }, [ids]);

  const { current, currentIndex, sessionCorrect, sessionTotal, sessionAccuracy, registerResult, next } = useKanaQueue<KanaWord>(availableWords);

  const [blocks, setBlocks] = useState<BlockItem[]>([]);
  const [selected, setSelected] = useState<BlockItem[]>([]);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [hintShown, setHintShown] = useState(false);
  const strings = useStrings();
  const t = strings.kana;
  const p = strings.practice;
  const { locale } = useLocale();
  const title = useFeedbackTitle(feedback === 'idle' ? null : feedback, sessionTotal);

  useEffect(() => {
    if (current) {
      setBlocks(buildBlocks(current));
      setSelected([]);
      setFeedback('idle');
      setHintShown(false);
    }
    // By the round, not the word: with one word in the queue the next round has the same one.
  }, [current, currentIndex]);

  const handleBlockClick = useCallback((block: BlockItem) => {
    if (feedback !== 'idle') return;
    setSelected(prev => [...prev, block]);
    setBlocks(prev => prev.filter(b => b.uid !== block.uid));
  }, [feedback]);

  const handleRemoveSelected = useCallback((block: BlockItem) => {
    if (feedback !== 'idle') return;
    setSelected(prev => prev.filter(b => b.uid !== block.uid));
    setBlocks(prev => [...prev, block]);
  }, [feedback]);

  const handleCheck = useCallback(() => {
    if (!current || selected.length !== current.kanaIds.length) return;
    const isCorrect = selected.every((b, i) => b.kanaId === current.kanaIds[i]);
    setFeedback(isCorrect ? 'correct' : 'wrong');
    for (const kanaId of current.kanaIds) {
      const kana = hiragana.find(k => k.id === kanaId);
      if (kana) recordKanaAttempt(kana.id, isCorrect, { mode: 'word_builder', group: kana.group });
    }
    registerResult(isCorrect);
  }, [current, selected, registerResult]);

  if (!current) {
    return <p className="pg-statement text-center text-(--color-text-secondary)">{t.wordBuilder.noWords}</p>;
  }

  const outcome = feedback === 'idle' ? null : feedback;

  return (
    <div className="grid gap-[18px]">
      <div className="pg-statement grid justify-items-center gap-2 text-center">
        <p className="text-lg font-bold text-(--color-text-secondary)">
          {t.wordBuilder.buildPrompt}<strong className="text-foreground font-black">{meaningIn(current, locale)}</strong>
        </p>
        {feedback === 'idle' && (
          hintShown ? (
            <p className="text-sm font-bold font-mono text-pg-sky-ink" data-testid="kana-word-builder-hint">
              {current.romaji}
            </p>
          ) : (
            <button
              type="button"
              onClick={() => setHintShown(true)}
              className="text-sm font-extrabold text-pg-sky-ink hover:underline"
              data-testid="kana-word-builder-hint-btn"
            >
              {t.wordBuilder.showHint}
            </button>
          )
        )}
        <div className="flex gap-2 justify-center flex-wrap min-h-16 pt-2" data-testid="kana-word-builder-slots">
          {Array.from({ length: current.kanaIds.length }).map((_, i) => {
            const block = selected[i];
            return (
              <button
                key={i}
                type="button"
                onClick={() => block && handleRemoveSelected(block)}
                disabled={!block || feedback !== 'idle'}
                lang="ja"
                className={`size-14 grid place-items-center rounded-[14px] border-2 font-japanese text-3xl transition-colors ${
                  outcome === 'correct'
                    ? 'border-pg-green-line bg-pg-green-wash text-pg-green-ink'
                    : outcome === 'wrong'
                      ? 'border-pg-red-line bg-pg-red-wash text-pg-red-ink'
                      : block
                        ? 'border-pg-sky-line bg-pg-sky-wash'
                        : 'border-dashed border-pg-line-2 bg-[var(--pg-ice)]'
                }`}
                data-testid={`kana-word-builder-slot-${i}`}
              >
                {block?.character ?? ''}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex gap-2 flex-wrap justify-center" data-testid="kana-word-builder-blocks">
        {blocks.map(block => (
          <button
            key={block.uid}
            type="button"
            onClick={() => handleBlockClick(block)}
            disabled={feedback !== 'idle'}
            lang="ja"
            className="pg-option size-14 !p-0 justify-center font-japanese text-3xl"
            data-testid={`kana-word-builder-block-${block.uid}`}
          >
            {block.character}
          </button>
        ))}
      </div>

      <AnswerBar
        outcome={outcome}
        hint={t.wordBuilder.hint}
        title={title}
        message={outcome === 'wrong' ? p.answerWas(`${current.word} (${current.romaji})`) : p.correctMessage}
      >
        {outcome ? (
          <NextButton outcome={outcome} onClick={next} label={t.wordBuilder.nextWord} data-testid="kana-word-builder-next-btn" />
        ) : (
          <button
            type="button"
            onClick={handleCheck}
            disabled={selected.length !== current.kanaIds.length}
            className="pg-btn pg-btn-primary"
            data-testid="kana-word-builder-check-btn"
          >
            {t.trainer.check}
          </button>
        )}
      </AnswerBar>

      <SessionStats correct={sessionCorrect} total={sessionTotal} accuracy={sessionAccuracy} />
    </div>
  );
}
