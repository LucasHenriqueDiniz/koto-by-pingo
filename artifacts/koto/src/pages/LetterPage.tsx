import { useEffect, useRef, useState } from 'react';
import { Link } from 'wouter';
import { PageTop, Sheet, Surface } from '../components/kit';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { Art } from '../components/scene/Art';
import { QuizCard } from '../components/path/QuizCard';
import { StepTitle } from '../components/path/StepTitle';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { useRegisterActiveSession } from '../contexts/ActiveSessionContext';
import { allPathSteps, stepHref } from '../data/path';
import { usePageSEO } from '../hooks/usePageSEO';
import { answerLetter, getLetter, timesReviewed } from '../services/review/lessons.local';

/** Today's questions: one from each lesson that is back, and another one of the lesson each time it returns. */
function openLetter() {
  const byId = new Map(allPathSteps().map(entry => [entry.step.id, entry]));
  return getLetter().flatMap(id => {
    const entry = byId.get(id);
    if (entry?.step.kind !== 'lesson') return [];
    const { quiz } = entry.step;
    return [{ ...entry, question: quiz[timesReviewed(id) % quiz.length] }];
  });
}

/** /trilha/cartinha: Pingo's letter, up to three questions about lessons passed days ago. It takes nothing back: a lesson stays done. */
export function LetterPage() {
  const strings = useStrings();
  const t = strings.path.letter;
  const { locale } = useLocale();
  const [letter] = useState(openLetter);
  const [index, setIndex] = useState(0);
  /** In how many days each lesson is back, and whether it was right, in the order of the letter. */
  const [answers, setAnswers] = useState<{ correct: boolean; days: number }[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const ended = index >= letter.length;

  usePageSEO(t.seoTitle, t.seoDescription);
  useRegisterActiveSession(!ended, { kept: true });

  useEffect(() => {
    if (ended && letter.length > 0) heading.current?.focus();
  }, [ended, letter.length]);

  const entry = letter[index];
  return (
    <>
      <PageTop title={t.title} lead={t.lead} crumbs={[{ label: strings.path.page.title, href: '/trilha' }, { label: t.title }]} pose={ended ? undefined : 'writing'} />
      <Surface on="wood" last>
        {entry ? (
          <Sheet tape="red" className="lt-sheet">
            <QuizCard
              key={entry.step.id}
              question={entry.question}
              index={index}
              total={letter.length}
              source={<p className="text-(--color-text-secondary)">{t.from} <StepTitle text={entry.step.title[locale]} /></p>}
              onAnswer={correct => {
                const days = answerLetter(entry.step.id, correct);
                setAnswers(prev => [...prev, { correct, days }]);
              }}
              onNext={() => setIndex(index + 1)}
              nextLabel={index + 1 < letter.length ? strings.path.quiz.next : strings.path.quiz.finish}
              after={answers[index]?.correct === false && (
                <Link href={stepHref(entry.level.id, entry.step.id)} className="pg-link justify-self-start mt-3" data-testid="letter-lesson">{t.seeLesson}</Link>
              )}
            />
          </Sheet>
        ) : (
          <Sheet tape="red" className="lt-sheet" data-testid="letter-end">
            <div className="lt-end">
              <Art name="desk-letter" />
              <h2 ref={heading} tabIndex={-1} className="pn outline-none">
                {letter.length > 0 ? t.result(answers.filter(({ correct }) => correct).length, letter.length) : t.nothing}
              </h2>
            </div>
            {letter.length > 0 && (
              <>
                <p>{t.backOn}</p>
                <ul className="lt-list">
                  {letter.map(({ level, step }, i) => (
                    <li key={step.id}>
                      <Link href={stepHref(level.id, step.id)}><StepTitle text={step.title[locale]} /></Link>
                      <b>{t.inDays(answers[i].days)}</b>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <p>{letter.length > 0 ? t.kept : t.nothingText}</p>
            <Link href="/home" className="pg-btn pg-btn-primary justify-self-start" data-testid="letter-home">
              {t.home}
              <MaterialIcon name="arrow_forward" size={22} />
            </Link>
          </Sheet>
        )}
      </Surface>
    </>
  );
}
