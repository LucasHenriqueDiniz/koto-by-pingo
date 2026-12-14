import { useMemo, useState } from 'react';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import { useRegisterActiveSession } from '../../contexts/ActiveSessionContext';
import { PASS_SCORE } from '../../data/path/score';
import type { QuizQuestion } from '../../types/path';

interface LessonQuizProps {
  questions: QuizQuestion[];
  /** Called once per finished attempt, with the score 0–100. */
  onFinish: (score: number) => void;
}

type Phase = 'intro' | 'asking' | 'result';

/**
 * A fresh order for each question's options, drawn on every attempt. The data is free to put the
 * answer first; the learner should never be able to rely on its position.
 */
function shuffledOrders(questions: QuizQuestion[]): number[][] {
  return questions.map(q => {
    const order = q.options.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
  });
}

/** A lesson's quiz: one question at a time, feedback after each, then the score and the questions missed. */
export function LessonQuiz({ questions, onFinish }: LessonQuizProps) {
  const t = useStrings().path.quiz;
  const { locale } = useLocale();
  const [phase, setPhase] = useState<Phase>('intro');
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  /** Display order of each question's options; answers stay indexes into `options`. */
  const [orders, setOrders] = useState<number[][]>([]);

  useRegisterActiveSession(phase === 'asking');

  const question = questions[index];
  const score = useMemo(() => {
    if (answers.length === 0) return 0;
    const right = answers.filter((answer, i) => answer === questions[i].answer).length;
    return Math.round((right / questions.length) * 100);
  }, [answers, questions]);

  const start = () => {
    setOrders(shuffledOrders(questions));
    setPhase('asking');
    setIndex(0);
    setSelected(null);
    setAnswers([]);
  };

  const choose = (option: number) => {
    if (selected !== null) return;
    setSelected(option);
    setAnswers(prev => [...prev, option]);
  };

  const advance = () => {
    if (index + 1 < questions.length) {
      setIndex(index + 1);
      setSelected(null);
      return;
    }
    const right = answers.filter((answer, i) => answer === questions[i].answer).length;
    const finalScore = Math.round((right / questions.length) * 100);
    setPhase('result');
    onFinish(finalScore);
  };

  if (phase === 'intro') {
    return (
      <div className="space-y-3">
        <p className="text-sm text-[--color-text-secondary]">{t.intro(questions.length, PASS_SCORE)}</p>
        <button
          type="button"
          onClick={start}
          className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-opacity"
          data-testid="path-quiz-start"
        >
          {t.start}
        </button>
      </div>
    );
  }

  if (phase === 'result') {
    const passed = score >= PASS_SCORE;
    const missed = questions.filter((q, i) => answers[i] !== q.answer);
    return (
      <div className="space-y-4" data-testid="path-quiz-result">
        <div className={`rounded-xl px-4 py-3 ${passed ? 'bg-[#DCFCE7] text-[#166534]' : 'bg-muted text-foreground'}`}>
          <p className="font-heading text-lg font-bold">{t.resultTitle(score)}</p>
          <p className="text-sm">{passed ? t.passed : t.failed}</p>
        </div>
        {missed.length > 0 && (
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[--color-text-secondary]">{t.review}</p>
            {missed.map(q => (
              <div key={q.id} className="border border-border rounded-xl px-4 py-3 space-y-1">
                <p className="text-sm font-semibold">{q.prompt[locale]}</p>
                {q.japanese && <p className="font-japanese text-base">{q.japanese}</p>}
                <p className="text-sm">
                  <span className="text-[--color-text-secondary]">{t.answerWas} </span>
                  <span className="font-semibold">{q.options[q.answer][locale]}</span>
                </p>
                <p className="text-sm text-[--color-text-secondary] leading-relaxed">{q.explanation}</p>
              </div>
            ))}
          </div>
        )}
        <button
          type="button"
          onClick={start}
          className="px-6 py-3 rounded-full border border-border bg-background font-bold text-sm hover:border-primary hover:text-primary transition-colors"
          data-testid="path-quiz-retry"
        >
          {t.retry}
        </button>
      </div>
    );
  }

  const answered = selected !== null;
  const isRight = answered && selected === question.answer;

  return (
    <div className="space-y-4" data-testid="path-quiz">
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-[--color-text-secondary]">
        {t.question(index + 1, questions.length)}
      </p>
      <p className="text-base font-semibold text-foreground">{question.prompt[locale]}</p>
      {question.japanese && <p className="font-japanese text-2xl text-foreground">{question.japanese}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {(orders[index] ?? question.options.map((_, i) => i)).map((i, position) => {
          const option = question.options[i];
          let cls = 'border-border bg-card hover:bg-muted';
          if (answered) {
            if (i === question.answer) cls = 'border-[#2F9E44] bg-[#DCFCE7] text-[#166534]';
            else if (i === selected) cls = 'border-[#E5484D] bg-[#FFE5E7] text-[#B4232A]';
            else cls = 'border-border bg-card opacity-50';
          }
          return (
            <button
              key={i}
              type="button"
              onClick={() => choose(i)}
              disabled={answered}
              className={`border-2 rounded-xl px-4 py-3 text-left text-sm font-semibold transition-all font-japanese ${cls}`}
              // The position on screen, not the option's index in the data: index 0 is always the answer.
              data-testid={`path-quiz-option-${position}`}
            >
              {option[locale]}
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="space-y-3">
          <p className={`text-sm font-bold flex items-center gap-1.5 ${isRight ? 'text-[#00846d]' : 'text-[#ba1a1a]'}`}>
            <MaterialIcon name={isRight ? 'check_circle' : 'error'} filled size={18} />
            {isRight ? t.correct : t.wrong}
          </p>
          <p className="text-sm text-[--color-text-secondary] leading-relaxed">{question.explanation}</p>
          <button
            type="button"
            onClick={advance}
            autoFocus
            className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-opacity"
            data-testid="path-quiz-next"
          >
            {index + 1 < questions.length ? t.next : t.finish}
          </button>
        </div>
      )}
    </div>
  );
}
