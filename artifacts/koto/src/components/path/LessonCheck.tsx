import { useMemo, useState } from 'react';
import { Japanese } from '@/components/ui/Japanese';
import { useSpeak } from '../../hooks/useSpeak';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import type { ChoiceQuestion } from '../../types/path';
import { Clock } from './Clock';
import { shuffled } from './shuffled';
import { speakable } from './speakable';

/** One question in the middle of a lesson, right after what it is about. The learner tries until it is right. */
export function LessonCheck({ question }: { question: ChoiceQuestion }) {
  const t = useStrings().path.lesson;
  const { locale } = useLocale();
  const speak = useSpeak();
  const order = useMemo(() => shuffled(question.options.map((_, i) => i)), [question]);
  const [tried, setTried] = useState<number[]>([]);
  const right = tried.includes(question.answer);

  const pick = (option: number) => {
    setTried(before => [...before, option]);
    if (option === question.answer && question.spoken) speak(speakable(question.spoken), 0.85);
  };

  return (
    <div className="pl-check" role="group" aria-label={question.prompt[locale]} data-testid="lesson-check">
      <p className="font-bold text-[17px] leading-snug">{question.prompt[locale]}</p>
      {question.clock && <Clock time={question.clock} />}
      {question.japanese && <p lang="ja" className="text-[24px] leading-snug"><Japanese text={question.japanese} /></p>}
      <div className="pl-check-options">
        {order.map(i => (
          <button
            key={i}
            type="button"
            className="pg-option"
            data-mark={tried.includes(i) ? (i === question.answer ? 'correct' : 'wrong') : undefined}
            disabled={right || tried.includes(i)}
            onClick={() => pick(i)}
            data-testid={i === question.answer ? 'lesson-check-right' : 'lesson-check-wrong'}
          >
            <span className="pg-option-body font-japanese">{question.options[i][locale]}</span>
          </button>
        ))}
      </div>
      <p role="status" className="min-h-[1.5em]">
        {right ? <><b>{t.right}</b> {question.explanation}</> : tried.length > 0 && <b>{t.tryAgain}</b>}
      </p>
    </div>
  );
}
