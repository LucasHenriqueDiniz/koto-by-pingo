import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Japanese } from '@/components/ui/Japanese';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { ChoiceList } from '../practice/ChoiceList';
import { AnswerBar, NextButton, useFeedbackTitle } from '../practice/AnswerBar';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import { useSpeak } from '../../hooks/useSpeak';
import type { Locale } from '../../strings/locale';
import type { QuizQuestion } from '../../types/path';
import { BuildSentence, isBuilt } from './BuildSentence';
import { Clock } from './Clock';
import { shuffled } from './shuffled';
import { speakable } from './speakable';

export const answerOf = (q: QuizQuestion, locale: Locale) => ('options' in q ? q.options[q.answer][locale] : q.pieces.join(' '));

interface QuizCardProps {
  question: QuizQuestion;
  /** Its place in the run, from 0. */
  index: number;
  total: number;
  onAnswer: (correct: boolean) => void;
  onNext: () => void;
  nextLabel: string;
  /** Over the question: the lesson it comes from. */
  source?: ReactNode;
  /** Under the explanation, once answered. */
  after?: ReactNode;
}

/**
 * One question of a lesson, from the asking to its explanation. Give it a `key` per question and attempt: the
 * options, or the pieces, are shuffled once when it appears, because the data is free to put the answer first.
 */
export function QuizCard({ question, index, total, onAnswer, onNext, nextLabel, source, after }: QuizCardProps) {
  const strings = useStrings();
  const t = strings.path.quiz;
  const p = strings.practice;
  const { locale } = useLocale();
  const speak = useSpeak();
  const parts = 'options' in question ? question.options : [...question.pieces, ...question.extra];
  const [order] = useState(() => shuffled(parts.map((_, i) => i)));
  const [selected, setSelected] = useState<number | null>(null);
  const [built, setBuilt] = useState<number[]>([]);
  const [outcome, setOutcome] = useState<'correct' | 'wrong' | null>(null);
  const title = useFeedbackTitle(outcome, index);
  const prompt = useRef<HTMLParagraphElement>(null);
  const { spoken } = question;

  // The button that brought this question is gone: a screen reader goes on from the question.
  useEffect(() => {
    if (index > 0) prompt.current?.focus({ preventScroll: true });
  }, [index]);

  const answer = (correct: boolean) => {
    setOutcome(correct ? 'correct' : 'wrong');
    onAnswer(correct);
  };

  return (
    <div className="grid gap-[18px]" data-testid="path-quiz">
      <div className="flex items-center gap-3">
        <div className="pg-progress flex-1" aria-hidden="true">
          <span style={{ width: `${Math.round(((index + (outcome ? 1 : 0)) / total) * 100)}%` }} />
        </div>
        <span aria-hidden="true" className="font-hand text-[19px] text-(--color-text-secondary) whitespace-nowrap">{t.question(index + 1, total)}</span>
      </div>

      <div className="pg-statement grid gap-2">
        {source}
        <p ref={prompt} tabIndex={-1} className="text-xl font-bold outline-none"><span className="sr-only">{t.question(index + 1, total)}. </span>{question.prompt[locale]}</p>
        {question.clock && <Clock time={question.clock} />}
        {question.japanese && <p lang="ja" className="font-japanese text-3xl"><Japanese text={question.japanese} /></p>}
      </div>

      {'options' in question ? (
        <ChoiceList
          legend={t.pick}
          choices={order.map((i, position) => ({
            id: String(i),
            label: question.options[i][locale],
            // The position on screen, not the option's index in the data: index 0 is always the answer.
            'data-testid': `path-quiz-option-${position}`,
          }))}
          selectedId={outcome ? String(selected) : null}
          correctId={String(question.answer)}
          onPick={id => {
            if (outcome) return;
            setSelected(Number(id));
            answer(Number(id) === question.answer);
          }}
          bodyClassName="font-japanese"
        />
      ) : (
        <BuildSentence pieces={order.map(i => parts[i] as string)} chosen={built} onChange={setBuilt} outcome={outcome} />
      )}

      {outcome && (
        <div className="pg-explain">
          <p className="pg-explain-title">{t.explanation}</p>
          <p>{question.explanation}</p>
          {spoken && (
            <button type="button" className="pg-btn mt-3" onClick={() => speak(speakable(spoken), 0.85)}>
              <MaterialIcon name="volume_up" size={22} />
              <span lang="ja" className="font-japanese">{spoken.japanese}</span>
            </button>
          )}
          {after}
        </div>
      )}

      <AnswerBar
        outcome={outcome}
        hint={'options' in question ? p.pickHint : t.buildHint}
        title={title}
        message={outcome === 'wrong' ? p.answerWas(answerOf(question, locale).replace(/[。.]$/, '')) : p.correctMessage}
      >
        {!outcome && !('options' in question) && (
          <button
            type="button"
            className="pg-btn pg-btn-primary"
            disabled={built.length === 0}
            onClick={() => answer(isBuilt(question, built.map(i => parts[order[i]] as string)))}
            data-testid="path-quiz-check"
          >
            {t.check}
          </button>
        )}
        {outcome && <NextButton outcome={outcome} onClick={onNext} label={nextLabel} data-testid="path-quiz-next" />}
      </AnswerBar>
    </div>
  );
}
