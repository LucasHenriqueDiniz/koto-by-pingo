import { useEffect, useMemo } from 'react';
import { Link, useLocation } from 'wouter';
import { MaterialIcon, type MaterialIconName } from '@/components/ui/MaterialIcon';
import { LANDING_ASSETS } from '@/constants/landingAssets';
import { updatePageSEO } from '../utils/seo';
import {
  getKanaStats,
  getKanaAccuracy,
  getPathStepStatuses,
  getStudyStreak,
  getWeeklyActivity,
} from '../services/progress/progress.local';
import { allPathSteps, stepHref } from '../data/path';
import { getWordOfDay } from '../utils/dailyWord';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { meaningIn } from '../strings/locale';
import type { Strings } from '../strings';
import type { KanaTrainingMode } from '../types/kana';

/** A kana training mode that has a quick-start button, and so a label in the catalogue. */
type QuickModeId = Extract<KanaTrainingMode, keyof Strings['app']['home']['quickModes']>;

interface QuickMode {
  mode: QuickModeId;
  icon: MaterialIconName;
  tone: 'sky' | 'grape' | 'beak' | 'green';
}

const QUICK_MODES: QuickMode[] = [
  { mode: 'flashcards', icon: 'style', tone: 'sky' },
  { mode: 'multiple_choice', icon: 'quiz', tone: 'grape' },
  { mode: 'listening', icon: 'hearing', tone: 'beak' },
  { mode: 'tracing', icon: 'stylus', tone: 'green' },
];

/**
 * The learner's home (/home, where a signed-in visitor lands): the next step of the path first,
 * then a quick drill, the numbers and the week, like the dashboard of the family's hubs.
 */
