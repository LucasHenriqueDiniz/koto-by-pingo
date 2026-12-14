import { useEffect, useMemo } from 'react';
import { Link } from 'wouter';
import { PageHeader } from '../components/ui/PageHeader';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { ProgressBar } from '../components/ui/ProgressBar';
import { AdSlot } from '../components/ads/AdSlot';
import { usePageSEO } from '../hooks/usePageSEO';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { PATH_LEVELS, allPathSteps, stepHref } from '../data/path';
import { getPathStepStatuses, type PathStepStatus } from '../services/progress/progress.local';
import type { PathLevel, PathStep } from '../types/path';

function StepStatusIcon({ status, isNext }: { status: PathStepStatus | undefined; isNext: boolean }) {
  if (status?.done) {
    return <MaterialIcon name="check_circle" filled size={24} className="text-[#2F9E44] flex-shrink-0" />;
  }
  if (isNext) {
    return <MaterialIcon name="play_circle" filled size={24} className="text-primary flex-shrink-0" />;
  }
  return <MaterialIcon name="radio_button_unchecked" size={24} className="text-[--color-text-secondary] flex-shrink-0" />;
}

export function PathPage() {
  const t = useStrings().path;
  const { locale } = useLocale();
  usePageSEO(t.page.seoTitle, t.page.seoDescription);

  // /trilha#path-level-n5, linked from the JLPT list pages: a link inside the app does not scroll by itself.
  useEffect(() => {
    const target = window.location.hash.slice(1);
    if (target) document.getElementById(target)?.scrollIntoView();
  }, []);

  const steps = useMemo(() => allPathSteps(), []);
  const statuses = useMemo(() => getPathStepStatuses(steps.map(s => s.step)), [steps]);
  const next = steps.find(({ step }) => !statuses[step.id]?.done);
  const started = steps.some(({ step }) => statuses[step.id]?.done);

  const stepDetail = (step: PathStep): string => {
    const status = statuses[step.id];
    if (status?.testedOut) return t.status.testedOut;
    if (step.kind === 'kana' && status) return t.status.kanaProgress(status.mastered, status.total);
    if (step.kind === 'lesson' && status?.bestScore !== undefined) return t.status.bestScore(status.bestScore);
    return t.kinds[step.kind];
  };

  const levelDone = (level: PathLevel) => level.steps.filter(step => statuses[step.id]?.done).length;

  return (
    <div>
      <PageHeader title={t.page.title} description={t.page.description} />

      <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        <p className="text-sm text-[--color-text-secondary] leading-relaxed">{t.page.intro}</p>
        {t.page.lessonLanguageNote && (
          <p className="text-xs text-[--color-text-secondary] bg-muted rounded-xl px-4 py-3">{t.page.lessonLanguageNote}</p>
        )}

        {/* Next step */}
        {next ? (
          <Link
            href={stepHref(next.level.id, next.step.id)}
            className="flex items-center gap-4 bg-primary text-primary-foreground rounded-2xl p-5 hover:opacity-95 transition-opacity"
            data-testid="path-next-step"
          >
            <MaterialIcon name="play_arrow" filled size={32} className="flex-shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold uppercase tracking-[0.12em] opacity-80">{t.page.nextUp}</p>
              <p className="font-heading text-lg font-bold leading-snug">{next.step.title[locale]}</p>
              <p className="text-sm opacity-90 truncate">{next.step.summary[locale]}</p>
            </div>
            <MaterialIcon name="arrow_forward" size={24} className="flex-shrink-0" />
          </Link>
        ) : (
          <p className="bg-card border border-border rounded-2xl p-5 text-sm" data-testid="path-all-done">{t.page.allDone}</p>
        )}

        {/* For a visitor with no progress: someone who already knows some Japanese should not start at kana. */}
        {!started && (
          <Link
            href="/trilha/nivelamento"
            className="flex items-center gap-4 bg-card border border-border rounded-2xl p-5 hover:border-primary transition-colors"
            data-testid="path-placement-banner"
          >
            <MaterialIcon name="quiz" size={28} className="text-primary flex-shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="font-heading text-base font-bold text-foreground">{t.placement.banner.title}</p>
              <p className="text-sm text-[--color-text-secondary]">{t.placement.banner.text}</p>
            </div>
            <span className="text-sm font-bold text-primary flex-shrink-0">{t.placement.banner.cta}</span>
          </Link>
        )}

        {PATH_LEVELS.map(level => {
          const done = levelDone(level);
          return (
            <section
              key={level.id}
              className="bg-card border border-border rounded-2xl p-5 sm:p-6 space-y-4"
              aria-labelledby={`path-level-${level.id}`}
              data-testid={`path-level-${level.id}`}
            >
              <div className="flex items-start gap-4">
                <span className="flex-shrink-0 min-w-12 h-12 px-2 rounded-xl bg-accent text-primary font-heading font-bold text-lg flex items-center justify-center">
                  {level.badge}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 id={`path-level-${level.id}`} className="scroll-mt-36 lg:scroll-mt-24 font-heading text-lg font-bold text-foreground leading-snug">
                    {level.title[locale]}
                  </h2>
                  <p className="text-sm text-[--color-text-secondary] leading-relaxed">{level.summary[locale]}</p>
                </div>
              </div>

              {level.steps.length > 0 && (
                <>
                  <div className="space-y-1.5">
                    <ProgressBar value={done} max={level.steps.length} />
                    <p className="text-xs text-[--color-text-secondary]">{t.page.levelProgress(done, level.steps.length)}</p>
                  </div>
                  <ol className="space-y-1">
                    {level.steps.map((step, i) => {
                      const status = statuses[step.id];
                      const isNext = next?.step.id === step.id;
                      return (
                        <li key={step.id}>
                          <Link
                            href={stepHref(level.id, step.id)}
                            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-muted ${isNext ? 'bg-accent' : ''}`}
                            data-testid={`path-step-${step.id}`}
                          >
                            <StepStatusIcon status={status} isNext={isNext} />
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-semibold text-foreground leading-snug">
                                <span className="text-[--color-text-secondary] font-normal mr-1.5">{level.badge}.{i + 1}</span>
                                {step.title[locale]}
                              </p>
                              <p className="text-xs text-[--color-text-secondary] truncate">{stepDetail(step)}</p>
                            </div>
                            <span className="sr-only">
                              {status?.done ? t.status.done : isNext ? t.status.next : t.status.todo}
                            </span>
                            <MaterialIcon name="chevron_right" size={20} className="text-[--color-text-secondary] flex-shrink-0" />
                          </Link>
                        </li>
                      );
                    })}
                  </ol>
                </>
              )}

              {level.tools.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[--color-text-secondary]">{t.page.toolsHeading}</p>
                  <div className="flex flex-wrap gap-2">
                    {level.tools.map(tool => (
                      <Link
                        key={tool.href}
                        href={tool.href}
                        className="text-sm font-semibold px-3.5 py-2 rounded-full border border-border bg-background hover:border-primary hover:text-primary transition-colors"
                      >
                        {tool.label[locale]}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </section>
          );
        })}

        {/* After the editorial content, away from the next-step button (CLAUDE.md §4). */}
        <AdSlot slot="banner" />
      </div>
    </div>
  );
}
