import { useState, useCallback, useMemo } from 'react';
import type { KanaItem } from '../../../types/kana';
import { allKana } from '../../../data/kana';
import { shuffle } from '../../../utils/scoring';
import { recordKanaAttempt } from '../../../services/progress/progress.local';
import { useKanaQueue } from '../../../hooks/useKanaQueue';
import { SessionStats } from '../../practice/SessionStats';
import { ChoiceList } from '../../practice/ChoiceList';
import { AnswerBar, NextButton, useFeedbackTitle } from '../../practice/AnswerBar';
import { useStrings } from '../../../contexts/LocaleContext';

interface MultipleChoiceModeProps {
  items: KanaItem[];
}

// Deduplicate by romaji before picking distractors so pairs sharing a reading
// (e.g. じ/ぢ, ず/づ) never produce duplicate ChoiceList keys or buttons.
export function buildKanaOptions(current: KanaItem, pool: KanaItem[] = allKana): string[] {
  const distinctRomaji = [
    ...new Set(
      pool
        .filter(k => k.script === current.script && k.romaji !== current.romaji)
        .map(k => k.romaji),
    ),
  ];
  const distractors = shuffle(distinctRomaji).slice(0, 3);
  return shuffle([current.romaji, ...distractors]);
}

export function MultipleChoiceMode({ items }: MultipleChoiceModeProps) {
  const { current, sessionCorrect, sessionTotal, sessionAccuracy, registerResult, next } = useKanaQueue(items);
  const [selected, setSelected] = useState<string | null>(null);
  const strings = useStrings();
  const t = strings.kana;
  const p = strings.practice;

  const options = useMemo(() => (current ? buildKanaOptions(current) : []), [current]);

  const handleSelect = useCallback((romaji: string) => {
    if (!current || selected) return;
    setSelected(romaji);
    const isCorrect = romaji === current.romaji;
    recordKanaAttempt(current.id, isCorrect, { mode: 'multiple_choice', group: current.group });
    registerResult(isCorrect);
  }, [current, selected, registerResult]);

  const handleNext = useCallback(() => {
    setSelected(null);
    next();
  }, [next]);

  const outcome = selected === null || !current ? null : selected === current.romaji ? 'correct' : 'wrong';
  const title = useFeedbackTitle(outcome, sessionTotal);

  if (!current) {
    return <p className="pg-statement text-center text-(--color-text-secondary)">{t.trainer.noItems}</p>;
  }

  return (
    <div className="grid gap-[18px]">
      <div className="pg-statement grid place-items-center py-6 lg:py-8">
        <span
          key={current.id}
          lang="ja"
          className="font-japanese select-none leading-none text-[6.5rem] sm:text-[8rem] animate-in fade-in zoom-in-95 duration-200"
          data-testid="kana-mc-character-display"
        >
          {current.character}
        </span>
      </div>

      <ChoiceList
        legend={t.multipleChoice.prompt}
        choices={options.map(romaji => ({ id: romaji, label: romaji, 'data-testid': `kana-mc-option-${romaji}` }))}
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
        message={outcome === 'wrong' ? p.answerWas(current.romaji) : p.correctMessage}
      >
        {outcome && <NextButton outcome={outcome} onClick={handleNext} data-testid="kana-mc-next-btn" />}
      </AnswerBar>

      <SessionStats correct={sessionCorrect} total={sessionTotal} accuracy={sessionAccuracy} />
    </div>
  );
}
