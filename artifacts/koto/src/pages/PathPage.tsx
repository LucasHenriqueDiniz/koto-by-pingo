import { useEffect, useMemo, type CSSProperties } from 'react';
import { Link } from 'wouter';
import { PageHeader } from '../components/ui/PageHeader';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { AdSlot } from '../components/ads/AdSlot';
import { LANDING_ASSETS } from '../constants/landingAssets';
import { usePageSEO } from '../hooks/usePageSEO';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { PATH_LEVELS, allPathSteps, stepHref } from '../data/path';
import { getPathStepStatuses, type PathStepStatus } from '../services/progress/progress.local';
import type { PathLevel, PathStep } from '../types/path';

/** Each level keeps a colour of the family palette, in the order of the path. */
const LEVEL_TONES = ['green', 'sky', 'grape', 'beak', 'red', 'sky', 'grape'] as const;

/** How far each step's circle swings from the middle, in px: the winding path of a lesson map. */
const ZIGZAG = [0, 44, 68, 44, 0, -44, -68, -44];

function StepNode({ status, isNext, number }: { status: PathStepStatus | undefined; isNext: boolean; number: string }) {
  const base = 'grid place-items-center flex-shrink-0 rounded-full border-2 transition-transform group-hover:-translate-y-0.5';
  if (status?.done) {
    return (
      <span className={`${base} size-16 border-[var(--tone-edge)] bg-[var(--tone)] text-white shadow-[0_5px_0_var(--tone-edge)]`}>
        <MaterialIcon name="check" size={34} weight={700} />
      </span>
    );
  }
  if (isNext) {
    return (
      <span
        className={`${base} size-[76px] border-[var(--tone-edge)] bg-[var(--tone)] text-white shadow-[0_6px_0_var(--tone-edge)] outline-4 outline-offset-4 outline-[var(--tone-line)]`}
      >
        <MaterialIcon name="play_arrow" filled size={40} />
      </span>
    );
  }
  return (
    <span className={`${base} size-16 border-pg-line-2 bg-pg-surface text-[hsl(var(--text-secondary))] shadow-[0_5px_0_var(--pg-line-2)] text-lg font-black`}>
      {number}
    </span>
  );
}

