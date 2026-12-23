import { useEffect, useMemo } from 'react';
import { Link, useLocation } from 'wouter';
import { StepGlyph } from '@/components/path/StepGlyph';
import { KanaSquare, KanaTable } from '@/components/notebook/KanaTable';
import { Stamp } from '@/components/notebook/Stamp';
import { MaterialIcon, type MaterialIconName } from '@/components/ui/MaterialIcon';
import { allKana } from '../data/kana';
import { outlineHref, outlineSteps } from '../data/path/outline';
import { useKanaMarks, type KanaMarks } from '../hooks/useKanaMarks';
import { useLocalStorage } from '../hooks/useLocalStorage';
import {
  getKanaAccuracy,
  getKanaStats,
  getPathStepStatuses,
  getStudyStreak,
  getWeakKana,
  getWeeklyActivity,
  nextStepIndex,
} from '../services/progress/progress.local';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { meaningIn } from '../strings/locale';
import type { Strings } from '../strings';
import type { KanaItem, KanaTrainingMode } from '../types/kana';
import type { PathOutlineLevel, PathOutlineStep } from '../types/path';
import { getWordOfDay } from '../utils/dailyWord';
import { updatePageSEO } from '../utils/seo';

/** A kana training mode that has a quick-start button, and so a label in the catalogue. */
type QuickModeId = Extract<KanaTrainingMode, keyof Strings['app']['home']['quickModes']>;

const QUICK_MODES: { mode: QuickModeId; icon: MaterialIconName }[] = [
  { mode: 'flashcards', icon: 'style' },
  { mode: 'multiple_choice', icon: 'quiz' },
  { mode: 'listening', icon: 'hearing' },
  { mode: 'tracing', icon: 'stylus' },
];

/** Of a step with many kana, how many the home shows: the two rows to learn next. */
const STEP_KANA = 10;
/** The kana to review that fit in a row. */
const REVIEW_KANA = 5;

const kanaById = new Map(allKana.map(kana => [kana.id, kana]));

/** The rows of the step the learner is on: those with a kana still to master, from the first of them. */
function currentRows(kana: KanaItem[], marks: KanaMarks): KanaItem[] {
  const pending = new Set(kana.filter(item => marks[item.id].state !== 'mastered').map(item => item.row));
  return kana.filter(item => pending.has(item.row)).slice(0, STEP_KANA);
}

