import { useState, useCallback, useEffect } from 'react';
import type { VocabularyWord } from '../../types/vocabulary';
import { useQuestionInView } from '../../hooks/useTopOf';
import { shuffle } from '../../utils/scoring';
import { meaningOptions } from '../../utils/words';
import { recordWordAttempt } from '../../services/progress/progress.local';
import { ChoiceList } from '../practice/ChoiceList';
import { AnswerBar, NextButton, useFeedbackTitle } from '../practice/AnswerBar';
import { Ask } from '../practice/Ask';
import { SessionStats } from '../practice/SessionStats';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import { meaningIn } from '../../strings/locale';

interface TranslationQuizModeProps {
  words: VocabularyWord[];
  onAttempt?: (correct: boolean) => void;
}

export function TranslationQuizMode({ words, onAttempt }: TranslationQuizModeProps) {
  const strings = useStrings();
  const t = strings.vocabulary;
  const p = strings.practice;
  const { locale } = useLocale();
  const [queue] = useState(() => shuffle([...words]));
  const [index, setIndex] = useState(0);
  useQuestionInView(index);
  const [options, setOptions] = useState<VocabularyWord[]>(() => meaningOptions(queue[0], locale));
  const [selected, setSelected] = useState<string | null>(null);
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);

  const current = queue[index % queue.length];
  const title = useFeedbackTitle(selected === null ? null : selected === current.id ? 'correct' : 'wrong', total);

  useEffect(() => {
    setOptions(meaningOptions(current, locale));
    setSelected(null);
  }, [index, current]);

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
  /** Stays after the answer: it is what the learner takes along with the meaning. */
  const reading = current.japanese !== current.kana ? <span lang="ja">{current.kana}</span> : undefined;

  return (
    <div className="grid gap-[18px]">
      <Ask
        text={current.japanese}
        note={reading}
        answer={<span>{reading}{reading && ' · '}{meaningIn(current, locale)}</span>}
        outcome={outcome}
        data-testid="translation-quiz-question"
      >
        {current.japanese !== current.kana && <span lang="ja" className="sr-only">{current.kana}</span>}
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
      </Ask>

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
