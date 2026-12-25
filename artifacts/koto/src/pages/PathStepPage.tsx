import { useCallback, useMemo, useState } from 'react';
import { Link, useParams } from 'wouter';
import { PlaceTop, Sheet, Surface } from '../components/kit';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { Stamp } from '../components/notebook/Stamp';
import { EndOfPageAd } from '../components/ads/AdSlot';
import { Art } from '../components/scene/Art';
import { Lantern } from '../components/path/Lantern';
import { StepGlyph } from '../components/path/StepGlyph';
import { StepTitle } from '../components/path/StepTitle';
import { PLACES } from '../components/path/places';
import { LessonSheets } from '../components/path/LessonBlocks';
import { LessonQuiz } from '../components/path/LessonQuiz';
import { KanaStepContent, type PracticeMode } from '../components/path/KanaStepContent';
import { CONTACT_EMAIL } from '../constants/contact';
import { usePageSEO } from '../hooks/usePageSEO';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { allPathSteps, findPathStep, levelHref, stepHref } from '../data/path';
import { getPathStepStatuses, recordPathQuiz } from '../services/progress/progress.local';
import type { PathLevel } from '../types/path';

export function PathStepPage() {
  const { level: levelId, step: stepId } = useParams<{ level: string; step: string }>();
  const strings = useStrings();
  const t = strings.path;
  const { locale } = useLocale();
  const found = levelId && stepId ? findPathStep(levelId, stepId) : undefined;

  usePageSEO(
    found ? t.step.seoTitle(found.step.title[locale]) : t.step.notFoundTitle,
    found ? found.step.summary[locale] : undefined,
    { notFound: !found },
  );

  // Bumped when a quiz ends or practice records attempts, so the status below is read again.
  const [revision, setRevision] = useState(0);
  const refresh = useCallback(() => setRevision(r => r + 1), []);
  const [practiceMode, setPracticeMode] = useState<PracticeMode>('multiple_choice');
  const status = useMemo(
    () => (found ? getPathStepStatuses([found.step])[found.step.id] : undefined),
    [found?.step, revision],
  );

  if (!found) {
    return (
      <div className="max-w-md mx-auto px-[var(--pg-gutter)] py-16 text-center grid justify-items-center gap-5">
        <MaterialIcon name="search_off" size={48} className="text-(--color-text-secondary)" />
        <h1 className="pg-h2">{t.step.notFoundTitle}</h1>
        <p className="text-(--color-text-secondary)">{t.step.notFoundText}</p>
        <Link href="/trilha" className="pg-btn pg-btn-primary">
          <MaterialIcon name="arrow_back" size={18} />
          {t.step.backToPath}
        </Link>
      </div>
    );
  }

  const { level, step, index } = found;
  const steps = allPathSteps();
  const position = steps.findIndex(s => s.step.id === step.id);
  const next = steps[position + 1];

  const handleQuizFinish = (score: number, questions: number) => {
    recordPathQuiz(step.id, score, questions);
    refresh();
  };

  const isKana = step.kind === 'kana';
  const previous = steps[position - 1];

  const { art } = PLACES[level.id];

  const ending = (
    <>
      {status?.done && (
        <Sheet as="section" tint="leaf" className="k-done" data-testid="path-step-done">
          <Stamp className="w-full h-auto -rotate-12" />
          <div>
            <p className="pn">{t.step.doneTitle}</p>
            <p>{t.step.doneText}</p>
          </div>
        </Sheet>
      )}

      {/* Turning the page: the step before and the step after. */}
      <nav className="k-turns" aria-label={t.step.turnPage}>
        {next && <StepLink way="next" label={t.step.nextStep} entry={next} ready={status?.done} />}
        {previous && <StepLink way="previous" label={t.step.previousStep} entry={previous} />}
      </nav>
      <Link href={levelHref(level.id)} className="pg-btn">
        <MaterialIcon name="route" size={20} />
        {t.step.backToPath}
      </Link>

      <EndOfPageAd />
    </>
  );

  return (
    <article className="k-page">
      <PlaceTop
        crumbs={[{ label: t.page.title, href: '/trilha', testId: 'path-step-back' }, { label: level.title[locale], href: levelHref(level.id), testId: 'path-step-level' }]}
        place={art}
        badge={`${level.badge}.${index + 1}`}
        title={<StepTitle text={step.title[locale]} />}
        lead={<p className={isKana ? 'sr-only' : undefined}>{step.summary[locale]}</p>}
      >
        <span>{t.kinds[step.kind]}</span>
        {status && isKana && <span data-testid="path-step-kana-progress">{t.status.kanaProgress(status.mastered, status.total)}</span>}
        {status?.bestScore !== undefined && <span>{t.status.bestScore(status.bestScore)}</span>}
        {t.page.lessonLanguageNote && <span className="font-medium">{t.page.lessonLanguageNote}</span>}
      </PlaceTop>

      {isKana ? (
        <>
          {/* The key closes a running practice when the step changes: its queue keeps the kana it opened with. */}
          <KanaStepContent
            key={step.id}
            step={step}
            mode={practiceMode}
            onModeChange={setPracticeMode}
            onProgress={refresh}
            revision={revision}
          />
          <Surface on="wood" last>{ending}</Surface>
        </>
      ) : (
        <Surface on="wood" last>
          <div className="k-lesson">
            <div className="k-lesson-main">
              <LessonSheets key={step.id} blocks={step.blocks} />
              {step.furtherReading && step.furtherReading.length > 0 && (
                <Sheet>
                  <p className="pg-explain-title">{t.step.furtherReading}</p>
                  <ul className="grid gap-4">
                    {step.furtherReading.map(link => (
                      <li key={link.href}>
                        <a href={link.href} target="_blank" rel="noopener noreferrer" className="pg-link">
                          {link.label}
                          <MaterialIcon name="open_in_new" size={16} />
                        </a>
                        <p className="text-[15.5px] text-(--color-text-secondary)">{link.about}</p>
                        <p className="text-pretty">{link.what}</p>
                        {link.subtitles && (
                          <p className="text-[15.5px] text-pretty text-(--color-text-secondary)">{link.subtitles}</p>
                        )}
                        {link.transcript && (
                          <a href={link.transcript} target="_blank" rel="noopener noreferrer" className="pg-link">
                            {t.step.transcript}
                            <MaterialIcon name="open_in_new" size={16} />
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </Sheet>
              )}
              <Sheet as="section" tape="blue" className="grid gap-4" aria-labelledby="path-quiz-heading">
                <h2 id="path-quiz-heading" className="pg-section-title">{t.quiz.heading}</h2>
                <LessonQuiz key={step.id} questions={step.quiz} onFinish={score => handleQuizFinish(score, step.quiz.length)} />
              </Sheet>
              <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t.step.reportSubject(`${level.badge}.${index + 1} (${step.id})`))}`} className="k-report" data-testid="path-step-report">
                {t.step.report}
              </a>
            </div>
            <LevelIndex level={level} place={art} currentId={step.id} revision={revision} />
          </div>
          {ending}
        </Surface>
      )}
    </article>
  );
}

/** The next step of the path or the one before, with the object it has on the road. */
function StepLink({ way, label, entry: { level, step }, ready }: { way: 'next' | 'previous'; label: string; entry: ReturnType<typeof allPathSteps>[number]; /** This step is done: the next one calls. */ ready?: boolean }) {
  const { locale } = useLocale();
  const { art } = PLACES[level.id];
  return (
    <Link href={stepHref(level.id, step.id)} className="k-turn" data-way={way} data-ready={ready || undefined} data-testid={`path-step-${way}`}>
      <Lantern place={art} on={Boolean(ready)}><StepGlyph step={step} /></Lantern>
      <span className="min-w-0">
        <small>{label}</small>
        <strong><StepTitle text={step.title[locale]} /></strong>
      </span>
      <MaterialIcon name={way === 'next' ? 'arrow_forward' : 'arrow_back'} size={26} />
    </Link>
  );
}

/** The level's steps at the side of a lesson, from 1024px: where this one is, and the way to any other. */
function LevelIndex({ level, place, currentId, revision }: { level: PathLevel; place: string; currentId: string; revision: number }) {
  const t = useStrings().path;
  const { locale } = useLocale();
  const statuses = useMemo(() => getPathStepStatuses(level.steps), [level, revision]);
  return (
    <Sheet as="nav" tape="gold" aria-labelledby="path-level-index" className="k-level-index">
      <Art name={`place-${place}`} className="k-postcard-view" />
      <h2 id="path-level-index" className="pn">{level.title[locale]}</h2>
      <ol className="nb-index">
        {level.steps.map((step, i) => (
          <li key={step.id}>
            <Link href={stepHref(level.id, step.id)} aria-current={step.id === currentId ? 'page' : undefined}>
              <span className="font-hand text-pg-red-ink whitespace-nowrap">{level.badge}.{i + 1}</span>
              <span><StepTitle text={step.title[locale]} /></span>
              {statuses[step.id]?.done && <><Stamp className="w-7 h-auto" /><span className="sr-only">{t.status.done}</span></>}
            </Link>
          </li>
        ))}
      </ol>
    </Sheet>
  );
}
