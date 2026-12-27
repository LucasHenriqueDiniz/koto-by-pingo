import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { LetterCard } from '@/components/home/LetterCard';
import { MoreToStudy } from '@/components/home/MoreToStudy';
import { ResumeStage } from '@/components/home/ResumeStage';
import { Sheet, Surface, Tag, type Tint } from '@/components/kit';
import { KanaSquare } from '@/components/notebook/KanaTable';
import { Stamp } from '@/components/notebook/Stamp';
import { MaterialIcon, type MaterialIconName } from '@/components/ui/MaterialIcon';
import { allKana } from '../data/kana';
import { outlineSteps } from '../data/path/outline';
import { useKanaMarks } from '../hooks/useKanaMarks';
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
import { getLetter, letterSkipped, skipLetter } from '../services/review/lessons.local';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { usePlatform } from '../contexts/PlatformContext';
import { meaningIn } from '../strings/locale';
import type { Strings } from '../strings';
import type { KanaTrainingMode } from '../types/kana';
import { getWordOfDay } from '../utils/dailyWord';
import { updatePageSEO } from '../utils/seo';

/** A kana training mode that has a quick-start button, and so a label in the catalogue. */
type QuickModeId = Extract<KanaTrainingMode, keyof Strings['app']['home']['quickModes']>;

const QUICK_MODES: { mode: QuickModeId; icon: MaterialIconName; tint: Tint }[] = [
  { mode: 'flashcards', icon: 'style', tint: 'sun' },
  { mode: 'multiple_choice', icon: 'quiz', tint: 'leaf' },
  { mode: 'listening', icon: 'hearing', tint: 'sky' },
  { mode: 'tracing', icon: 'stylus', tint: 'blossom' },
];

/** The paper of each number. */
const NUMBER_TINTS: Tint[] = ['sky', 'leaf', 'sun'];

/** The kana to review that fit in a row. */
const REVIEW_KANA = 5;
/** Beside a lesson, the steps that come after it. */
const STEPS_AHEAD = 3;

const kanaById = new Map(allKana.map(kana => [kana.id, kana]));

/**
 * The learner's home (/home, and / for whoever already studied in this browser): the scene of the front page with
 * what they stopped at on the board, and under it the week, the numbers, what to review and a quick drill.
 */
