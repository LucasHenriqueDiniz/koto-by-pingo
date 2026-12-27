import { useState, useCallback, useEffect } from 'react';
import type { VocabularyWord } from '../../types/vocabulary';
import { useQuestionInView } from '../../hooks/useTopOf';
import { shuffle } from '../../utils/scoring';
import { readingOptions } from '../../utils/words';
import { recordWordAttempt } from '../../services/progress/progress.local';
import { ChoiceList } from '../practice/ChoiceList';
import { AnswerBar, NextButton, useFeedbackTitle } from '../practice/AnswerBar';
import { Ask } from '../practice/Ask';
import { SessionStats } from '../practice/SessionStats';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import { meaningIn } from '../../strings/locale';

interface WordSelectionModeProps {
  words: VocabularyWord[];
  showTranslationHint: boolean;
  onAttempt?: (correct: boolean) => void;
}

export function WordSelectionMode({ words, showTranslationHint, onAttempt }: WordSelectionModeProps) {
  const strings = useStrings();
  const t = strings.vocabulary;
  const p = strings.practice;
  const { locale } = useLocale();
  const [queue] = useState(() => shuffle([...words]));
  const [index, setIndex] = useState(0);
  useQuestionInView(index);
  const [options, setOptions] = useState<string[]>(() => readingOptions(queue[0]));
  const [selected, setSelected] = useState<string | null>(null);
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);

  const current = queue[index % queue.length];
  const title = useFeedbackTitle(selected === null ? null : selected === current.romaji ? 'correct' : 'wrong', total);

  useEffect(() => {
    setOptions(readingOptions(current));
    setSelected(null);
  }, [index, current]);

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

  // "konnichiwa" does not fit in half a phone: with a long one, the readings go one under the other.
  const hasLongReading = options.some(option => option.length > 6);

  return (
    <div className="grid gap-[18px]">
      <Ask
        text={current.japanese}
        note={showTranslationHint ? meaningIn(current, locale) : undefined}
        answer={showTranslationHint ? `${current.romaji} · ${meaningIn(current, locale)}` : current.romaji}
        outcome={outcome}
        data-testid="word-selection-question"
      >
        {showTranslationHint && <span className="sr-only">{meaningIn(current, locale)}</span>}
        <ChoiceList
          legend={t.session.readingQuestion}
          choices={options.map(option => ({ id: option, label: option, 'data-testid': `word-selection-option-${option}` }))}
          selectedId={selected}
          correctId={current.romaji}
          onPick={handleSelect}
          bodyClassName="font-hand text-[22px]"
          compact={!hasLongReading}
          columns={hasLongReading ? 1 : 2}
        />
      </Ask>

      <AnswerBar
        outcome={outcome}
        hint={p.pickHint}
        title={title}
        message={
          outcome === 'wrong' ? (
            <>
              {t.session.correctReadingWas} {current.romaji} (<span lang="ja" className="font-japanese">{current.kana}</span>).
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
