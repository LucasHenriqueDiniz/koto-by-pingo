import { useCallback, useMemo, useState } from 'react';
import { Link, useParams } from 'wouter';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { Stamp } from '../components/notebook/Stamp';
import { EndOfPageAd } from '../components/ads/AdSlot';
import { LessonBlocks } from '../components/path/LessonBlocks';
import { LessonQuiz } from '../components/path/LessonQuiz';
import { KanaStepContent, type PracticeMode } from '../components/path/KanaStepContent';
import { usePageSEO } from '../hooks/usePageSEO';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { allPathSteps, findPathStep, stepHref } from '../data/path';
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

  return (
    <article className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 pt-5 lg:pt-7 pb-6 grid grid-cols-[minmax(0,1fr)] gap-5 lg:gap-6">
      <header className={`grid gap-2 ${isKana ? '' : 'max-w-3xl'}`}>
        <nav aria-label={strings.common.nav.breadcrumbLabel}>
          <ol className="pg-crumbs">
            <li>
              <Link href="/trilha" data-testid="path-step-back">{t.page.title}</Link>
            </li>
            <li aria-hidden="true">›</li>
            <li>{level.title[locale]}</li>
          </ol>
        </nav>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
          <h1 className="pg-h2">{step.title[locale]}</h1>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-(--color-text-secondary)">
            <span className="font-hand text-xl text-pg-red-ink">{level.badge}.{index + 1}</span>
            <span>{t.kinds[step.kind]}</span>
            {status && isKana && <span data-testid="path-step-kana-progress">{t.status.kanaProgress(status.mastered, status.total)}</span>}
            {status?.bestScore !== undefined && <span>{t.status.bestScore(status.bestScore)}</span>}
          </p>
        </div>
        {isKana ? <p className="sr-only">{step.summary[locale]}</p> : <p className="pg-lead">{step.summary[locale]}</p>}
        {t.page.lessonLanguageNote && (
          <p className="text-[15px] text-(--color-text-secondary)">{t.page.lessonLanguageNote}</p>
        )}
      </header>

      {isKana ? (
        // The key closes a running practice when the step changes: its queue keeps the kana it opened with.
        <KanaStepContent
          key={step.id}
          step={step}
          mode={practiceMode}
          onModeChange={setPracticeMode}
          onProgress={refresh}
          revision={revision}
        />
      ) : (
        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_330px] lg:gap-16">
          <div className="grid grid-cols-[minmax(0,1fr)] gap-12">
          <LessonBlocks blocks={step.blocks} />
          {step.furtherReading && step.furtherReading.length > 0 && (
            <div className="grid">
              <p className="pg-explain-title">{t.step.furtherReading}</p>
              <ul className="grid">
                {step.furtherReading.map(link => (
                  <li key={link.href}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="pg-link">
                      {link.label}
                      <MaterialIcon name="open_in_new" size={16} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <section className="grid gap-4" aria-labelledby="path-quiz-heading">
            <h2 id="path-quiz-heading" className="pg-section-title">{t.quiz.heading}</h2>
            <LessonQuiz key={step.id} questions={step.quiz} onFinish={score => handleQuizFinish(score, step.quiz.length)} />
          </section>
         </div>
         <LevelIndex level={level} currentId={step.id} revision={revision} />
        </div>
      )}

      {status?.done && (
        <section className="mt-8 grid gap-5 grid-cols-[84px_minmax(0,1fr)] sm:grid-cols-[112px_minmax(0,1fr)] items-center justify-self-start" data-testid="path-step-done">
          <Stamp className="w-full h-auto -rotate-12" />
          <div className="grid gap-1">
            <p className="text-2xl font-black tracking-tight">{t.step.doneTitle}</p>
            <p className="text-(--color-text-secondary)">{t.step.doneText}</p>
          </div>
        </section>
      )}

      {/* Turning the page: the step before, the path and the step after. */}
      <nav className="mt-8 pg-ruled grid sm:grid-cols-2 sm:gap-x-12 [&>*:nth-child(2)]:sm:border-t [&>*:nth-child(2)]:sm:border-t-pg-line-2 [&>*:nth-child(2)]:sm:-mt-px" aria-label={t.step.turnPage}>
        {next && (
          <Link href={stepHref(next.level.id, next.step.id)} className="group flex items-center gap-4 min-h-[76px] py-3 sm:order-2 hover:bg-pg-ice" data-testid="path-step-next">
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] text-(--color-text-secondary)">{t.step.nextStep}</span>
              <strong className="block leading-snug">{next.step.title[locale]}</strong>
            </span>
            <MaterialIcon name="arrow_forward" size={24} className="text-pg-red-ink" />
          </Link>
        )}
        {previous && (
          <Link href={stepHref(previous.level.id, previous.step.id)} className="group flex items-center gap-4 min-h-[76px] py-3 sm:order-1 hover:bg-pg-ice" data-testid="path-step-previous">
            <MaterialIcon name="arrow_back" size={24} className="text-pg-red-ink" />
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] text-(--color-text-secondary)">{t.step.previousStep}</span>
              <strong className="block leading-snug">{previous.step.title[locale]}</strong>
            </span>
          </Link>
        )}
      </nav>
      <Link href="/trilha" className="pg-link justify-self-start">{t.step.backToPath}</Link>

      <EndOfPageAd />
    </article>
  );
}

/** The level's steps at the side of a lesson, from 1024px: where this one is, and the way to any other. */
function LevelIndex({ level, currentId, revision }: { level: PathLevel; currentId: string; revision: number }) {
  const t = useStrings().path;
  const { locale } = useLocale();
  const statuses = useMemo(() => getPathStepStatuses(level.steps), [level, revision]);
  return (
    <nav aria-labelledby="path-level-index" className="max-lg:hidden self-start sticky top-[calc(var(--app-header-h)+24px)] grid gap-3">
      <h2 id="path-level-index" className="text-[17px]! tracking-normal!">{level.title[locale]}</h2>
      <ol className="nb-index">
        {level.steps.map((step, i) => (
          <li key={step.id}>
            <Link href={stepHref(level.id, step.id)} aria-current={step.id === currentId ? 'page' : undefined}>
              <span className="font-hand text-pg-red-ink">{level.badge}.{i + 1}</span>
              <span>{step.title[locale]}</span>
              {statuses[step.id]?.done && <><Stamp className="w-7 h-auto" /><span className="sr-only">{t.status.done}</span></>}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
