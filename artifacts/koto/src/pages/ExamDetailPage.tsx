import { Link, useParams } from 'wouter';
import { Head, PageTop, Postcard, Sheet, Surface, Tag } from '../components/kit';
import { PLACES } from '../components/path/places';
import { Japanese } from '../components/ui/Japanese';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { EndOfPageAd } from '../components/ads/AdSlot';
import { Figures } from '../components/ui/Figures';
import { SECTION_ICONS } from './ExamsPage';
import { usePageSEO } from '../hooks/usePageSEO';
import { countQuestions, getExamBySlug, mockExams } from '../data/mockExams';
import { useExamRun } from '../hooks/useExamRun';
import { examSteps, scoreAttempt } from '../services/exams/examRun';
import { getExamInProgress } from '../services/exams/inProgress.local';
import type { ExamInProgress } from '../services/progress/progress.types';
import { calcAccuracy } from '../utils/scoring';
import { useTopOf } from '../hooks/useTopOf';
import { useRegisterActiveSession } from '../contexts/ActiveSessionContext';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { SessionBar } from '../components/practice/SessionBar';
import { PracticeHead, PracticeLayout, PingoTip, SessionCard } from '../components/practice/PracticeLayout';
import { ChoiceList } from '../components/practice/ChoiceList';
import { AnswerBar, NextButton, type AnswerOutcome } from '../components/practice/AnswerBar';
import { Sticker } from '../components/practice/Sticker';
import { Pose } from '../components/ui/Pose';
import { ProgressBar } from '../components/ui/ProgressBar';
import { accuracyTone } from '../constants/tones';
import type { Locale } from '../strings/locale';
import type { Exam, ExamMode, Question } from '../types/exams';
import type { PathLevelId } from '../types/path';

/** A word or two shows large; a sentence or a reading passage shows as text. */
function isLongJapaneseText(text: string): boolean {
  return text.length > 10;
}

function optionText(question: Question, optionId: string | undefined, locale: Locale): string | undefined {
  return question.options.find(option => option.id === optionId)?.text[locale];
}

