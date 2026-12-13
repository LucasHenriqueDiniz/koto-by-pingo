import { useCallback, useMemo, useState } from 'react';
import { Link, useParams } from 'wouter';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { AdSlot } from '../components/ads/AdSlot';
import { LessonBlocks } from '../components/path/LessonBlocks';
import { LessonQuiz } from '../components/path/LessonQuiz';
import { KanaStepContent } from '../components/path/KanaStepContent';
import { usePageSEO } from '../hooks/usePageSEO';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { allPathSteps, findPathStep, stepHref } from '../data/path';
import { getPathStepStatuses, recordPathQuiz } from '../services/progress/progress.local';

export function PathStepPage() {
  const { level: levelId, step: stepId } = useParams<{ level: string; step: string }>();
  const t = useStrings().path;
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
  const status = useMemo(
    () => (found ? getPathStepStatuses([found.step])[found.step.id] : undefined),
    [found?.step, revision],
  );

  if (!found) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center space-y-5">
        <MaterialIcon name="search_off" size={48} className="text-muted-foreground mx-auto" />
        <h1 className="font-heading text-xl font-bold text-foreground">{t.step.notFoundTitle}</h1>
        <p className="text-sm text-[--color-text-secondary]">{t.step.notFoundText}</p>
        <Link
          href="/trilha"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-bold hover:opacity-90 transition-opacity"
        >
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

  const handleQuizFinish = (score: number) => {
    recordPathQuiz(step.id, score);
    refresh();
  };

  return (
    <article className="max-w-3xl mx-auto px-4 py-8 space-y-8">
      <div className="space-y-3">
        <Link
          href="/trilha"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[--color-text-secondary] hover:text-primary"
          data-testid="path-step-back"
        >
          <MaterialIcon name="arrow_back" size={18} />
          {t.step.back}
        </Link>
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-[--color-text-secondary]">
          {level.title[locale]} · {level.badge}.{index + 1} · {t.kinds[step.kind]}
        </p>
        <h1 className="font-heading text-3xl font-bold text-foreground leading-tight">{step.title[locale]}</h1>
        <p className="text-base text-[--color-text-secondary]">{step.summary[locale]}</p>
        {status && step.kind === 'kana' && (
          <p className="text-sm font-semibold text-primary" data-testid="path-step-kana-progress">
            {t.status.kanaProgress(status.mastered, status.total)}
          </p>
        )}
        {t.page.lessonLanguageNote && (
          <p className="text-xs text-[--color-text-secondary] bg-muted rounded-xl px-4 py-3">{t.page.lessonLanguageNote}</p>
        )}
      </div>

      {/* Above the lesson and the practice, never beside their buttons (CLAUDE.md §4). */}
      <AdSlot slot="banner" />

      {step.kind === 'kana' ? (
        <KanaStepContent step={step} onProgress={refresh} />
      ) : (
        <>
          <LessonBlocks blocks={step.blocks} />
          {step.furtherReading && step.furtherReading.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[--color-text-secondary]">{t.step.furtherReading}</p>
              <ul className="space-y-1">
                {step.furtherReading.map(link => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-primary inline-flex items-center gap-1 hover:underline"
                    >
                      {link.label}
                      <MaterialIcon name="open_in_new" size={16} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <section className="bg-card border border-border rounded-2xl p-5 sm:p-6 space-y-4" aria-labelledby="path-quiz-heading">
            <h2 id="path-quiz-heading" className="font-heading text-lg font-bold">
              {t.quiz.heading}
            </h2>
            <LessonQuiz key={step.id} questions={step.quiz} onFinish={handleQuizFinish} />
          </section>
        </>
      )}

      {status?.done && (
        <section className="bg-[#DCFCE7] text-[#166534] rounded-2xl p-5 space-y-3" data-testid="path-step-done">
          <p className="font-heading text-lg font-bold flex items-center gap-2">
            <MaterialIcon name="check_circle" filled size={22} />
            {t.step.doneTitle}
          </p>
          <p className="text-sm">{t.step.doneText}</p>
          <div className="flex flex-wrap gap-2">
            {next && (
              <Link
                href={stepHref(next.level.id, next.step.id)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-bold hover:opacity-90"
                data-testid="path-step-next"
              >
                {t.step.nextStep}: {next.step.title[locale]}
                <MaterialIcon name="arrow_forward" size={18} />
              </Link>
            )}
            <Link
              href="/trilha"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-current text-sm font-bold"
            >
              {t.step.backToPath}
            </Link>
          </div>
        </section>
      )}

    </article>
  );
}
