import { useEffect, useMemo } from 'react';
import { Link, useLocation } from 'wouter';
import { StepGlyph } from '@/components/path/StepGlyph';
import { SelfWriting } from '@/components/notebook/SelfWriting';
import { KanaSquare, KanaTable } from '@/components/notebook/KanaTable';
import { Stamp } from '@/components/notebook/Stamp';
import { Figures } from '@/components/ui/Figures';
import { MaterialIcon, type MaterialIconName } from '@/components/ui/MaterialIcon';
import { allKana } from '../data/kana';
import { outlineHref, outlineSteps } from '../data/path/outline';
import { useKanaMarks, type KanaMarks } from '../hooks/useKanaMarks';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useSpeak } from '../hooks/useSpeak';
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
/** Beside a lesson, the steps that come after it. */
const STEPS_AHEAD = 3;

const kanaById = new Map(allKana.map(kana => [kana.id, kana]));

/** The rows of the step the learner is on: those with a kana still to master, from the first of them. */
function currentRows(kana: KanaItem[], marks: KanaMarks): KanaItem[] {
  const pending = new Set(kana.filter(item => marks[item.id].state !== 'mastered').map(item => item.row));
  return kana.filter(item => pending.has(item.row)).slice(0, STEP_KANA);
}

/**
 * The learner's home (/home, and / for whoever already studied in this browser): the numbers and the week, the page
 * of the notebook they left open, and under it what to review, a quick drill and the word of the day.
 */