export function HomePage() {
  const [, navigate] = useLocation();
  const [, setKanaMode] = useLocalStorage<KanaTrainingMode>('kana_train_mode', 'typing');
  const t = useStrings();
  const home = t.app.home;
  const { locale } = useLocale();
  const speak = useSpeak();
  const { isApp } = usePlatform();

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

  const [letter, setLetter] = useState(() => getLetter().length);
  // One thing to go back to at a time: the kana wait while the letter does, and with it when it is put off.
  const kanaToReview = letter === 0 && !letterSkipped() ? review : [];

  const steps = useMemo(() => outlineSteps(), []);
  const statuses = useMemo(() => getPathStepStatuses(steps.map(s => s.step)), [steps]);
  const nextIndex = nextStepIndex(steps.map(s => s.step), statuses);
  const next = steps[nextIndex];
  const untouched = steps.every(({ step }) => !statuses[step.id]?.done);
  const levelDone = next ? next.level.steps.filter(step => statuses[step.id]?.done).length : 0;

  const startQuick = (mode: KanaTrainingMode) => {
    setKanaMode(mode);
    navigate('/kana/treinar');
  };

  const dateFormat = new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <>
      {next ? (
        <ResumeStage entry={next} levelDone={levelDone} untouched={untouched} ahead={steps.slice(nextIndex + 1, nextIndex + 1 + STEPS_AHEAD)} />
      ) : (
        <header className="bk-in">
          <h1 className="pn text-4xl lg:text-5xl">{home.greeting}</h1>
          <p className="text-lg" data-testid="home-path-done">{t.path.page.allDone}</p>
        </header>
      )}

      <Surface on="wood" flush={!!next} last className="hm">
        {letter > 0 && (
          <LetterCard
            questions={letter}
            onSkip={() => {
              skipLetter();
              setLetter(0);
            }}
          />
        )}

        <Sheet as="section" aria-labelledby="home-week" className="hm-week">
          <div className="hm-head">
            <h2 id="home-week" className="pn">{home.weekTitle}</h2>
            <strong data-testid="home-streak"><Tag><MaterialIcon name="local_fire_department" size={24} />{home.streak(streak)}</Tag></strong>
          </div>
          <ol>
            {weekly.map((day, i) => {
              const label = dateFormat.format(new Date(`${day.date}T12:00:00`));
              const said = day.count > 0 ? home.dayStudied(label) : home.dayMissed(label);
              return (
                <li key={day.date} title={said} data-today={day.isToday || undefined}>
                  <span>
                    {day.count > 0 && <Stamp className="nb-stamp-day" tilt={((i * 11) % 24) - 12} />}
                    <span className="sr-only">{said}</span>
                  </span>
                  <b aria-hidden="true">{home.weekdays[day.weekday]}</b>
                </li>
              );
            })}
          </ol>
          <p>{todayCount > 0 ? home.streakToday : home.streakPending}</p>
        </Sheet>

        <section aria-labelledby="home-progress" className="hm-numbers">
          <h2 id="home-progress" className="sr-only">{home.progressTitle}</h2>
          <dl>
            {[
              { value: stats.mastered, total: stats.total, label: home.masteredKana },
              { value: `${accuracy}%`, label: home.accuracy },
              { value: todayCount, label: home.today },
            ].map((item, i) => (
              <Sheet key={item.label} tint={NUMBER_TINTS[i]}>
                <dt>{item.label}</dt>
                <dd><strong className="pn">{item.value}</strong>{item.total !== undefined && `/${item.total}`}</dd>
              </Sheet>
            ))}
          </dl>
        </section>

        {kanaToReview.length > 0 && (
          <Sheet as="section" tint="blossom" tape="red" aria-labelledby="home-review" className="hm-review" data-testid="home-review">
            <div>
              <h2 id="home-review" className="pn">{home.reviewTitle}</h2>
              <p>{home.reviewText}</p>
            </div>
            <ul className="nb-table sc-paper" style={{ '--cols': REVIEW_KANA } as React.CSSProperties}>
              {kanaToReview.map(kana => (
                <li key={kana.id}>
                  <span className="nb-cell" data-state="weak"><KanaSquare kana={kana} mark={marks[kana.id]} /></span>
                </li>
              ))}
            </ul>
            <Link href="/kana/revisar" className="pg-btn" data-testid="home-review-start">{home.review}</Link>
          </Sheet>
        )}

        <section aria-labelledby="home-quick" className="hm-quick">
          <div className="hm-head">
            <h2 id="home-quick" className="pn">{home.quickAccess}</h2>
            <Link href="/kana" className="pg-link">{home.practiceKana}</Link>
          </div>
          <ul>
            {QUICK_MODES.map(q => (
              <li key={q.mode}>
                <Sheet as="button" type="button" tint={q.tint} onClick={() => startQuick(q.mode)} className="k-press" data-testid={`quick-${q.mode}`}>
                  <MaterialIcon name={q.icon} size={34} />
                  {home.quickModes[q.mode]}
                </Sheet>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="home-word" className="k-card sc-paper hm-word">
          <h2 id="home-word" className="pn">{home.wordOfDay}</h2>
          <p lang="ja" className="hm-word-ja">
            <b style={{ fontSize: `${Math.min(76, 250 / [...wordOfDay.japanese].length)}px` }}>{wordOfDay.japanese}</b>
            <span>{wordOfDay.kana}</span>
          </p>
          <p><strong>{meaningIn(wordOfDay, locale)}</strong> {wordOfDay.romaji}</p>
          <button type="button" className="bk-word-play" onClick={() => speak({ say: wordOfDay.kana, written: wordOfDay.japanese }, 0.85)} aria-label={t.path.step.listen(wordOfDay.kana)} data-testid="home-word-listen">
            <MaterialIcon name="volume_up" size={24} />
          </button>
        </section>

        {isApp && <MoreToStudy />}
      </Surface>
    </>
  );
}
