import { useMemo, useState } from 'react';
import { Japanese } from '@/components/ui/Japanese';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { Sticker } from '../practice/Sticker';
import { Pose } from '../ui/Pose';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import { useRegisterActiveSession } from '../../contexts/ActiveSessionContext';
import { PASS_SCORE } from '../../data/path/score';
import type { QuizQuestion } from '../../types/path';
import { QuizCard, answerOf } from './QuizCard';

interface LessonQuizProps {
  questions: QuizQuestion[];
  /** Called once per finished attempt, with the score 0–100. */
  onFinish: (score: number) => void;
}

type Phase = 'intro' | 'asking' | 'result';

/** A lesson's quiz: one question at a time, feedback after each, then the score and the questions missed. */
export function LessonQuiz({ questions, onFinish }: LessonQuizProps) {
  const t = useStrings().path.quiz;
  const { locale } = useLocale();
  const [phase, setPhase] = useState<Phase>('intro');
  const [index, setIndex] = useState(0);
  /** Which questions were answered right, in order. */
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [attempt, setAttempt] = useState(0);

  useRegisterActiveSession(phase === 'asking');

  const score = useMemo(() => {
    if (answers.length === 0) return 0;
    return Math.round((answers.filter(Boolean).length / questions.length) * 100);
  }, [answers, questions]);

  const start = () => {
    setPhase('asking');
    setIndex(0);
    setAnswers([]);
    setAttempt(a => a + 1);
  };

  const advance = () => {
    if (index + 1 < questions.length) {
      setIndex(index + 1);
      return;
    }
    setPhase('result');
    onFinish(score);
  };

  if (phase === 'intro') {
    return (
      <div className="grid gap-4 justify-items-start">
        <p className="text-lg text-(--color-text-secondary)">{t.intro(questions.length, PASS_SCORE)}</p>
        <button type="button" onClick={start} className="pg-btn pg-btn-primary" data-testid="path-quiz-start">
          {t.start}
          <MaterialIcon name="arrow_forward" size={20} />
        </button>
      </div>
    );
  }

  if (phase === 'result') {
    const passed = score >= PASS_SCORE;
    const missed = questions.filter((q, i) => !answers[i]);
    return (
      <div className="grid gap-4" data-testid="path-quiz-result">
        <div className="grid grid-cols-[96px_minmax(0,1fr)] items-end gap-5 border-b border-pg-line-2">
          {passed ? <Pose pose="celebrate" /> : <Sticker pose="crying" className="w-full h-auto" />}
          <div className="pb-4">
            <p className={`text-[30px] font-black leading-tight ${passed ? 'text-pg-green-ink' : ''}`}>{t.resultTitle(score)}</p>
            <p className="text-(--color-text-secondary)">{passed ? t.passed : t.failed}</p>
          </div>
        </div>
        {missed.length > 0 && (
          <div className="grid gap-2">
            <h3 className="text-xl font-bold">{t.review}</h3>
            <ul className="pg-ruled">
              {missed.map(q => (
                <li key={q.id} className="grid gap-1 py-4">
                  <p className="font-bold">{q.prompt[locale]}</p>
                  {q.japanese && <p lang="ja" className="font-japanese text-xl"><Japanese text={q.japanese} /></p>}
                  <p>
                    <span className="text-(--color-text-secondary)">{t.answerWas} </span>
                    <strong className="text-pg-green-ink">{answerOf(q, locale)}</strong>
                  </p>
                  <p className="text-(--color-text-secondary) leading-relaxed">{q.explanation}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
        <button type="button" onClick={start} className="pg-btn justify-self-start" data-testid="path-quiz-retry">
          <MaterialIcon name="replay" size={20} />
          {t.retry}
        </button>
      </div>
    );
  }

  return (
    <QuizCard
      key={`${attempt}-${index}`}
      question={questions[index]}
      index={index}
      total={questions.length}
      onAnswer={correct => setAnswers(prev => [...prev, correct])}
      onNext={advance}
      nextLabel={index + 1 < questions.length ? t.next : t.finish}
    />
  );
}