export function HomePage() {
  const [, navigate] = useLocation();
  const [, setKanaMode] = useLocalStorage<KanaTrainingMode>('kana_train_mode', 'typing');
  const t = useStrings();
  const home = t.app.home;
  const { locale } = useLocale();

  useEffect(() => {
    updatePageSEO(home.seoTitle, home.seoDescription);
  }, [home]);

  const stats = getKanaStats();
  const accuracy = getKanaAccuracy();
  const weekly = getWeeklyActivity();
  const todayCount = weekly[weekly.length - 1]?.count ?? 0;
  const streak = getStudyStreak();
  const wordOfDay = getWordOfDay();

  const steps = useMemo(() => allPathSteps(), []);
  const statuses = useMemo(() => getPathStepStatuses(steps.map(s => s.step)), [steps]);
  const next = steps.find(({ step }) => !statuses[step.id]?.done);
  const nextHref = next ? stepHref(next.level.id, next.step.id) : '/trilha';
  const levelDone = next ? next.level.steps.filter(step => statuses[step.id]?.done).length : 0;
  const levelPct = next && next.level.steps.length > 0 ? Math.round((levelDone / next.level.steps.length) * 100) : 100;

  const startQuick = (mode: KanaTrainingMode) => {
    setKanaMode(mode);
    navigate('/kana/treinar');
  };

  const dateFormat = new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <div>
      {/* Hero: the greeting and the way into today's step. */}
      <section className="pg-hero">
        <div className="max-w-6xl mx-auto px-5 lg:px-10 pt-6 pb-8 lg:pt-10 lg:pb-12 flex items-center gap-4 lg:gap-12">
          <div className="min-w-0 flex-1 grid gap-3 lg:gap-4 justify-items-start">
            <h1 className="pg-h1 text-foreground">{home.greeting}</h1>
            <p className="pg-lead max-w-[52ch]">{home.lead}</p>
            <div className="hidden sm:flex flex-wrap gap-3 pt-2">
              <Link href={nextHref} className="pg-btn pg-btn-primary pg-btn-xl" data-testid="home-continue-hero">
                {home.continuePath}
                <MaterialIcon name="arrow_forward" size={22} />
              </Link>
              <Link href="/kana" className="pg-btn pg-btn-xl">
                {home.practiceKana}
              </Link>
            </div>
          </div>
          <img
            src={LANDING_ASSETS.laptop}
            alt=""
            width={640}
            height={640}
            className="w-28 sm:w-36 lg:w-64 flex-shrink-0 self-start lg:self-center pointer-events-none select-none"
          />
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-5 lg:px-10 pb-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-6 lg:gap-8 items-start">
        <div className="grid gap-6 min-w-0">
          {/* The next step of the path. */}
          <section className="pg-panel" aria-labelledby="home-resume">
            <h2 id="home-resume" className="pg-panel-title">
              <MaterialIcon name="route" filled size={26} className="text-pg-green" />
              {home.resumeEyebrow}
            </h2>
            {next ? (
              <>
                <div className="flex items-start gap-4">
                  <span data-tone="green" className="pg-icon-box size-14 text-xl font-black">
                    {next.level.badge}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[19px] font-black leading-snug text-foreground">{next.step.title[locale]}</p>
                    <p className="text-[15px] font-semibold text-[hsl(var(--text-secondary))] leading-relaxed">
                      {next.step.summary[locale]}
                    </p>
                  </div>
                </div>
                <div className="grid gap-2">
                  <p className="text-[13px] font-extrabold text-[hsl(var(--text-secondary))]">
                    {home.levelOf(next.level.title[locale], t.path.page.levelProgress(levelDone, next.level.steps.length))}
                  </p>
                  <div className="pg-progress" data-tone="green" role="presentation">
                    <span style={{ width: `${levelPct}%` }} />
                  </div>
                </div>
                <Link
                  href={nextHref}
                  className="pg-btn pg-btn-success pg-btn-block pg-btn-xl"
                  data-testid="home-continue"
                >
                  {home.resume}
                  <MaterialIcon name="arrow_forward" size={22} />
                </Link>
              </>
            ) : (
              <p className="text-[15px] font-semibold text-[hsl(var(--text-secondary))]" data-testid="home-path-done">
                {t.path.page.allDone}
              </p>
            )}
          </section>

          {/* A quick kana drill in one tap. */}
          <section className="grid gap-3" aria-labelledby="home-quick">
            <h2 id="home-quick" className="text-[13px] font-black uppercase tracking-[0.12em] text-[hsl(var(--text-secondary))]">
              {home.quickAccess}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {QUICK_MODES.map(q => (
                <button
                  key={q.mode}
                  type="button"
                  onClick={() => startQuick(q.mode)}
                  className="pg-card-link flex flex-col items-center gap-2.5 px-3 py-5 mb-1"
                  data-testid={`quick-${q.mode}`}
                >
                  <span data-tone={q.tone} className="pg-icon-box size-14 rounded-2xl">
                    <MaterialIcon name={q.icon} filled size={30} />
                  </span>
                  <span className="text-[15px] font-black text-foreground">{home.quickModes[q.mode]}</span>
                </button>
              ))}
            </div>
          </section>

          {/* The numbers, in the family's tone tiles. */}
          <section className="pg-panel" aria-labelledby="home-progress">
            <h2 id="home-progress" className="pg-panel-title">
              <MaterialIcon name="bar_chart" size={26} className="text-pg-red" />
              {home.progressTitle}
            </h2>
            <div className="grid grid-cols-3 gap-2.5">
              <div className="pg-tile" data-tone="sky">
                <strong>
                  {stats.mastered}
                  <span className="text-[15px] opacity-60">/{stats.total}</span>
                </strong>
                <span>{home.masteredKana}</span>
              </div>
              <div className="pg-tile" data-tone="green">
                <strong>{accuracy}%</strong>
                <span>{home.accuracy}</span>
              </div>
              <div className="pg-tile" data-tone="beak">
                <strong>{todayCount}</strong>
                <span>{home.today}</span>
              </div>
            </div>
          </section>
        </div>

        <aside className="grid gap-6 min-w-0">
          {/* The week: the streak and a dot per day. */}
          <section className="pg-panel" aria-labelledby="home-week">
            <h2 id="home-week" className="pg-panel-title">
              <MaterialIcon name="local_fire_department" filled size={26} className="text-pg-beak" />
              {home.weekTitle}
            </h2>
            <div>
              <p className="text-[28px] font-black leading-tight text-pg-beak-ink" data-testid="home-streak">
                {home.streak(streak)}
              </p>
              <p className="text-[15px] font-semibold text-[hsl(var(--text-secondary))]">
                {todayCount > 0 ? home.streakToday : home.streakPending}
              </p>
            </div>
            <ol className="grid grid-cols-7 gap-1.5">
              {weekly.map(day => {
                const studied = day.count > 0;
                const label = dateFormat.format(new Date(`${day.date}T12:00:00`));
                return (
                  <li key={day.date} className="grid justify-items-center gap-1.5">
                    <span
                      className={`grid place-items-center size-9 rounded-full border-2 ${
                        studied
                          ? 'border-pg-beak-edge bg-pg-beak text-white'
                          : day.isToday
                            ? 'border-pg-beak bg-pg-beak-wash'
                            : 'border-pg-line-2 bg-pg-surface'
                      }`}
                      title={studied ? home.dayStudied(label) : home.dayMissed(label)}
                    >
                      {studied && <MaterialIcon name="check" size={20} weight={700} />}
                      <span className="sr-only">{studied ? home.dayStudied(label) : home.dayMissed(label)}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`text-xs font-black ${day.isToday ? 'text-pg-beak-ink' : 'text-[hsl(var(--text-secondary))]'}`}
                    >
                      {home.weekdays[day.weekday]}
                    </span>
                  </li>
                );
              })}
            </ol>
          </section>

          {/* The word of the day. */}
          <section className="pg-panel" aria-labelledby="home-word">
            <h2 id="home-word" className="pg-panel-title">
              <MaterialIcon name="auto_awesome" filled size={26} className="text-pg-grape" />
              {home.wordOfDay}
            </h2>
            <div className="rounded-[18px] border-2 border-pg-grape-line bg-pg-grape-wash px-4 py-5 text-center">
              <p lang="ja" className="font-japanese text-[64px] font-bold leading-none text-foreground">{wordOfDay.japanese}</p>
              <p lang="ja" className="mt-3 font-japanese text-lg font-bold text-pg-grape-ink">{wordOfDay.kana}</p>
              <p className="text-sm font-bold text-[hsl(var(--text-secondary))]">{wordOfDay.romaji}</p>
            </div>
            <p className="text-center text-[17px] font-black text-foreground">{meaningIn(wordOfDay, locale)}</p>
          </section>
        </aside>
      </div>
    </div>
  );
}
