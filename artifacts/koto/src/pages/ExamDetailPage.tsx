import { useEffect, useState, useRef } from 'react';
import { Link, useParams } from 'wouter';
import { PageHeader } from '../components/ui/PageHeader';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { AdSlot } from '../components/ads/AdSlot';
import { usePageSEO } from '../hooks/usePageSEO';
import { countQuestions, getExamBySlug } from '../data/mockExams';
import { saveExamAttempt } from '../services/progress/progress.local';
import { useRegisterActiveSession } from '../contexts/ActiveSessionContext';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { SessionBar } from '../components/practice/SessionBar';
import { PracticeHead, PracticeLayout, PingoTip, SessionCard } from '../components/practice/PracticeLayout';
import { ChoiceList } from '../components/practice/ChoiceList';
import { AnswerBar, NextButton, type AnswerOutcome } from '../components/practice/AnswerBar';
import { Sticker } from '../components/practice/Sticker';
import { ProgressBar } from '../components/ui/ProgressBar';
import { accuracyTone } from '../constants/tones';
import type { Locale } from '../strings/locale';
import type { Exam, Question, Section } from '../types/exams';

type ViewState = 'intro' | 'exam' | 'results';
type ExamMode = 'simulado' | 'treino';

/** One answer per question, keyed by section and question so the pair stays unambiguous. */
type Answers = Record<string, string>;

function answerKey(section: Section, question: Question): string {
  return `${section.id}/${question.id}`;
}

/** A word or two shows large; a sentence or a reading passage shows as text. */
function isLongJapaneseText(text: string): boolean {
  return text.length > 10;
}

function optionText(question: Question, optionId: string | undefined, locale: Locale): string | undefined {
  return question.options.find(option => option.id === optionId)?.text[locale];
}

