import { useState, useCallback, useMemo } from 'react';
import type { KanjiItem } from '../../../types/kanji';
import { kanji as allKanji } from '../../../data/kanji';
import { shuffle } from '../../../utils/scoring';
import { recordKanjiAttempt } from '../../../services/progress/progress.local';
import { useKanaQueue } from '../../../hooks/useKanaQueue';
import { Ask } from '../../practice/Ask';
import { SessionStats } from '../../practice/SessionStats';
import { ChoiceList } from '../../practice/ChoiceList';
import { AnswerBar, NextButton, useFeedbackTitle } from '../../practice/AnswerBar';
import { useLocale, useStrings } from '../../../contexts/LocaleContext';
import { meaningIn } from '../../../strings/locale';

interface MultipleChoiceModeProps {
  items: KanjiItem[];
}

export function MultipleChoiceMode({ items }: MultipleChoiceModeProps) {
  const { current, sessionCorrect, sessionTotal, sessionAccuracy, registerResult, next } = useKanaQueue(items, 'kanji');
  /** Id of the kanji whose meaning was picked. */
  const [selected, setSelected] = useState<string | null>(null);
  const t = useStrings();
  const copy = t.kanji.multipleChoice;
  const { locale } = useLocale();

  /** The current kanji plus three of its level whose meaning reads differently in this locale. */
  const options = useMemo<KanjiItem[]>(() => {
    if (!current) return [];
    const currentMeaning = meaningIn(current, locale);
    const pool = allKanji.filter(k => k.jlptLevel === current.jlptLevel && meaningIn(k, locale) !== currentMeaning);
    const distractors = shuffle(pool).slice(0, 3);
    return shuffle([current, ...distractors]);
  }, [current, locale]);

  const handleSelect = useCallback((optionId: string) => {
    if (!current || selected) return;
    setSelected(optionId);
    const isCorrect = optionId === current.id;
    recordKanjiAttempt(current.id, isCorrect, { mode: 'multiple_choice', jlptLevel: current.jlptLevel });
    registerResult(isCorrect);
  }, [current, selected, registerResult]);

  const handleNext = useCallback(() => {
    setSelected(null);
    next();
  }, [next]);

  const outcome = selected === null || !current ? null : selected === current.id ? 'correct' : 'wrong';
  const title = useFeedbackTitle(outcome, sessionTotal);

  if (!current) {
    return <p className="pg-statement text-(--color-text-secondary)">{t.kanji.session.empty}</p>;
  }

  return (
    <div className="grid gap-[18px]">
      <Ask text={current.character} answer={meaningIn(current, locale)} outcome={outcome} data-testid="kanji-mc-character-display">
        <ChoiceList
          legend={copy.prompt}
          choices={options.map(option => ({
            id: option.id,
            label: meaningIn(option, locale),
            // meaningPt is fixed data, not the translated label, so the test id is the same in every locale.
            'data-testid': `kanji-mc-option-${option.meaningPt}`,
          }))}
          selectedId={selected}
          correctId={current.id}
          onPick={handleSelect}
        />
      </Ask>

      <AnswerBar
        outcome={outcome}
        hint={t.practice.pickHint}
        title={title}
        message={outcome === 'wrong' ? t.practice.answerWas(meaningIn(current, locale)) : t.practice.correctMessage}
      >
        {outcome && <NextButton outcome={outcome} onClick={handleNext} data-testid="kanji-mc-next-btn" />}
      </AnswerBar>

      <SessionStats correct={sessionCorrect} total={sessionTotal} accuracy={sessionAccuracy} />
    </div>
  );
}