/**
 * The learner's home (/home, and / for whoever already studied in this browser): the page of the notebook they
 * left open, what to review, a quick drill, the numbers and the week.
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
  const marks = useKanaMarks(allKana);
  const review = getWeakKana(allKana.map(kana => kana.id), REVIEW_KANA).map(id => kanaById.get(id)!);

  const steps = useMemo(() => outlineSteps(), []);
  const statuses = useMemo(() => getPathStepStatuses(steps.map(s => s.step)), [steps]);
  const next = steps[nextStepIndex(steps.map(s => s.step), statuses)];
  const levelDone = next ? next.level.steps.filter(step => statuses[step.id]?.done).length : 0;

  const startQuick = (mode: KanaTrainingMode) => {
    setKanaMode(mode);
    navigate('/kana/treinar');
  };

  const dateFormat = new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 pt-5 lg:pt-10 pb-12 grid grid-cols-[minmax(0,1fr)] gap-8 lg:gap-12">
      <header className="grid gap-1.5">
        <h1 className="pg-h1">{home.greeting}</h1>
        <p className="pg-lead">{home.lead}</p>
      </header>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-11 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16 items-start">
        {/* On a phone the two columns are one, and the word of the day goes last. */}
        <div className="max-lg:contents lg:grid lg:grid-cols-[minmax(0,1fr)] lg:gap-14">
          <section aria-labelledby="home-resume" className="grid gap-5">
            <h2 id="home-resume" className="pg-section-title">{home.resumeEyebrow}</h2>
            {next ? (
              <NextStep level={next.level} step={next.step} marks={marks} levelDone={levelDone} />
            ) : (
              <p className="text-(--color-text-secondary)" data-testid="home-path-done">{t.path.page.allDone}</p>
            )}
          </section>

          {review.length > 0 && (
            <section aria-labelledby="home-review" className="grid gap-4" data-testid="home-review">
              <div>
                <h2 id="home-review" className="pg-section-title">{home.reviewTitle}</h2>
                <p className="text-(--color-text-secondary)">{home.reviewText}</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-[minmax(0,420px)_auto] sm:items-center sm:justify-start sm:gap-7">
                <ul className="nb-table" style={{ '--cols': REVIEW_KANA } as React.CSSProperties}>
                  {review.map(kana => (
                    <li key={kana.id}>
                      <span className="nb-cell" data-state="weak"><KanaSquare kana={kana} mark={marks[kana.id]} /></span>
                    </li>
                  ))}
                </ul>
                <Link href="/kana/revisar" className="pg-btn sm:min-w-40" data-testid="home-review-start">{home.review}</Link>
              </div>
            </section>
          )}

          <section aria-labelledby="home-quick" className="grid gap-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6">
              <h2 id="home-quick" className="pg-section-title">{home.quickAccess}</h2>
              <Link href="/kana" className="pg-link">{home.practiceKana}</Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {QUICK_MODES.map(q => (
                <button key={q.mode} type="button" onClick={() => startQuick(q.mode)} className="pg-btn justify-start sm:justify-center px-4" data-testid={`quick-${q.mode}`}>
                  <MaterialIcon name={q.icon} size={24} className="text-pg-red-ink" />
                  {home.quickModes[q.mode]}
                </button>
              ))}
            </div>
          </section>

          <section aria-labelledby="home-word" className="grid gap-4 max-lg:order-last">
            <h2 id="home-word" className="pg-section-title">{home.wordOfDay}</h2>
            <div className="lg:grid lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:items-end lg:gap-8">
              <div className="nb-word">
                <span lang="ja" className="min-h-36" style={{ fontSize: `${Math.min(76, 230 / [...wordOfDay.japanese].length)}px` }}>{wordOfDay.japanese}</span>
                <span lang="ja" className="text-xl">{wordOfDay.kana}</span>
              </div>
              <p className="max-lg:mt-2.5 text-lg lg:text-2xl"><strong className="lg:block">{meaningIn(wordOfDay, locale)}</strong> <span className="text-(--color-text-secondary)">{wordOfDay.romaji}</span></p>
            </div>
          </section>
        </div>

        <div className="max-lg:contents lg:grid lg:grid-cols-[minmax(0,1fr)] lg:gap-11">
          <section aria-labelledby="home-week" className="grid gap-4">
            <div>
              <h2 id="home-week" className="pg-section-title">{home.weekTitle}</h2>
              <p className="mt-1.5">
                <strong className="font-hand text-[25px] leading-tight text-pg-red-ink" data-testid="home-streak">{home.streak(streak)}</strong>
              </p>
              <p className="text-(--color-text-secondary)">{todayCount > 0 ? home.streakToday : home.streakPending}</p>
            </div>
            <ol className="nb-table" style={{ '--cols': 7 } as React.CSSProperties}>
              {weekly.map((day, i) => {
                const label = dateFormat.format(new Date(`${day.date}T12:00:00`));
                const said = day.count > 0 ? home.dayStudied(label) : home.dayMissed(label);
                return (
                  <li key={day.date}>
                    <span className="nb-cell" title={said}>
                      <span className="nb-square nb-square-plain">
                        {day.count > 0 && <Stamp className="nb-stamp-day" tilt={((i * 11) % 24) - 12} />}
                        <span className="sr-only">{said}</span>
                      </span>
                      <span className={`nb-reading ${day.isToday ? 'font-black text-pg-red-ink' : ''}`} aria-hidden="true">{home.weekdays[day.weekday]}</span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </section>

          <section aria-labelledby="home-progress" className="grid gap-3">
            <h2 id="home-progress" className="pg-section-title">{home.progressTitle}</h2>
            <dl className="pg-ruled">
              <Figure value={stats.mastered} total={stats.total} label={home.masteredKana} />
              <Figure value={`${accuracy}%`} label={home.accuracy} />
              <Figure value={todayCount} label={home.today} />
            </dl>
          </section>
        </div>
      </div>
    </div>
  );
}

function Figure({ value, total, label }: { value: string | number; total?: number; label: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2">
      <dt>{label}</dt>
      <dd className="whitespace-nowrap">
        <strong className="font-hand text-[27px] leading-tight">{value}</strong>
        {total !== undefined && <span className="text-(--color-text-secondary)">/{total}</span>}
      </dd>
    </div>
  );
}

/** The page of the notebook left open: the step, its kana with how well each one is known, and the way back in. */
function NextStep({ level, step, marks, levelDone }: { level: PathOutlineLevel; step: PathOutlineStep; marks: KanaMarks; levelDone: number }) {
  const t = useStrings();
  const home = t.app.home;
  const { locale } = useLocale();
  const href = outlineHref(level.id, step.id);
  const kana = step.kanaIds?.map(id => kanaById.get(id)!);
  const rows = kana && currentRows(kana, marks);
  return (
    <div className={`grid gap-x-4 gap-y-5 sm:gap-x-8 items-start ${rows ? 'sm:grid-cols-[minmax(0,320px)_minmax(0,1fr)]' : 'grid-cols-[112px_minmax(0,1fr)] sm:grid-cols-[220px_minmax(0,1fr)]'}`}>
      {rows ? (
        <KanaTable
          items={rows}
          marks={marks}
          currentId={rows.find(item => marks[item.id].state !== 'mastered')?.id}
          label={home.stepKana}
          testIdPrefix="home-kana"
        />
      ) : (
        <span className="nb-cell nb-cell-framed sm:row-span-2" data-state="learning" aria-hidden="true">
          <span className="nb-square"><StepGlyph step={step} /></span>
        </span>
      )}
      <div className={rows ? 'grid gap-4' : 'contents'}>
        <div className="grid gap-1 min-w-0">
          <p className="font-hand text-[21px] leading-tight text-pg-red-ink">{level.badge}.{level.steps.indexOf(step) + 1}</p>
          <h3 className="text-[23px] leading-tight">{step.title[locale]}</h3>
          <p className="text-(--color-text-secondary) leading-snug">{step.summary[locale]}</p>
        </div>
        <div className={`grid gap-4 ${rows ? '' : 'max-sm:col-span-2 sm:col-start-2'}`}>
          <Link href={href} className="pg-btn pg-btn-primary pg-btn-xl sm:justify-self-start sm:min-w-56" data-testid="home-continue">
            {home.resume}
            <MaterialIcon name="arrow_forward" size={22} />
          </Link>
          <div className="grid gap-1.5">
            <div className="pg-progress" role="presentation"><span style={{ width: `${Math.round((levelDone / level.steps.length) * 100)}%` }} /></div>
            <p className="text-[15px] text-(--color-text-secondary)">{home.levelOf(level.title[locale], t.path.page.levelProgress(levelDone, level.steps.length))}</p>
            <Link href="/trilha" className="pg-link justify-self-start">{t.path.step.backToPath}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