function ExamIntro({ exam, onStart }: { exam: Exam; onStart: (mode: ExamMode) => void }) {
  const totalQuestions = countQuestions(exam);
  const t = useStrings();
  const { locale } = useLocale();
  const intro = t.exams.intro;

  return (
    <div>
      <PageHeader
        title={exam.title[locale]}
        description={intro.headerDescription(exam.level)}
        crumbs={[
          { label: t.common.nav.home, href: '/' },
          { label: t.common.nav.exams, href: '/simulados' },
          { label: exam.level },
        ]}
        art="/pingo-happy-360.webp"
      >
        <span className="pg-chip" data-tone="red">{t.exams.unofficial}</span>
        <span className="pg-chip">{intro.inspiredByLevel}{exam.level}</span>
      </PageHeader>

      <div className="max-w-6xl mx-auto px-5 lg:px-10 pg-hub">
        <div className="pg-hub-main">
          <section className="pg-panel" aria-labelledby="exam-intro-start">
            <h2 id="exam-intro-start" className="sr-only">{exam.title[locale]}</h2>
            <p className="text-[16px] font-medium text-foreground leading-relaxed">{exam.description[locale]}</p>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="pg-tile" data-tone="sky">
                <strong>{totalQuestions}</strong>
                <span>{intro.stats.questions}</span>
              </div>
              <div className="pg-tile" data-tone="grape">
                <strong>{exam.sections.length}</strong>
                <span>{intro.stats.sections}</span>
              </div>
              <div className="pg-tile" data-tone="beak">
                <strong>{exam.estimatedMinutes}</strong>
                <span>{intro.stats.minutes}</span>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <button type="button" onClick={() => onStart('simulado')} className="pg-btn pg-btn-primary" data-testid="exam-start-timed">
                <MaterialIcon name="timer" size={20} />
                {intro.startTimed}
              </button>
              <button type="button" onClick={() => onStart('treino')} className="pg-btn pg-btn-sky" data-testid="exam-start-practice">
                <MaterialIcon name="school" size={20} />
                {intro.startPractice}
              </button>
            </div>
          </section>

          <section className="pg-panel" aria-labelledby="exam-intro-how">
            <h2 id="exam-intro-how" className="pg-panel-title">
              <MaterialIcon name="info" size={26} className="text-pg-sky" />
              {intro.howItWorksTitle}
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-[15px] font-medium text-foreground leading-relaxed marker:text-pg-red">
              {intro.howItWorks.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="text-[13px] font-semibold text-(--color-text-secondary) leading-relaxed">{intro.disclaimer}</p>
          </section>

          <AdSlot slot="banner" />
        </div>

        <aside className="pg-hub-rail">
          <section className="pg-panel" aria-labelledby="exam-intro-coverage">
            <h2 id="exam-intro-coverage" className="pg-panel-title text-[17px]">
              <MaterialIcon name="assignment" filled size={24} className="text-pg-red" />
              {intro.coverageTitle}
            </h2>
            <ul className="divide-y-2 divide-pg-line">
              {exam.sections.map(section => (
                <li key={section.id} className="py-2.5 first:pt-0 last:pb-0">
                  <p className="text-[15px] font-black text-foreground">{section.title[locale]}</p>
                  <p className="text-[13px] font-semibold text-(--color-text-secondary)">
                    {section.questions.length}
                    {t.exams.questionsUnit(section.questions.length)}
                    {section.timeLimitMinutes ? intro.aboutMinutes(section.timeLimitMinutes) : ''}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}

export function ExamDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const exam = slug ? getExamBySlug(slug) : undefined;

  const [view, setView] = useState<ViewState>('intro');
  useRegisterActiveSession(view === 'exam', { focus: true });
  const [examMode, setExamMode] = useState<ExamMode>('simulado');
  const [sectionIdx, setSectionIdx] = useState(0);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const timerInterval = useRef<ReturnType<typeof setInterval> | null>(null);
  const t = useStrings();
  const { locale } = useLocale();
  /** The feedback's title after an answer, varied by the question's number. */
  const feedbackTitle = (outcome: AnswerOutcome | null, seed: number) => {
    if (!outcome) return undefined;
    const titles = outcome === 'correct' ? t.practice.correctTitles : t.practice.wrongTitles;
    return titles[seed % titles.length];
  };

  usePageSEO(
    exam ? t.exams.intro.seoTitle(exam.title[locale]) : t.exams.notFound.title,
    exam?.description[locale],
    { notFound: !exam },
  );

  // A different exam in the URL starts over at its intro.
  useEffect(() => {
    setView('intro');
    setIsTimerActive(false);
  }, [slug]);

  useEffect(() => {
    if (!isTimerActive) return;

    timerInterval.current = setInterval(() => {
      setTimerSeconds(prev => prev + 1);
    }, 1000);

    return () => {
      if (timerInterval.current) clearInterval(timerInterval.current);
    };
  }, [isTimerActive]);

  if (!exam) {
    return (
      <div>
        <PageHeader
          title={t.exams.notFound.title}
          description={t.exams.notFound.description}
          crumbs={[{ label: t.common.nav.home, href: '/' }, { label: t.common.nav.exams, href: '/simulados' }]}
        />
        <div className="max-w-6xl mx-auto px-5 lg:px-10 pg-page justify-items-start">
          <p className="text-[16px] font-semibold text-(--color-text-secondary)">{t.exams.notFound.hint}</p>
          <Link href="/simulados" className="pg-btn pg-btn-primary">
            <MaterialIcon name="arrow_back" size={18} />
            {t.exams.notFound.back}
          </Link>
        </div>
      </div>
    );
  }

  const startExam = (mode: ExamMode) => {
    setExamMode(mode);
    setSectionIdx(0);
    setQuestionIdx(0);
    setAnswers({});
    setTimerSeconds(0);
    setIsTimerActive(mode === 'simulado');
    setView('exam');
  };

  const abandonExam = () => {
    if (confirm(t.common.confirmLeaveSession)) {
      setIsTimerActive(false);
      setView('intro');
    }
  };

  const finishExam = () => {
    setIsTimerActive(false);

    const answered = exam.sections.flatMap(section =>
      section.questions
        .filter(question => answers[answerKey(section, question)])
        .map(question => {
          const selectedOptionId = answers[answerKey(section, question)];
          return { questionId: question.id, selectedOptionId, isCorrect: selectedOptionId === question.correctOptionId };
        }),
    );

    // An attempt with no answer has no score; saving it would show NaN% in the history.
    if (answered.length > 0) {
      saveExamAttempt({
        examId: exam.id,
        examSlug: exam.slug,
        startedAt: new Date(Date.now() - timerSeconds * 1000).toISOString(),
        completedAt: new Date().toISOString(),
        totalQuestions: answered.length,
        correctAnswers: answered.filter(answer => answer.isCorrect).length,
        answers: answered,
      });
    }

    setView('results');
  };

  if (view === 'intro') {
    return <ExamIntro exam={exam} onStart={startExam} />;
  }

  if (view === 'exam') {
    const section = exam.sections[sectionIdx];
    const question = section?.questions[questionIdx];
    if (!section || !question) return null;

    // The right answer shows as soon as one is picked, so the first pick is final.
    const handleAnswer = (optionId: string) => {
      const key = answerKey(section, question);
      setAnswers(prev => (prev[key] ? prev : { ...prev, [key]: optionId }));
    };

    const goNextQuestion = () => {
      if (questionIdx < section.questions.length - 1) {
        setQuestionIdx(questionIdx + 1);
      } else if (sectionIdx < exam.sections.length - 1) {
        setSectionIdx(sectionIdx + 1);
        setQuestionIdx(0);
      } else {
        finishExam();
      }
    };

    const goPrevQuestion = () => {
      if (questionIdx > 0) {
        setQuestionIdx(questionIdx - 1);
      } else if (sectionIdx > 0) {
        setSectionIdx(sectionIdx - 1);
        setQuestionIdx(exam.sections[sectionIdx - 1].questions.length - 1);
      }
    };

    const selectedAnswer = answers[answerKey(section, question)];
    const isAnswered = !!selectedAnswer;
    const totalQuestions = countQuestions(exam);
    const answeredQuestions = Object.keys(answers).length;
    const timeFormatted = `${Math.floor(timerSeconds / 60)}:${(timerSeconds % 60).toString().padStart(2, '0')}`;
    const estimatedTotal = exam.estimatedMinutes * 60;
    const timerPct = Math.max(0, Math.min(100, ((estimatedTotal - timerSeconds) / estimatedTotal) * 100));
    const session = t.exams.session;

    const outcome: AnswerOutcome | null = selectedAnswer
      ? selectedAnswer === question.correctOptionId ? 'correct' : 'wrong'
      : null;
    const isLast = questionIdx === section.questions.length - 1 && sectionIdx === exam.sections.length - 1;
    const isFirst = questionIdx === 0 && sectionIdx === 0;
    const progress = { current: answeredQuestions, total: totalQuestions };
    const position = session.position(questionIdx + 1, section.questions.length);
    const timer =
      examMode === 'simulado' ? (
        <span className="pg-chip tabular-nums" data-tone="sky" data-testid="exam-timer">
          <MaterialIcon name="schedule" size={16} />
          {timeFormatted}
        </span>
      ) : undefined;

    return (
      <div data-testid="exam-session">
        <SessionBar exit={{ onClick: abandonExam }} progress={progress} action={timer} />
        <PracticeLayout
          aside={
            <>
              <SessionCard heading={session.title(exam.level)} label={session.answered(answeredQuestions, totalQuestions)} progress={progress}>
                <button type="button" onClick={abandonExam} className="pg-btn pg-btn-ghost" data-testid="exam-quit">
                  <MaterialIcon name="close" size={18} />
                  {session.quit}
                </button>
              </SessionCard>
              {examMode === 'simulado' && (
                <div className="pg-card px-4 py-3 grid gap-2 max-lg:hidden">
                  <div className="flex items-center justify-between">
                    <span className="pg-label">{session.timer}</span>
                    <span className="text-[20px] font-black tabular-nums text-pg-sky-ink">{timeFormatted}</span>
                  </div>
                  <div className="pg-progress pg-progress-thin" data-tone="sky" aria-hidden="true">
                    <span style={{ width: `${timerPct}%` }} />
                  </div>
                </div>
              )}
              <section className="pg-card p-4 grid gap-3" aria-labelledby="exam-sections">
                <h2 id="exam-sections" className="pg-label">{session.sectionsTitle}</h2>
                <ul className="grid gap-2">
                  {exam.sections.map((sec, idx) => {
                    const doneCount = sec.questions.filter(q => answers[answerKey(sec, q)]).length;
                    const current = sectionIdx === idx;
                    return (
                      <li key={sec.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setSectionIdx(idx);
                            setQuestionIdx(0);
                          }}
                          aria-current={current ? 'step' : undefined}
                          className={`w-full flex items-center gap-2 rounded-[14px] border-2 px-3 py-2 text-left text-[14px] font-extrabold transition-colors ${
                            current ? 'border-pg-sky-line bg-pg-sky-wash text-pg-sky-ink' : 'border-pg-line bg-(--pg-surface) text-foreground hover:border-pg-sky-line'
                          }`}
                        >
                          <span className="flex-1 min-w-0 truncate">{sec.title[locale]}</span>
                          <span className="tabular-nums text-[13px] font-bold text-(--color-text-secondary)">
                            {doneCount}/{sec.questions.length}
                          </span>
                          {doneCount === sec.questions.length && (
                            <MaterialIcon name="check_circle" filled size={18} className="text-pg-green" />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <div className="flex gap-1.5 flex-wrap" aria-hidden="true">
                  {section.questions.map((q, idx) => (
                    <span
                      key={q.id}
                      className={`h-2.5 rounded-full transition-all ${
                        idx === questionIdx ? 'w-7 bg-pg-sky' : answers[answerKey(section, q)] ? 'w-2.5 bg-pg-green' : 'w-2.5 bg-pg-line-2'
                      }`}
                    />
                  ))}
                </div>
              </section>
              <PingoTip>{t.practice.tips.exam}</PingoTip>
            </>
          }
        >
          <PracticeHead
            crumbs={[
              { label: t.common.nav.home, href: '/' },
              { label: t.common.nav.exams, href: '/simulados' },
              { label: session.title(exam.level) },
            ]}
            chips={[
              { label: t.exams.unofficial, tone: 'red' },
              { label: examMode === 'simulado' ? session.timedChip : session.practiceChip, tone: examMode === 'simulado' ? 'sky' : 'green' },
            ]}
            title={section.title[locale]}
            topic={position}
          />

          <div className="pg-statement grid gap-4">
            <p className="text-lg font-extrabold leading-relaxed">{question.prompt[locale]}</p>
            {question.japaneseText && (
              <p
                lang="ja"
                className={`font-japanese font-bold ${isLongJapaneseText(question.japaneseText) ? 'text-lg leading-loose' : 'text-5xl text-center py-2'}`}
              >
                {question.japaneseText}
              </p>
            )}
          </div>

          <ChoiceList
            key={`${section.id}-${question.id}`}
            legend={session.questionLabel}
            choices={question.options.map((opt, idx) => ({
              id: opt.id,
              label: opt.text[locale],
              'data-testid': `exam-option-${idx}`,
            }))}
            selectedId={selectedAnswer ?? null}
            correctId={selectedAnswer ? question.correctOptionId : undefined}
            onPick={handleAnswer}
            bodyClassName="font-japanese"
          />

          {isAnswered && question.explanation && (
            <div className="pg-explain">
              <p className="pg-explain-title">{session.explanation}</p>
              <p>{question.explanation[locale]}</p>
            </div>
          )}

          <AnswerBar outcome={outcome} hint={t.practice.pickHint} title={feedbackTitle(outcome, questionIdx)}>
            {isAnswered ? (
              <NextButton outcome={outcome} onClick={goNextQuestion} label={isLast ? session.finish : session.next} data-testid="exam-next" />
            ) : (
              <>
                <button type="button" onClick={goPrevQuestion} disabled={isFirst} className="pg-btn pg-btn-ghost" data-testid="exam-previous">
                  <MaterialIcon name="arrow_back" size={18} />
                  <span className="max-sm:sr-only">{session.previous}</span>
                </button>
                <button type="button" onClick={goNextQuestion} className="pg-btn pg-btn-ghost" data-testid="exam-skip">
                  {isLast ? session.finish : session.next}
                  <MaterialIcon name="arrow_forward" size={18} />
                </button>
              </>
            )}
          </AnswerBar>
        </PracticeLayout>
      </div>
    );
  }

  // Results
  const results = t.exams.results;
  const totalQuestions = countQuestions(exam);
  const sectionResults = exam.sections.map(section => {
    const answered = section.questions.filter(q => answers[answerKey(section, q)]);
    const correct = answered.filter(q => answers[answerKey(section, q)] === q.correctOptionId).length;
    return {
      id: section.id,
      name: section.title[locale],
      answered: answered.length,
      correct,
      score: answered.length > 0 ? Math.round((correct / answered.length) * 100) : 0,
    };
  });
  const answeredTotal = sectionResults.reduce((sum, result) => sum + result.answered, 0);
  const correctTotal = sectionResults.reduce((sum, result) => sum + result.correct, 0);
  const accuracy = answeredTotal > 0 ? Math.round((correctTotal / answeredTotal) * 100) : 0;

  const tone = accuracy >= 80 ? 'green' : accuracy >= 60 ? 'beak' : 'red';

  return (
    <div>
      <PageHeader
        title={results.title}
        description={exam.title[locale]}
        crumbs={[
          { label: t.common.nav.home, href: '/' },
          { label: t.common.nav.exams, href: '/simulados' },
          { label: exam.level, href: `/simulados/${exam.slug}` },
          { label: results.title },
        ]}
      />
      <div className="max-w-6xl mx-auto px-5 lg:px-10 pg-hub">
        <div className="pg-hub-main">
          {/* The score, with Pingo glad or sad. */}
          <section className="pg-panel justify-items-center text-center" data-testid="exam-score">
            <Sticker pose={accuracy >= 60 ? 'celebrate' : 'crying'} className="w-28 h-auto" />
            <p className="pg-label">{results.scoreLabel(exam.level)}</p>
            <p className="text-[64px] font-black leading-none text-(--tone-ink) tabular-nums" data-tone={tone}>{accuracy}%</p>
            <p className="text-[20px] font-black text-foreground">
              {accuracy >= 80 ? results.excellent : accuracy >= 60 ? results.good : results.keepPracticing}
            </p>
            <div className="grid grid-cols-3 gap-2.5 w-full">
              <div className="pg-tile" data-tone="green">
                <strong>{correctTotal}</strong>
                <span>{results.correct}</span>
              </div>
              <div className="pg-tile" data-tone="red">
                <strong>{answeredTotal - correctTotal}</strong>
                <span>{results.incorrect}</span>
              </div>
              <div className="pg-tile">
                <strong>{totalQuestions - answeredTotal}</strong>
                <span>{results.skipped}</span>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 w-full">
              <button type="button" onClick={() => startExam(examMode)} className="pg-btn pg-btn-primary" data-testid="exam-retake">
                <MaterialIcon name="replay" size={20} />
                {results.retake}
              </button>
              <Link href="/simulados" className="pg-btn">
                <MaterialIcon name="assignment" size={20} />
                {results.back}
              </Link>
            </div>
          </section>

          <AdSlot slot="banner" />

          {/* Every question, with the answer given, the right one and why */}
          <section className="grid gap-5" data-testid="exam-review">
            <h2 className="pg-section-title">{results.reviewTitle}</h2>
            {exam.sections.map(section => (
              <div key={section.id} className="grid gap-3">
                <h3 className="pg-label">{section.title[locale]}</h3>
                <ol className="grid gap-3">
                  {section.questions.map(question => {
                    const given = answers[answerKey(section, question)];
                    const isCorrect = given === question.correctOptionId;
                    const status = !given ? 'skipped' : isCorrect ? 'correct' : 'wrong';
                    return (
                      <li
                        key={question.id}
                        className="pg-card p-4 grid gap-2 border-l-[6px]"
                        data-tone={status === 'correct' ? 'green' : status === 'wrong' ? 'red' : undefined}
                        style={{ borderLeftColor: status === 'skipped' ? 'var(--pg-line-2)' : 'var(--tone)' }}
                      >
                        <div className="flex items-start gap-2">
                          <MaterialIcon
                            name={status === 'correct' ? 'check_circle' : status === 'wrong' ? 'cancel' : 'radio_button_unchecked'}
                            filled={status !== 'skipped'}
                            size={20}
                            className={`flex-shrink-0 mt-0.5 ${status === 'skipped' ? 'text-(--color-text-secondary)' : 'text-(--tone)'}`}
                          />
                          <p className="text-[15px] font-extrabold text-foreground">{question.prompt[locale]}</p>
                        </div>
                        {question.japaneseText && (
                          <p className="font-japanese text-[15px] text-foreground rounded-[12px] bg-pg-ice px-3 py-2" lang="ja">{question.japaneseText}</p>
                        )}
                        <p className="text-[14px] font-semibold text-(--color-text-secondary)">
                          {results.yourAnswer}
                          <span className="font-japanese font-extrabold text-foreground">
                            {optionText(question, given, locale) ?? results.notAnswered}
                          </span>
                          {!isCorrect && (
                            <>
                              {' · '}
                              {results.correctAnswer}
                              <span className="font-japanese font-extrabold text-pg-green-ink">
                                {optionText(question, question.correctOptionId, locale)}
                              </span>
                            </>
                          )}
                        </p>
                        {question.explanation && (
                          <p className="text-[14px] font-medium text-foreground leading-relaxed">{question.explanation[locale]}</p>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))}
          </section>
        </div>

        <aside className="pg-hub-rail">
          <section className="pg-panel" aria-labelledby="exam-by-section">
            <h2 id="exam-by-section" className="pg-panel-title text-[17px]">
              <MaterialIcon name="bar_chart" size={24} className="text-pg-red" />
              {results.bySectionTitle}
            </h2>
            {sectionResults.map(result => (
              <div key={result.id} className="grid gap-1.5">
                <div className="flex justify-between items-center gap-3 text-[14px]">
                  <span className="font-extrabold text-foreground">{result.name}</span>
                  <span className="font-black tabular-nums text-foreground">{result.score}%</span>
                </div>
                <ProgressBar value={result.score} tone={accuracyTone(result.score)} label={result.name} />
              </div>
            ))}
          </section>
        </aside>
      </div>
    </div>
  );
}
