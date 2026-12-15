import { useMemo, useState } from 'react';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { ChoiceList } from '../practice/ChoiceList';
import { AnswerBar, NextButton, useFeedbackTitle } from '../practice/AnswerBar';
import { Sticker } from '../practice/Sticker';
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
  const strings = useStrings();
  const t = strings.path.quiz;
  const p = strings.practice;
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

  const answered = selected !== null;
  const outcome = !answered ? null : selected === question.answer ? 'correct' : 'wrong';
  const title = useFeedbackTitle(outcome, index);

  if (phase === 'intro') {
    return (
      <div className="pg-panel justify-items-start">
        <p className="text-[15px] font-semibold text-[--color-text-secondary]">{t.intro(questions.length, PASS_SCORE)}</p>
        <button type="button" onClick={start} className="pg-btn pg-btn-primary" data-testid="path-quiz-start">
          {t.start}
          <MaterialIcon name="arrow_forward" size={20} />
        </button>
      </div>
    );
  }

  if (phase === 'result') {
    const passed = score >= PASS_SCORE;
    const missed = questions.filter((q, i) => answers[i] !== q.answer);
    return (
      <div className="grid gap-4" data-testid="path-quiz-result">
        <div
          className={`pg-panel grid-cols-[72px_minmax(0,1fr)] items-center ${passed ? 'border-pg-green-line bg-pg-green-wash shadow-[0_5px_0_var(--pg-green-line)]' : ''}`}
        >
          <Sticker pose={passed ? 'celebrate' : 'crying'} className="w-full h-auto" />
          <div className="grid gap-1">
            <p className={`text-2xl font-black ${passed ? 'text-pg-green-ink' : 'text-foreground'}`}>{t.resultTitle(score)}</p>
            <p className="text-[15px] font-semibold text-[--color-text-secondary]">{passed ? t.passed : t.failed}</p>
          </div>
        </div>
        {missed.length > 0 && (
          <div className="grid gap-3">
            <p className="pg-explain-title text-[--color-text-secondary]">{t.review}</p>
            {missed.map(q => (
              <div key={q.id} className="pg-card grid gap-1.5 px-5 py-4">
                <p className="text-[15px] font-extrabold">{q.prompt[locale]}</p>
                {q.japanese && <p lang="ja" className="font-japanese text-lg">{q.japanese}</p>}
                <p className="text-[15px] font-semibold">
                  <span className="text-[--color-text-secondary]">{t.answerWas} </span>
                  <span className="font-extrabold text-pg-green-ink">{q.options[q.answer][locale]}</span>
                </p>
                <p className="text-[15px] text-[--color-text-secondary] leading-relaxed">{q.explanation}</p>
              </div>
            ))}
          </div>
        )}
        <button type="button" onClick={start} className="pg-btn pg-btn-ghost justify-self-start" data-testid="path-quiz-retry">
          <MaterialIcon name="replay" size={20} />
          {t.retry}
        </button>
      </div>
    );
  }

  const order = orders[index] ?? question.options.map((_, i) => i);

  return (
    <div className="grid gap-[18px]" data-testid="path-quiz">
      <div className="flex items-center gap-3">
        <div className="pg-progress flex-1" aria-hidden="true">
          <span style={{ width: `${Math.round(((index + (answered ? 1 : 0)) / questions.length) * 100)}%` }} />
        </div>
        <span className="text-sm font-black text-[--color-text-secondary] whitespace-nowrap">{t.question(index + 1, questions.length)}</span>
      </div>

      <div className="pg-statement grid gap-2">
        <p className="text-lg font-extrabold">{question.prompt[locale]}</p>
        {question.japanese && <p lang="ja" className="font-japanese text-3xl">{question.japanese}</p>}
      </div>

      <ChoiceList
        legend={t.pick}
        choices={order.map((i, position) => ({
          id: String(i),
          label: question.options[i][locale],
          // The position on screen, not the option's index in the data: index 0 is always the answer.
          'data-testid': `path-quiz-option-${position}`,
        }))}
        selectedId={answered ? String(selected) : null}
        correctId={String(question.answer)}
        onPick={id => choose(Number(id))}
        bodyClassName="font-japanese"
      />

      {answered && (
        <div className="pg-explain">
          <p className="pg-explain-title">
            <MaterialIcon name="menu_book" size={18} />
            {t.explanation}
          </p>
          <p>{question.explanation}</p>
        </div>
      )}

      <AnswerBar
        outcome={outcome}
        hint={p.pickHint}
        title={title}
        message={outcome === 'wrong' ? p.answerWas(question.options[question.answer][locale]) : p.correctMessage}
      >
        {outcome && (
          <NextButton
            outcome={outcome}
            onClick={advance}
            label={index + 1 < questions.length ? t.next : t.finish}
            data-testid="path-quiz-next"
          />
        )}
      </AnswerBar>
    </div>
  );
}
