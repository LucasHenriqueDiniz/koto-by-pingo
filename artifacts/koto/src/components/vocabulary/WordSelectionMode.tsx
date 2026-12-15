import { useState, useCallback, useEffect } from 'react';
import type { VocabularyWord } from '../../types/vocabulary';
import { shuffle } from '../../utils/scoring';
import { recordWordAttempt } from '../../services/progress/progress.local';
import { ChoiceList } from '../practice/ChoiceList';
import { AnswerBar, NextButton, useFeedbackTitle } from '../practice/AnswerBar';
import { SessionStats } from '../practice/SessionStats';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import { meaningIn } from '../../strings/locale';

interface WordSelectionModeProps {
  words: VocabularyWord[];
  showTranslationHint: boolean;
  onAttempt?: (correct: boolean) => void;
}

function buildReadingOptions(correct: VocabularyWord, pool: VocabularyWord[]): string[] {
  const distractors = shuffle(pool.filter(w => w.id !== correct.id))
    .slice(0, 3)
    .map(w => w.romaji);
  return shuffle([correct.romaji, ...distractors]);
}

export function WordSelectionMode({ words, showTranslationHint, onAttempt }: WordSelectionModeProps) {
  const strings = useStrings();
  const t = strings.vocabulary;
  const p = strings.practice;
  const { locale } = useLocale();
  const [queue] = useState(() => shuffle([...words]));
  const [index, setIndex] = useState(0);
  const [options, setOptions] = useState<string[]>(() => buildReadingOptions(queue[0], words));
  const [selected, setSelected] = useState<string | null>(null);
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);

  const current = queue[index % queue.length];
  const title = useFeedbackTitle(selected === null ? null : selected === current.romaji ? 'correct' : 'wrong', total);

  useEffect(() => {
    setOptions(buildReadingOptions(current, words));
    setSelected(null);
  }, [index, current, words]);

  const handleSelect = useCallback((option: string) => {
    if (selected) return;
    setSelected(option);
    const isCorrect = option === current.romaji;
    recordWordAttempt({
      wordId: current.id,
      correct: isCorrect,
      weakReason: isCorrect ? undefined : 'reading',
      mode: 'word_selection',
    });
    setTotal(t => t + 1);
    if (isCorrect) setCorrect(c => c + 1);
    onAttempt?.(isCorrect);
  }, [selected, current, onAttempt]);

  const handleNext = useCallback(() => {
    setIndex(i => i + 1);
  }, []);

  const outcome = selected === null ? null : selected === current.romaji ? 'correct' : 'wrong';

  return (
    <div className="grid gap-[18px]">
      <div className="pg-statement grid justify-items-center gap-2 py-6 lg:py-8 text-center" data-testid="word-selection-question">
        <span key={current.id} lang="ja" className="font-japanese text-6xl leading-tight animate-in fade-in zoom-in-95 duration-200">
          {current.japanese}
        </span>
        {showTranslationHint && (
          <span className="pg-chip">{meaningIn(current, locale)}</span>
        )}
      </div>

      <ChoiceList
        legend={t.session.readingQuestion}
        choices={options.map(option => ({ id: option, label: option, 'data-testid': `word-selection-option-${option}` }))}
        selectedId={selected}
        correctId={current.romaji}
        onPick={handleSelect}
        bodyClassName="font-mono text-lg"
        compact
      />

      <AnswerBar
        outcome={outcome}
        hint={p.pickHint}
        title={title}
        message={
          outcome === 'wrong' ? (
            <>
              {t.session.correctReadingWas} <span className="font-mono">{current.romaji}</span> (<span lang="ja" className="font-japanese">{current.kana}</span>).
            </>
          ) : (
            p.correctMessage
          )
        }
      >
        {outcome && <NextButton outcome={outcome} onClick={handleNext} label={t.session.next} data-testid="word-selection-next-btn" />}
      </AnswerBar>

      <SessionStats correct={correct} total={total} accuracy={total > 0 ? Math.round((correct / total) * 100) : 0} />
    </div>
  );
}
