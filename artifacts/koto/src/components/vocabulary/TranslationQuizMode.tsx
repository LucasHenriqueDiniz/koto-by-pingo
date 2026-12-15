import { useState, useCallback, useEffect } from 'react';
import type { VocabularyWord } from '../../types/vocabulary';
import { shuffle } from '../../utils/scoring';
import { recordWordAttempt } from '../../services/progress/progress.local';
import { ChoiceList } from '../practice/ChoiceList';
import { AnswerBar, NextButton, useFeedbackTitle } from '../practice/AnswerBar';
import { SessionStats } from '../practice/SessionStats';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import { meaningIn } from '../../strings/locale';

interface TranslationQuizModeProps {
  words: VocabularyWord[];
  onAttempt?: (correct: boolean) => void;
}

/** The answer plus three distractors; each option shows its meaning in the current locale and is checked by id. */
function buildMeaningOptions(correct: VocabularyWord, pool: VocabularyWord[]): VocabularyWord[] {
  const distractors = shuffle(pool.filter(w => w.id !== correct.id)).slice(0, 3);
  return shuffle([correct, ...distractors]);
}

export function TranslationQuizMode({ words, onAttempt }: TranslationQuizModeProps) {
  const strings = useStrings();
  const t = strings.vocabulary;
  const p = strings.practice;
  const { locale } = useLocale();
  const [queue] = useState(() => shuffle([...words]));
  const [index, setIndex] = useState(0);
  const [options, setOptions] = useState<VocabularyWord[]>(() =>
    buildMeaningOptions(queue[0], words)
  );
  const [selected, setSelected] = useState<string | null>(null);
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);

  const current = queue[index % queue.length];
  const title = useFeedbackTitle(selected === null ? null : selected === current.id ? 'correct' : 'wrong', total);

  useEffect(() => {
    setOptions(buildMeaningOptions(current, words));
    setSelected(null);
  }, [index, current, words]);

  const handleSelect = useCallback((optionId: string) => {
    if (selected) return;
    setSelected(optionId);
    const isCorrect = optionId === current.id;
    recordWordAttempt({
      wordId: current.id,
      correct: isCorrect,
      weakReason: isCorrect ? undefined : 'meaning',
      mode: 'translation_quiz',
    });
    setTotal(t => t + 1);
    if (isCorrect) setCorrect(c => c + 1);
    onAttempt?.(isCorrect);
  }, [selected, current, onAttempt]);

  const handleNext = useCallback(() => {
    setIndex(i => i + 1);
  }, []);

  const outcome = selected === null ? null : selected === current.id ? 'correct' : 'wrong';

  return (
    <div className="grid gap-[18px]">
      <div className="pg-statement grid justify-items-center gap-1 py-6 lg:py-8 text-center" data-testid="translation-quiz-question">
        <span key={current.id} lang="ja" className="font-japanese text-6xl leading-tight animate-in fade-in zoom-in-95 duration-200">
          {current.japanese}
        </span>
        {current.japanese !== current.kana && (
          <span lang="ja" className="font-japanese text-xl font-bold text-[--color-text-secondary]">{current.kana}</span>
        )}
      </div>

      <ChoiceList
        legend={t.session.meaningQuestion}
        choices={options.map(option => ({
          id: option.id,
          label: meaningIn(option, locale),
          'data-testid': `translation-quiz-option-${option.id}`,
        }))}
        selectedId={selected}
        correctId={current.id}
        onPick={handleSelect}
      />

      <AnswerBar
        outcome={outcome}
        hint={p.pickHint}
        title={title}
        message={outcome === 'wrong' ? p.answerWas(meaningIn(current, locale)) : p.correctMessage}
      >
        {outcome && <NextButton outcome={outcome} onClick={handleNext} label={t.session.next} data-testid="translation-quiz-next-btn" />}
      </AnswerBar>

      <SessionStats correct={correct} total={total} accuracy={total > 0 ? Math.round((correct / total) * 100) : 0} />
    </div>
  );
}