/** 200 → "3:20". */
function formatClock(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${(seconds % 60).toString().padStart(2, '0')}`;
}

interface ExamIntroProps {
  exam: Exam;
  /** The run that was left before its end. */
  inProgress: ExamInProgress | null;
  onStart: (mode: ExamMode) => void;
  onResume: (run: ExamInProgress) => void;
}

function ExamIntro({ exam, inProgress, onStart, onResume }: ExamIntroProps) {
  const totalQuestions = countQuestions(exam);
  const t = useStrings();
  const { locale } = useLocale();
  const intro = t.exams.intro;

  return (
    <div className="k-page">
      <PageTop
        title={exam.title[locale]}
        lead={intro.headerDescription(exam.level)}
        crumbs={[
          { label: t.common.nav.home, href: '/' },
          { label: t.common.nav.exams, href: '/simulados' },
          { label: exam.level },
        ]}
        pose="writing"
      >
        <Tag tone="red">{t.exams.unofficial}</Tag>
        <Tag tone="paper">{intro.inspiredByLevel}{exam.level}</Tag>
      </PageTop>

      <Surface on="wood" last>
        <div className="k-lesson">
          <div className="k-lesson-main">
            <Sheet as="section" tape="red" className="grid gap-6" aria-labelledby="exam-intro-start">
              <h2 id="exam-intro-start" className="sr-only">{exam.title[locale]}</h2>
              {inProgress && (
                <div className="grid gap-3 rounded-[7px] border-[3px] border-(--sc-ink) bg-(--k-sun) p-5" data-testid="exam-in-progress">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xl">{intro.inProgressTitle}</h3>
                    <div className="flex gap-2">
                      <span className="pg-chip">
                        {inProgress.mode === 'timed' ? t.exams.session.timedChip : t.exams.session.practiceChip}
                      </span>
                      {inProgress.mode === 'timed' && (
                        <span className="pg-chip tabular-nums">
                          <MaterialIcon name="schedule" size={16} />
                          {formatClock(inProgress.seconds)}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-(--color-text-secondary)">
                    {t.exams.session.answered(Object.keys(inProgress.answers).length, totalQuestions)}
                  </p>
                  <button type="button" onClick={() => onResume(inProgress)} className="pg-btn pg-btn-primary sm:justify-self-start sm:min-w-56" data-testid="exam-resume">
                    <MaterialIcon name="play_arrow" filled size={22} />
                    {intro.resume}
                  </button>
                </div>
              )}

              <p className="text-lg lg:text-xl leading-relaxed text-pretty">{exam.description[locale]}</p>

              <Figures
                className="lg:gap-x-12"
                items={[
                  { value: totalQuestions, label: intro.stats.questions },
                  { value: exam.sections.length, label: intro.stats.sections },
                  { value: exam.estimatedMinutes, label: intro.stats.minutes },
                ]}
              />

              {inProgress && <p className="text-(--color-text-secondary)">{intro.startOver}</p>}

              <div className="grid sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onStart('timed')}
                  className={`pg-btn pg-btn-xl ${inProgress ? '' : 'pg-btn-primary'}`}
                  data-testid="exam-start-timed"
                >
                  <MaterialIcon name="timer" size={22} />
                  {intro.startTimed}
                </button>
                <button
                  type="button"
                  onClick={() => onStart('practice')}
                  className="pg-btn pg-btn-xl"
                  data-testid="exam-start-practice"
                >
                  <MaterialIcon name="school" size={22} />
                  {intro.startPractice}
                </button>
              </div>
            </Sheet>

            <Sheet as="section" className="grid gap-4" aria-labelledby="exam-intro-how">
              <h2 id="exam-intro-how" className="pg-section-title">{intro.howItWorksTitle}</h2>
              <ul className="pg-ruled">
                {intro.howItWorks.map(item => (
                  <li key={item} className="py-3 leading-relaxed">{item}</li>
                ))}
              </ul>
              <p className="text-[15px] text-(--color-text-secondary) leading-relaxed">{intro.disclaimer}</p>
            </Sheet>

            <EndOfPageAd />
          </div>

          <aside className="k-lesson-rail">
            <Sheet as="section" tint="sky" tape="blue" className="grid gap-3" aria-labelledby="exam-intro-coverage">
              <h2 id="exam-intro-coverage" className="pg-section-title text-[22px]!">{intro.coverageTitle}</h2>
              <ul className="pg-ruled">
                {exam.sections.map(section => (
                  <li key={section.id} className="grid grid-cols-[28px_minmax(0,1fr)] items-center gap-x-3 py-3">
                    <MaterialIcon name={SECTION_ICONS[section.type]} size={24} />
                    <div>
                      <p className="font-bold leading-snug">{section.title[locale]}</p>
                      <p className="text-[15px] text-(--color-text-secondary)">
                        {section.questions.length}
                        {t.exams.questionsUnit(section.questions.length)}
                        {section.timeLimitMinutes ? intro.aboutMinutes(section.timeLimitMinutes) : ''}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Sheet>
          </aside>
        </div>
      </Surface>
    </div>
  );
}

export function ExamDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const exam = slug ? getExamBySlug(slug) : undefined;
  const t = useStrings();
  const { locale } = useLocale();

  usePageSEO(
    exam ? t.exams.intro.seoTitle(exam.title[locale]) : t.exams.notFound.title,
    exam?.description[locale],
    { notFound: !exam },
  );

  // By key: a different exam in the URL starts over at its intro.
  if (exam) return <ExamView key={exam.id} exam={exam} />;

  return (
    <div className="k-page">
      <PageTop
        title={t.exams.notFound.title}
        lead={t.exams.notFound.description}
        crumbs={[{ label: t.common.nav.home, href: '/' }, { label: t.common.nav.exams, href: '/simulados' }]}
        pose="writing"
      />
      <Surface on="print" labelledBy="exam-others" last>
        <Head id="exam-others" title={t.exams.hub.chooseTitle}>{t.exams.notFound.hint}</Head>
        <ul className="k-string k-levels">
          {mockExams.map(other => (
            <li key={other.id}>
              <Postcard href={`/simulados/${other.slug}`} place={PLACES[other.level.toLowerCase() as PathLevelId].art} badge={other.level} title={t.exams.levelNames[other.level]} />
            </li>
          ))}
        </ul>
        <Link href="/simulados" className="pg-btn pg-btn-primary">
          <MaterialIcon name="arrow_back" size={18} />
          {t.exams.notFound.back}
        </Link>
      </Surface>
    </div>
  );
}

function ExamView({ exam }: { exam: Exam }) {
  const { run, isStored, finished, start, resume, answer, moveTo, leave, finish, retrySave, closeResult } = useExamRun(exam);
  useRegisterActiveSession(run !== null, { focus: true, kept: isStored });
  useTopOf(run ? run.position : finished ? 'result' : 'intro');
  const t = useStrings();
  const { locale } = useLocale();
  /** The feedback's title after an answer, varied by the question's number. */
  const feedbackTitle = (outcome: AnswerOutcome | null, seed: number) => {
    if (!outcome) return undefined;
    const titles = outcome === 'correct' ? t.practice.correctTitles : t.practice.wrongTitles;
    return titles[seed % titles.length];
  };

  const steps = examSteps(exam);

  if (run) {
    const { mode, answers } = run;
    const stepIdx = steps.findIndex(step => step.key === run.position);
    const { section, question } = steps[stepIdx];
    const questionIdx = section.questions.indexOf(question);
    const isLast = stepIdx === steps.length - 1;
    const isFirst = stepIdx === 0;

    const goNextQuestion = () => {
      if (isLast) finish();
      else moveTo(steps[stepIdx + 1].key);
    };

    const goPrevQuestion = () => {
      if (!isFirst) moveTo(steps[stepIdx - 1].key);
    };

    const quit = () => {
      if (confirm(isStored ? t.common.confirmLeaveKeptSession : t.common.confirmLeaveSession)) leave();
    };

    const selectedAnswer = answers[run.position];
    const isAnswered = !!selectedAnswer;
    const totalQuestions = steps.length;
    const answeredQuestions = Object.keys(answers).length;
    const timeFormatted = formatClock(run.seconds);
    const estimatedTotal = exam.estimatedMinutes * 60;
    const timerPct = Math.max(0, Math.min(100, ((estimatedTotal - run.seconds) / estimatedTotal) * 100));
    const session = t.exams.session;

    const outcome: AnswerOutcome | null = selectedAnswer
      ? selectedAnswer === question.correctOptionId ? 'correct' : 'wrong'
      : null;
    const progress = { current: answeredQuestions, total: totalQuestions };
    const position = session.position(questionIdx + 1, section.questions.length);
    const timer =
      mode === 'timed' ? (
        <span className="pg-chip tabular-nums" data-testid="exam-timer">
          <MaterialIcon name="schedule" size={16} />
          {timeFormatted}
        </span>
      ) : undefined;

    return (
      <div className="k-page k-session" data-testid="exam-session">
        <SessionBar exit={{ onClick: quit }} progress={progress} action={timer} />
        <PracticeLayout
          paper
          aside={
            <>
              <SessionCard heading={session.title(exam.level)} label={session.answered(answeredQuestions, totalQuestions)} progress={progress}>
                <button type="button" onClick={quit} className="pg-btn" data-testid="exam-quit">
                  <MaterialIcon name="close" size={18} />
                  {session.quit}
                </button>
              </SessionCard>
              {mode === 'timed' && (
                <div className="grid gap-2 max-lg:hidden">
                  <div className="flex items-center justify-between">
                    <span className="pg-label">{session.timer}</span>
                    <span className="font-hand text-[34px] leading-none tabular-nums">{timeFormatted}</span>
                  </div>
                  <div className="pg-progress pg-progress-thin" aria-hidden="true">
                    <span style={{ width: `${timerPct}%` }} />
                  </div>
                </div>
              )}
              <section className="grid gap-2.5" aria-labelledby="exam-sections">
                <h2 id="exam-sections" className="pg-label">{session.sectionsTitle}</h2>
                <ul className="nb-index">
                  {exam.sections.map(sec => {
                    const inSection = steps.filter(step => step.section === sec);
                    const doneCount = inSection.filter(step => answers[step.key]).length;
                    const complete = doneCount === sec.questions.length;
                    return (
                      <li key={sec.id}>
                        <button type="button" onClick={() => moveTo(inSection[0].key)} aria-current={section === sec ? 'step' : undefined}>
                          <MaterialIcon name={complete ? 'check_circle' : SECTION_ICONS[sec.type]} filled={complete} size={22} className={complete ? 'text-pg-green' : ''} />
                          <span>{sec.title[locale]}</span>
                          <span className="tabular-nums font-normal text-(--color-text-secondary)">
                            {doneCount}/{sec.questions.length}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
                {/* The section's questions as the bubbles of an answer sheet: filled when answered, red the one open. */}
                <div className="flex gap-1.5 flex-wrap" aria-hidden="true">
                  {steps.filter(step => step.section === section).map(step => (
                    <span
                      key={step.key}
                      className={`h-3.5 w-5 rounded-full border-[1.5px] ${
                        step.question === question ? 'border-pg-red' : answers[step.key] ? 'border-foreground' : 'border-pg-line-2'
                      } ${answers[step.key] ? 'bg-foreground' : ''}`}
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
            notes={[mode === 'timed' ? session.timedChip : session.practiceChip, t.exams.unofficial]}
            title={section.title[locale]}
            topic={position}
          />

          <div className="pg-statement grid gap-4">
            <p className="text-lg font-bold leading-relaxed">{question.prompt[locale]}</p>
            {question.japaneseText && (
              <p
                lang="ja"
                className={`font-japanese ${isLongJapaneseText(question.japaneseText) ? 'text-lg leading-loose' : 'text-5xl pt-2 pb-1'}`}
              >
                <Japanese text={question.japaneseText} />
              </p>
            )}
          </div>

          <ChoiceList
            key={run.position}
            legend={session.questionLabel}
            choices={question.options.map((opt, idx) => ({
              id: opt.id,
              label: opt.text[locale],
              'data-testid': `exam-option-${idx}`,
            }))}
            selectedId={selectedAnswer ?? null}
            correctId={selectedAnswer ? question.correctOptionId : undefined}
            onPick={answer}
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
                <button type="button" onClick={goPrevQuestion} disabled={isFirst} className="pg-btn" data-testid="exam-previous">
                  <MaterialIcon name="arrow_back" size={18} />
                  <span className="max-sm:sr-only">{session.previous}</span>
                </button>
                <button type="button" onClick={goNextQuestion} className="pg-btn" data-testid="exam-skip">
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

  if (!finished) {
    return <ExamIntro exam={exam} inProgress={getExamInProgress(exam)} onStart={start} onResume={resume} />;
  }

  const results = t.exams.results;
  const { attempt, isSaved, run: { mode, answers } } = finished;
  const { percent: accuracy, basis } = scoreAttempt(attempt);
  const sectionResults = exam.sections.map(section => {
    const inSection = steps.filter(step => step.section === section);
    const answered = inSection.filter(step => answers[step.key]);
    const correct = answered.filter(step => answers[step.key] === step.question.correctOptionId).length;
    return {
      id: section.id,
      name: section.title[locale],
      score: calcAccuracy(correct, basis === 'exam' ? inSection.length : answered.length),
      hasScore: basis === 'exam' || answered.length > 0,
    };
  });


  return (
    <div className="k-page">
      <PageTop
        title={results.title}
        lead={exam.title[locale]}
        crumbs={[
          { label: t.common.nav.home, href: '/' },
          { label: t.common.nav.exams, href: '/simulados' },
          { label: exam.level, href: `/simulados/${exam.slug}`, onClick: closeResult },
          { label: results.title },
        ]}
      />
      <Surface on="wood" last>
        <div className="k-lesson">
          <div className="k-lesson-main">
            {/* The score in red pen, with Pingo glad or back to studying. */}
            <Sheet as="section" tape="red" className="grid gap-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-9 items-center" data-testid="exam-score">
              {accuracy >= 60
                ? <Sticker pose="celebrate" eager className="w-36 lg:w-52 h-auto max-sm:mx-auto" />
                : <span aria-hidden="true" className="w-36 lg:w-52 max-sm:mx-auto"><Pose pose="writing" className="w-full" /></span>}
              <div className="grid gap-4">
                <div>
                  <p className="text-(--color-text-secondary)">{results.scoreLabel(exam.level)}</p>
                  <p className="flex flex-wrap items-center gap-x-6 gap-y-1">
                    <strong className="nb-score text-[84px]! lg:text-[108px]! tabular-nums">{accuracy}<small>%</small></strong>
                    <span className="max-w-[26ch] text-[15px] leading-snug text-(--color-text-secondary)">{results.scoreBasis[basis]}</span>
                  </p>
                  <p className="mt-1 text-xl font-black leading-snug">
                    {accuracy >= 80 ? results.excellent : accuracy >= 60 ? results.good : results.keepPracticing}
                  </p>
                </div>
                <Figures
                  items={[
                    { value: attempt.correctAnswers, label: results.correct },
                    { value: attempt.answers.length - attempt.correctAnswers, label: results.incorrect },
                    { value: steps.length - attempt.answers.length, label: results.skipped },
                  ]}
                />
              </div>
              {!isSaved && (
                <div className="sm:col-span-2 grid gap-3 border-l-4 border-pg-red pl-4" role="alert" data-testid="exam-not-saved">
                  <p>{results.notSaved}</p>
                  <button type="button" onClick={retrySave} className="pg-btn pg-btn-primary">
                    {results.retrySave}
                  </button>
                </div>
              )}
              <div className="sm:col-span-2 grid sm:grid-cols-2 gap-3">
                <button type="button" onClick={() => start(mode)} className={`pg-btn ${isSaved ? 'pg-btn-primary' : ''}`} data-testid="exam-retake">
                  <MaterialIcon name="replay" size={20} />
                  {results.retake}
                </button>
                <Link href="/simulados" className="pg-btn">
                  <MaterialIcon name="assignment" size={20} />
                  {results.back}
                </Link>
              </div>
            </Sheet>

            {/* Every question, with the answer given, the right one and why */}
            <Sheet as="section" className="grid gap-5" data-testid="exam-review">
              <h2 className="pg-section-title">{results.reviewTitle}</h2>
              {exam.sections.map(section => (
                <div key={section.id} className="grid gap-3">
                  <h3 className="font-hand text-[21px]! text-pg-red-ink">{section.title[locale]}</h3>
                  <ol className="pg-ruled">
                    {steps.filter(step => step.section === section).map(({ key, question }) => {
                      const given = answers[key];
                      const isCorrect = given === question.correctOptionId;
                      const status = !given ? 'skipped' : isCorrect ? 'correct' : 'wrong';
                      return (
                        <li
                          key={key}
                          className="py-4 grid gap-2"
                          data-tone={status === 'correct' ? 'green' : status === 'wrong' ? 'red' : undefined}
                        >
                          <div className="flex items-start gap-2">
                            <MaterialIcon
                              name={status === 'correct' ? 'check_circle' : status === 'wrong' ? 'cancel' : 'radio_button_unchecked'}
                              filled={status !== 'skipped'}
                              size={22}
                              className={`flex-shrink-0 mt-px ${status === 'skipped' ? 'text-(--color-text-secondary)' : 'text-(--tone)'}`}
                            />
                            <p className="font-bold">{question.prompt[locale]}</p>
                          </div>
                          {question.japaneseText && (
                            <p className="font-japanese text-lg border-l-2 border-pg-line-2 pl-4 py-0.5" lang="ja"><Japanese text={question.japaneseText} /></p>
                          )}
                          <p className="text-(--color-text-secondary)">
                            {results.yourAnswer}
                            <span className="font-japanese font-bold text-foreground">
                              {optionText(question, given, locale) ?? results.notAnswered}
                            </span>
                            {!isCorrect && (
                              <>
                                {' · '}
                                {results.correctAnswer}
                                <span className="font-japanese font-bold text-pg-green-ink">
                                  {optionText(question, question.correctOptionId, locale)}
                                </span>
                              </>
                            )}
                          </p>
                          {question.explanation && (
                            <p className="leading-relaxed">{question.explanation[locale]}</p>
                          )}
                        </li>
                      );
                    })}
                  </ol>
                </div>
              ))}
            </Sheet>
            <EndOfPageAd />
          </div>

          <aside className="k-lesson-rail">
            <Sheet as="section" tint="sun" tape="gold" className="grid gap-4" aria-labelledby="exam-by-section">
              <h2 id="exam-by-section" className="pg-section-title text-[22px]!">{results.bySectionTitle}</h2>
              {sectionResults.map(result => (
                <div key={result.id} className="grid gap-1.5">
                  <div className="flex justify-between items-baseline gap-3">
                    <span className="font-bold">{result.name}</span>
                    <span className="tabular-nums">{result.hasScore ? `${result.score}%` : results.notAnswered}</span>
                  </div>
                  <ProgressBar value={result.score} tone={accuracyTone(result.score)} label={result.name} />
                </div>
              ))}
            </Sheet>
          </aside>
        </div>
      </Surface>
    </div>
  );
}