export function PathPage() {
  const t = useStrings().path;
  const nav = useStrings().common.nav;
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

  const totalDone = steps.filter(({ step }) => statuses[step.id]?.done).length;
  const levelsComplete = PATH_LEVELS.filter(level => level.steps.length > 0 && levelDone(level) === level.steps.length).length;
  const levelsWithSteps = PATH_LEVELS.filter(level => level.steps.length > 0).length;

  return (
    <div>
      <PageHeader
        title={t.page.title}
        description={t.page.description}
        crumbs={[{ label: nav.home, href: '/' }, { label: t.page.title }]}
        art={LANDING_ASSETS.hiragana}
      />

      <div className="max-w-6xl mx-auto px-5 lg:px-10 pb-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-10 items-start">
        {/* The rail: first on a phone, so the next step sits right under the title; on the right from 1024px. */}
        <aside className="grid gap-6 min-w-0 lg:col-start-2 lg:row-start-1 lg:sticky lg:top-[calc(var(--app-header-h)+24px)]">
          {next ? (
            <section className="pg-panel" data-tone={LEVEL_TONES[PATH_LEVELS.indexOf(next.level) % LEVEL_TONES.length]} aria-labelledby="path-next">
              <h2 id="path-next" className="pg-panel-title">
                <MaterialIcon name="flag" filled size={26} className="text-[var(--tone)]" />
                {t.page.nextUp}
              </h2>
              <div>
                <p className="text-[13px] font-black text-[hsl(var(--text-secondary))]">
                  {t.page.levelLabel(next.level.badge)} · {next.level.title[locale]}
                </p>
                <p className="text-lg font-black leading-snug text-foreground">{next.step.title[locale]}</p>
                <p className="text-sm font-semibold text-[hsl(var(--text-secondary))]">{next.step.summary[locale]}</p>
              </div>
              <Link
                href={stepHref(next.level.id, next.step.id)}
                className="pg-btn pg-btn-success pg-btn-block pg-btn-xl"
                data-testid="path-next-step"
              >
                {started ? t.page.continue : t.page.start}
                <MaterialIcon name="arrow_forward" size={22} />
              </Link>
            </section>
          ) : (
            <p className="pg-panel text-[15px] font-semibold" data-testid="path-all-done">{t.page.allDone}</p>
          )}

          {/* For a visitor with no progress: someone who already knows some Japanese should not start at kana. */}
          {!started && (
            <Link
              href="/trilha/nivelamento"
              className="pg-card-link flex items-center gap-4 p-4 mb-1"
              data-testid="path-placement-banner"
            >
              <span data-tone="sky" className="pg-icon-box">
                <MaterialIcon name="quiz" filled size={26} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-base font-black text-foreground">{t.placement.banner.title}</p>
                <p className="text-sm font-semibold text-[hsl(var(--text-secondary))]">{t.placement.banner.text}</p>
                <p className="mt-1 text-[13px] font-black uppercase tracking-[0.06em] text-pg-sky-ink">{t.placement.banner.cta}</p>
              </div>
            </Link>
          )}

          <section className="pg-panel hidden lg:grid" aria-labelledby="path-progress">
            <h2 id="path-progress" className="pg-panel-title">
              <MaterialIcon name="bar_chart" size={26} className="text-pg-red" />
              {t.page.progressTitle}
            </h2>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="pg-tile" data-tone="green">
                <strong>
                  {totalDone}
                  <span className="text-[15px] opacity-60">/{steps.length}</span>
                </strong>
                <span>{t.page.stepsDone}</span>
              </div>
              <div className="pg-tile" data-tone="sky">
                <strong>
                  {levelsComplete}
                  <span className="text-[15px] opacity-60">/{levelsWithSteps}</span>
                </strong>
                <span>{t.page.levelsDone}</span>
              </div>
            </div>
          </section>
        </aside>

        <div className="min-w-0 space-y-8 lg:col-start-1 lg:row-start-1">
          <p className="text-[15px] font-semibold text-[hsl(var(--text-secondary))] leading-relaxed">{t.page.intro}</p>
          {t.page.lessonLanguageNote && (
            <p className="pg-card px-4 py-3 text-sm font-semibold text-[hsl(var(--text-secondary))]">{t.page.lessonLanguageNote}</p>
          )}

          {PATH_LEVELS.map((level, levelIndex) => {
            const done = levelDone(level);
            const tone = LEVEL_TONES[levelIndex % LEVEL_TONES.length];
            const pct = level.steps.length > 0 ? Math.round((done / level.steps.length) * 100) : 0;
            return (
              <section
                key={level.id}
                data-tone={tone}
                className="space-y-8"
                aria-labelledby={`path-level-${level.id}`}
                data-testid={`path-level-${level.id}`}
              >
                {/* The level's banner, in its colour. */}
                <div className="rounded-3xl border-2 border-[var(--tone-edge)] bg-[var(--tone)] px-5 py-5 sm:px-6 text-white shadow-[0_5px_0_var(--tone-edge)]">
                  <p className="text-[13px] font-black uppercase tracking-[0.12em] text-white/85">{t.page.levelLabel(level.badge)}</p>
                  <h2
                    id={`path-level-${level.id}`}
                    className="scroll-mt-[calc(var(--app-header-h)+16px)] mt-1 text-2xl font-black leading-tight"
                  >
                    {level.title[locale]}
                  </h2>
                  <p className="mt-1 text-[15px] font-semibold leading-relaxed text-white/90">{level.summary[locale]}</p>
                  {level.steps.length > 0 && (
                    <div className="mt-4 flex items-center gap-3">
                      <div className="relative h-3 flex-1 overflow-hidden rounded-full bg-black/20" role="presentation">
                        <span className="block h-full rounded-full bg-white" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-[13px] font-black tabular-nums">{t.page.levelProgress(done, level.steps.length)}</span>
                    </div>
                  )}
                </div>

                {level.steps.length > 0 && (
                  // The side padding is the widest swing of the zigzag (68px, 0.55 of it on a phone), so a
                  // shifted row stays inside the column instead of pushing the page sideways.
                  <ol className="mx-auto grid max-w-lg gap-7 px-[38px] sm:px-[68px]">
                    {level.steps.map((step, i) => {
                      const status = statuses[step.id];
                      const isNext = next?.step.id === step.id;
                      const zig = ZIGZAG[i % ZIGZAG.length];
                      return (
                        <li
                          key={step.id}
                          className="translate-x-[calc(var(--zig)*0.55px)] sm:translate-x-[calc(var(--zig)*1px)]"
                          style={{ '--zig': zig } as CSSProperties}
                        >
                          {isNext && (
                            <span className="mb-2 ml-1 inline-block rounded-xl border-2 border-[var(--tone-line)] bg-pg-surface px-3 py-1 text-xs font-black uppercase tracking-[0.1em] text-[var(--tone-ink)] shadow-[0_3px_0_var(--tone-line)]">
                              {t.page.startHere}
                            </span>
                          )}
                          <Link
                            href={stepHref(level.id, step.id)}
                            className="group flex items-center gap-4 rounded-3xl pr-2"
                            data-testid={`path-step-${step.id}`}
                          >
                            <StepNode status={status} isNext={isNext} number={String(i + 1)} />
                            <div className="min-w-0 flex-1">
                              <p className="text-[13px] font-black text-[hsl(var(--text-secondary))]">
                                {level.badge}.{i + 1}
                              </p>
                              <p className="text-base font-black leading-snug text-foreground group-hover:text-[var(--tone-ink)]">
                                {step.title[locale]}
                              </p>
                              <p className="truncate text-[13px] font-semibold text-[hsl(var(--text-secondary))]">{stepDetail(step)}</p>
                            </div>
                            <span className="sr-only">
                              {status?.done ? t.status.done : isNext ? t.status.next : t.status.todo}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ol>
                )}

                {level.tools.length > 0 && (
                  <div className="pg-card space-y-3 px-5 py-4">
                    <p className="text-[13px] font-black uppercase tracking-[0.12em] text-[hsl(var(--text-secondary))]">{t.page.toolsHeading}</p>
                    <div className="flex flex-wrap gap-2">
                      {level.tools.map(tool => (
                        <Link key={tool.href} href={tool.href} className="pg-chip hover:brightness-95">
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
    </div>
  );
}
