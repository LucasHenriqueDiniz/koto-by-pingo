import { useCallback, useMemo, useState } from 'react';
import { Link, useParams } from 'wouter';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { Sticker } from '../components/practice/Sticker';
import { AdSlot } from '../components/ads/AdSlot';
import { LessonBlocks } from '../components/path/LessonBlocks';
import { LessonQuiz } from '../components/path/LessonQuiz';
import { KanaStepContent, type PracticeMode } from '../components/path/KanaStepContent';
import { usePageSEO } from '../hooks/usePageSEO';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { allPathSteps, findPathStep, stepHref } from '../data/path';
import { getPathStepStatuses, recordPathQuiz } from '../services/progress/progress.local';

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
        <h1 className="pg-panel-title">{t.step.notFoundTitle}</h1>
        <p className="text-[15px] font-semibold text-(--color-text-secondary)">{t.step.notFoundText}</p>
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

  // One column that may be narrower than its content: a wide table then scrolls inside its card
  // instead of making the whole page scroll sideways on a phone.
  return (
    <article className="max-w-3xl mx-auto px-[var(--pg-gutter)] py-8 grid grid-cols-[minmax(0,1fr)] gap-8">
      <header className="grid gap-3">
        <nav aria-label={strings.common.nav.breadcrumbLabel}>
          <ol className="pg-crumbs">
            <li>
              <Link href="/trilha" data-testid="path-step-back">{t.page.title}</Link>
            </li>
            <li aria-hidden="true">›</li>
            <li>{level.title[locale]}</li>
          </ol>
        </nav>
        <div className="flex flex-wrap gap-2">
          <span className="pg-chip" data-tone="red">{level.badge}.{index + 1}</span>
          <span className="pg-chip">{t.kinds[step.kind]}</span>
          {status && step.kind === 'kana' && (
            <span className="pg-chip" data-tone="green" data-testid="path-step-kana-progress">
              {t.status.kanaProgress(status.mastered, status.total)}
            </span>
          )}
        </div>
        <h1 className="pg-h2">{step.title[locale]}</h1>
        <p className="pg-lead">{step.summary[locale]}</p>
        {t.page.lessonLanguageNote && (
          <p className="pg-card px-4 py-3 text-sm font-semibold text-(--color-text-secondary)">{t.page.lessonLanguageNote}</p>
        )}
      </header>

      {/* Above the lesson and the practice, never beside their buttons (CLAUDE.md §4). */}
      <AdSlot slot="banner" />

      {step.kind === 'kana' ? (
        // The key closes a running practice when the step changes: its queue keeps the kana it opened with.
        <KanaStepContent
          key={step.id}
          step={step}
          mode={practiceMode}
          onModeChange={setPracticeMode}
          onProgress={refresh}
        />
      ) : (
        <>
          <LessonBlocks blocks={step.blocks} />
          {step.furtherReading && step.furtherReading.length > 0 && (
            <div className="grid gap-2">
              <p className="pg-explain-title text-(--color-text-secondary)">{t.step.furtherReading}</p>
              <ul className="grid gap-1">
                {step.furtherReading.map(link => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[15px] font-extrabold text-pg-sky-ink inline-flex items-center gap-1 hover:underline"
                    >
                      {link.label}
                      <MaterialIcon name="open_in_new" size={16} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <section className="grid gap-4" aria-labelledby="path-quiz-heading">
            <h2 id="path-quiz-heading" className="pg-panel-title">
              {t.quiz.heading}
            </h2>
            <LessonQuiz key={step.id} questions={step.quiz} onFinish={score => handleQuizFinish(score, step.quiz.length)} />
          </section>
        </>
      )}

      {status?.done && (
        <section
          className="pg-panel grid-cols-[64px_minmax(0,1fr)] sm:grid-cols-[88px_minmax(0,1fr)] items-center border-pg-green-line bg-pg-green-wash shadow-[0_5px_0_var(--pg-green-line)]"
          data-testid="path-step-done"
        >
          <Sticker pose="celebrate" className="w-full h-auto" />
          <div className="grid gap-1">
            <p className="text-xl font-black text-pg-green-ink">{t.step.doneTitle}</p>
            <p className="text-[15px] font-semibold text-foreground">{t.step.doneText}</p>
          </div>
          <div className="col-span-full flex flex-wrap gap-2">
            {next && (
              <Link href={stepHref(next.level.id, next.step.id)} className="pg-btn pg-btn-success" data-testid="path-step-next">
                {t.step.nextStep}: {next.step.title[locale]}
                <MaterialIcon name="arrow_forward" size={18} />
              </Link>
            )}
            <Link href="/trilha" className="pg-btn pg-btn-ghost">
              {t.step.backToPath}
            </Link>
          </div>
        </section>
      )}

    </article>
  );
}