export function HomePage() {
  const [, navigate] = useLocation();
  const [, setKanaMode] = useLocalStorage<KanaTrainingMode>('kana_train_mode', 'typing');
  const t = useStrings();
  const home = t.app.home;
  const { locale } = useLocale();
  const speak = useSpeak();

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
  const nextIndex = nextStepIndex(steps.map(s => s.step), statuses);
  const next = steps[nextIndex];
  const levelDone = next ? next.level.steps.filter(step => statuses[step.id]?.done).length : 0;

  const startQuick = (mode: KanaTrainingMode) => {
    setKanaMode(mode);
    navigate('/kana/treinar');
  };

  const dateFormat = new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long' });

  // Three columns under the open page, two when there is nothing to review.
  const column = review.length > 0 ? 'lg:col-span-4' : 'lg:col-span-6';

  return (
    <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 pt-5 lg:pt-9 pb-12 grid grid-cols-[minmax(0,1fr)] gap-11 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-10">
      <header className="grid gap-1.5 content-start lg:col-start-1 lg:col-span-8 lg:row-start-1">
        <h1 className="pg-h1">{home.greeting}</h1>
        <p className="pg-lead">{home.lead}</p>
      </header>

      <section aria-labelledby="home-resume" className="lg:col-span-12 lg:row-start-3 grid gap-5 lg:gap-6">
        <h2 id="home-resume" className="pg-section-title">{home.resumeEyebrow}</h2>
        {next ? (
          <NextStep level={next.level} step={next.step} marks={marks} levelDone={levelDone} ahead={steps.slice(nextIndex + 1, nextIndex + 1 + STEPS_AHEAD)} />
        ) : (
          <p className="text-(--color-text-secondary)" data-testid="home-path-done">{t.path.page.allDone}</p>
        )}
      </section>

      <section aria-labelledby="home-week" className="grid gap-3 content-end lg:col-start-9 lg:col-span-4 lg:row-start-1 lg:row-span-2">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <h2 id="home-week" className="pg-section-title lg:text-xl!">{home.weekTitle}</h2>
          <strong className="font-hand text-[23px] leading-tight text-pg-red-ink" data-testid="home-streak">{home.streak(streak)}</strong>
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
        <p className="text-(--color-text-secondary) leading-snug">{todayCount > 0 ? home.streakToday : home.streakPending}</p>
      </section>

      <section aria-labelledby="home-progress" className="lg:col-start-1 lg:col-span-8 lg:row-start-2 lg:self-end max-lg:order-1">
        <h2 id="home-progress" className="pg-section-title max-lg:mb-3 lg:sr-only">{home.progressTitle}</h2>
        <Figures
          items={[
            { value: stats.mastered, total: stats.total, label: home.masteredKana },
            { value: `${accuracy}%`, label: home.accuracy },
            { value: todayCount, label: home.today },
          ]}
        />
      </section>

      {review.length > 0 && (
        <section aria-labelledby="home-review" className={`nb-column grid gap-4 content-start ${column}`} data-testid="home-review">
          <div>
            <h2 id="home-review" className="pg-section-title">{home.reviewTitle}</h2>
            <p className="text-(--color-text-secondary)">{home.reviewText}</p>
          </div>
          <ul className="nb-table" style={{ '--cols': REVIEW_KANA } as React.CSSProperties}>
            {review.map(kana => (
              <li key={kana.id}>
                <span className="nb-cell" data-state="weak"><KanaSquare kana={kana} mark={marks[kana.id]} /></span>
              </li>
            ))}
          </ul>
          <Link href="/kana/revisar" className="pg-btn lg:justify-self-start lg:min-w-40" data-testid="home-review-start">{home.review}</Link>
        </section>
      )}

      <section aria-labelledby="home-quick" className={`nb-column grid gap-4 content-start ${column}`}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6">
          <h2 id="home-quick" className="pg-section-title">{home.quickAccess}</h2>
          <Link href="/kana" className="pg-link py-0! min-h-0!">{home.practiceKana}</Link>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {QUICK_MODES.map(q => (
            <button key={q.mode} type="button" onClick={() => startQuick(q.mode)} className="pg-btn justify-start px-4 lg:min-h-[58px]" data-testid={`quick-${q.mode}`}>
              <MaterialIcon name={q.icon} size={24} className="text-pg-red-ink" />
              {home.quickModes[q.mode]}
            </button>
          ))}
        </div>
      </section>

      <section aria-labelledby="home-word" className={`nb-column grid gap-4 content-start max-lg:order-2 ${column}`}>
        <h2 id="home-word" className="pg-section-title">{home.wordOfDay}</h2>
        <div>
          <div className="nb-word">
            <span lang="ja" className="min-h-[118px]" style={{ fontSize: `${Math.min(70, 210 / [...wordOfDay.japanese].length)}px` }}>{wordOfDay.japanese}</span>
            <span lang="ja" className="text-xl">{wordOfDay.kana}</span>
          </div>
          <div className="mt-2 flex items-center justify-between gap-3">
            <p className="text-lg leading-snug"><strong>{meaningIn(wordOfDay, locale)}</strong> <span className="text-(--color-text-secondary)">{wordOfDay.romaji}</span></p>
            <button type="button" className="pg-key" onClick={() => speak(wordOfDay.kana, 0.85)} aria-label={t.path.step.listen(wordOfDay.kana)} data-testid="home-word-listen">
              <MaterialIcon name="volume_up" size={24} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

interface NextStepProps {
  level: PathOutlineLevel;
  step: PathOutlineStep;
  marks: KanaMarks;
  levelDone: number;
  /** The steps after this one. */
  ahead: { level: PathOutlineLevel; step: PathOutlineStep }[];
}

/** The page of the notebook left open: the kana to go on with, the way back in, and the squares of the step. */
function NextStep({ level, step, marks, levelDone, ahead }: NextStepProps) {
  const t = useStrings();
  const home = t.app.home;
  const { locale } = useLocale();
  const kana = step.kanaIds?.map(id => kanaById.get(id)!);
  const rows = kana && currentRows(kana, marks);
  const current = rows?.find(item => marks[item.id].state !== 'mastered');
  return (
    <div className="nb-open" data-kana={rows ? true : undefined}>
      {current ? (
        <SelfWriting text={current.character} className="nb-open-square max-sm:hidden" />
      ) : (
        <span className="nb-cell nb-cell-framed nb-open-square" data-state="learning" aria-hidden="true">
          <span className="nb-square"><StepGlyph step={step} /></span>
        </span>
      )}

      <div className="nb-open-title grid gap-1 content-center min-w-0">
        <p className="font-hand text-[22px] leading-tight text-pg-red-ink">{level.badge}.{level.steps.indexOf(step) + 1}</p>
        <h3 className="text-[23px] lg:text-[30px] leading-tight">{step.title[locale]}</h3>
        <p className="text-(--color-text-secondary) leading-snug">{step.summary[locale]}</p>
      </div>

      <div className="nb-open-way grid gap-4 content-start">
        <Link href={outlineHref(level.id, step.id)} className="pg-btn pg-btn-primary pg-btn-xl sm:justify-self-start sm:min-w-56" data-testid="home-continue">
          {home.resume}
          <MaterialIcon name="arrow_forward" size={22} />
        </Link>
        <div className="grid gap-1.5">
          <div className="pg-progress" role="presentation"><span style={{ width: `${Math.round((levelDone / level.steps.length) * 100)}%` }} /></div>
          <p className="text-[15px] text-(--color-text-secondary)">{home.levelOf(level.title[locale], t.path.page.levelProgress(levelDone, level.steps.length))}</p>
          <Link href="/trilha" className="pg-link justify-self-start">{t.path.step.backToPath}</Link>
        </div>
      </div>

      <div className="nb-open-side">
        {rows ? (
          <KanaTable items={rows} marks={marks} currentId={current?.id} label={home.stepKana} testIdPrefix="home-kana" />
        ) : ahead.length > 0 && (
          <div className="grid gap-2">
            <h4 className="text-(--color-text-secondary) font-medium!">{home.upNext}</h4>
            <ol className="pg-ruled">
              {ahead.map(({ level: ofLevel, step: later }) => (
                <li key={later.id}>
                  <Link href={outlineHref(ofLevel.id, later.id)} className="flex items-center gap-4 min-h-[58px] py-2 hover:bg-pg-ice">
                    <span className="font-hand text-[19px] text-pg-red-ink w-9 shrink-0">{ofLevel.badge}.{ofLevel.steps.indexOf(later) + 1}</span>
                    <span className="leading-snug">{later.title[locale]}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}
