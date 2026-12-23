import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { Link } from 'wouter';
import { useStudyProgress } from '../hooks/useStudyProgress';
import { PageHeader } from '../components/ui/PageHeader';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { WeeklyActivityChart } from '../components/progress/WeeklyActivityChart';
import { EndOfPageAd } from '../components/ads/AdSlot';
import { SyncProgressBanner } from '../components/ui/SyncProgressBanner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../components/ui/alert-dialog';
import { useKanjiFilters } from '../hooks/useKanjiFilters';
import { useKanaMarks } from '../hooks/useKanaMarks';
import { useKanjiMarks } from '../hooks/useKanjiMarks';
import { KanjiDialog } from '../components/kanji/KanjiDialog';
import { KanaSquare, KanaTable } from '../components/notebook/KanaTable';
import { KanjiTable } from '../components/notebook/KanjiTable';
import { SelfWriting } from '../components/notebook/SelfWriting';
import { Stamp } from '../components/notebook/Stamp';
import { useStrings } from '../contexts/LocaleContext';
import { updatePageSEO } from '../utils/seo';
import { getKanaByScript, getKanaByGroup } from '../data/kana';
import { getKanjiByLevel, KANJI_LEVELS_AVAILABLE } from '../data/kanji';
import {
  getKanaStatsMap,
  getKanjiStats,
  getKanjiStatsMap,
  getVocabStats,
  getWeeklyActivity,
  getActivityHeatmap,
  getWeakKana,
} from '../services/progress/progress.local';
import { hasProgressToSync } from '../services/progress/progress.remote';
import type { KanaScript } from '../types/kana';
import type { KanjiItem, KanjiJlptLevel } from '../types/kanji';

type Mastery = 'mastered' | 'learning' | 'new';

function classify(attempts: number, correct: number): Mastery {
  if (attempts === 0) return 'new';
  if (attempts >= 5 && correct / attempts >= 0.85) return 'mastered';
  return 'learning';
}

/** The kana to review that fit beside the calendar. */
const REVIEWS_SHOWN = 4;

export function DashboardPage() {
  const { summary, refresh, reset } = useStudyProgress();
  const [kanaSet, setKanaSet] = useState<KanaScript>('hiragana');
  const [pickedKanji, setPickedKanji] = useState<KanjiItem | null>(null);
  const [kanjiLevelView, setKanjiLevelView] = useState<KanjiJlptLevel>('N4');
  const { level: kanjiUserLevel } = useKanjiFilters();
  const strings = useStrings();
  const t = strings.app.progress;

  useEffect(() => {
    updatePageSEO(t.seoTitle, t.seoDescription);
  }, [t]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const isEmpty = !summary.hasStudied;

  const basicKana = useMemo(() => getKanaByGroup(getKanaByScript(kanaSet), 'basic'), [kanaSet]);
  const statsMap = getKanaStatsMap();
  const masteredCount = basicKana.filter(k => classify(statsMap[k.id]?.attempts ?? 0, statsMap[k.id]?.correct ?? 0) === 'mastered').length;
  const learningCount = basicKana.filter(k => classify(statsMap[k.id]?.attempts ?? 0, statsMap[k.id]?.correct ?? 0) === 'learning').length;
  const masteryPct = basicKana.length > 0 ? Math.round((masteredCount / basicKana.length) * 100) : 0;

  const weekly = getWeeklyActivity();
  const weeklyTotal = weekly.reduce((sum, d) => sum + d.count, 0);
  const heatmap = getActivityHeatmap(10);
  const vocabStats = getVocabStats();
  const kanjiStats = getKanjiStats();
  const weakKanaIds = getWeakKana(basicKana.map(k => k.id), REVIEWS_SHOWN);
  const nextReviews = weakKanaIds.map(id => basicKana.find(k => k.id === id)).filter((k): k is NonNullable<typeof k> => !!k);

  // Kanji mastery — only worth showing once the user has moved past N5 in the kanji settings.
  const showKanjiMastery = kanjiUserLevel !== 'N5';
  const kanjiStatsMap = getKanjiStatsMap();
  const kanjiViewItems = useMemo(() => getKanjiByLevel(kanjiLevelView), [kanjiLevelView]);
  const kanjiMasteredCount = kanjiViewItems.filter(k => classify(kanjiStatsMap[k.id]?.attempts ?? 0, kanjiStatsMap[k.id]?.correct ?? 0) === 'mastered').length;
  const kanjiLearningCount = kanjiViewItems.filter(k => classify(kanjiStatsMap[k.id]?.attempts ?? 0, kanjiStatsMap[k.id]?.correct ?? 0) === 'learning').length;
  const kanjiMasteryPct = kanjiViewItems.length > 0 ? Math.round((kanjiMasteredCount / kanjiViewItems.length) * 100) : 0;

  const marks = useKanaMarks(basicKana);
  const kanjiMarks = useKanjiMarks(kanjiViewItems);

  const header = (
    <PageHeader
      title={t.title}
      description={t.description}
      crumbs={[{ label: strings.common.nav.home, href: '/' }, { label: t.title }]}
      art="celebrate"
    />
  );

  if (isEmpty) {
    return (
      <div>
        {header}
        <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 pg-page">
          <section className="grid gap-7 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-12 items-center py-4" data-testid="progress-empty">
            <SelfWriting text="あ" className="w-44 lg:w-60 max-sm:mx-auto" />
            <div className="grid gap-3 justify-items-start">
              <h2 className="pg-h2">{t.empty.title}</h2>
              <p className="pg-lead max-w-[52ch]">{t.empty.hint}</p>
              <Link href="/kana/treinar" className="pg-btn pg-btn-primary pg-btn-xl mt-2">
                {t.empty.start}
                <MaterialIcon name="arrow_forward" size={22} />
              </Link>
            </div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div>
      {header}

      <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 pt-6 lg:pt-9 pb-12 grid grid-cols-[minmax(0,1fr)] gap-12 lg:gap-14">
        <SyncProgressBanner hasLocalProgress={hasProgressToSync()} />

        {/* The four numbers. */}
        <dl className="nb-numbers" aria-label={t.title}>
          <ProgressStat value={masteredCount} of={`/${basicKana.length} kana`} label={t.stats.masteredKana} note={t.stats.kanaComplete(masteryPct)} />
          <ProgressStat value={kanjiStats.mastered} of={`/${kanjiStats.total} kanji`} label={t.stats.masteredKanji} note={t.stats.kanjiSeen(kanjiStats.seen)} />
          <ProgressStat value={vocabStats.mastered} of={t.stats.outOfWords(vocabStats.total)} label={t.stats.masteredVocabulary} note={t.stats.wordsSeen(vocabStats.seen)} />
          <ProgressStat value={weeklyTotal} of={t.stats.attemptsUnit(weeklyTotal)} label={t.stats.thisWeek} note={t.stats.weekScope} />
        </dl>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,300px)] lg:gap-14">
          <section className="grid gap-4 content-start" aria-labelledby="progress-week">
            <div>
              <h2 id="progress-week" className="pg-section-title">{t.weekly.title}</h2>
              <p className="text-(--color-text-secondary)">{t.weekly.summary(weeklyTotal)}</p>
            </div>
            <WeeklyActivityChart data={weekly} />
          </section>

          <section className="grid gap-4 content-start" aria-labelledby="progress-calendar">
            <div>
              <h2 id="progress-calendar" className="pg-section-title">{t.calendar.title}</h2>
              <p className="text-(--color-text-secondary)">{t.calendar.lastWeeks(heatmap.length)}</p>
            </div>
            <div className="nb-calendar">
              <div aria-hidden="true">
                {t.calendar.weekdays.map((d, i) => <span key={i}>{d}</span>)}
              </div>
              {heatmap.map((week, wi) => (
                <div key={wi}>
                  {week.map(day => (
                    <span
                      key={day.date}
                      data-level={day.count === 0 ? 0 : day.count === 1 ? 1 : day.count <= 3 ? 2 : day.count <= 6 ? 3 : 4}
                      data-today={day.isToday || undefined}
                      title={t.calendar.dayTitle(day.date, day.count)}
                    />
                  ))}
                </div>
              ))}
            </div>
            <p className="nb-calendar-key">
              {t.calendar.less}
              {[0, 1, 2, 3, 4].map(level => <span key={level} data-level={level} aria-hidden="true" />)}
              {t.calendar.more}
            </p>
          </section>

          <section className="grid gap-4 content-start justify-items-start" aria-labelledby="progress-reviews">
            <h2 id="progress-reviews" className="pg-section-title">{t.reviews.title}</h2>
            {nextReviews.length === 0 ? (
              <p className="text-(--color-text-secondary)">{summary.kanaStats.seen > 0 ? t.reviews.none : t.reviews.noKanaYet}</p>
            ) : (
              <ul className="nb-table w-full" style={{ '--cols': REVIEWS_SHOWN } as CSSProperties}>
                {nextReviews.map(k => (
                  <li key={k.id}>
                    <span className="nb-cell" data-state="weak">
                      <KanaSquare kana={k} mark={marks[k.id]} margin={<b className="text-pg-red-ink">{accuracyOf(statsMap[k.id])}%</b>} />
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <Link href="/kana/revisar" className="pg-link">{t.reviews.seeAll}</Link>
          </section>
        </div>

        <section className="grid grid-cols-[minmax(0,1fr)] gap-4" aria-labelledby="progress-kana">
          <div className="flex items-end justify-between gap-x-8 gap-y-3 flex-wrap">
            <div>
              <h2 id="progress-kana" className="pg-section-title">{t.kanaMastery.title}</h2>
              <p className="text-(--color-text-secondary)">{t.kanaMastery.summary(masteredCount, basicKana.length, masteryPct)}</p>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => setKanaSet('hiragana')} aria-pressed={kanaSet === 'hiragana'} className="pg-chip">
                <span lang="ja" className="font-japanese">あ</span> Hiragana
              </button>
              <button type="button" onClick={() => setKanaSet('katakana')} aria-pressed={kanaSet === 'katakana'} className="pg-chip">
                <span lang="ja" className="font-japanese">ア</span> Katakana
              </button>
            </div>
          </div>
          <div className="pg-progress" aria-hidden="true"><span style={{ width: `${masteryPct}%` }} /></div>
          <KanaTable items={basicKana} marks={marks} layout="flow" label={t.kanaMastery.title} testIdPrefix="progress-kana" />
          <Legend mastered={t.legend.mastered(masteredCount)} learning={t.legend.learning(learningCount)} fresh={t.legend.new} />
        </section>

        {/* Kanji mastery: only shown once the user has moved past N5. */}
        {showKanjiMastery && (
          <section className="grid grid-cols-[minmax(0,1fr)] gap-4" aria-labelledby="progress-kanji">
            <div className="flex items-end justify-between gap-x-8 gap-y-3 flex-wrap">
              <div>
                <h2 id="progress-kanji" className="pg-section-title">{t.kanjiMastery.title}</h2>
                <p className="text-(--color-text-secondary)">{t.kanjiMastery.summary(kanjiMasteredCount, kanjiViewItems.length, kanjiMasteryPct)}</p>
              </div>
              <div className="flex gap-2">
                {KANJI_LEVELS_AVAILABLE.map(lvl => (
                  <button key={lvl} type="button" onClick={() => setKanjiLevelView(lvl)} aria-pressed={kanjiLevelView === lvl} className="pg-chip">
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
            <div className="pg-progress" aria-hidden="true"><span style={{ width: `${kanjiMasteryPct}%` }} /></div>
            <KanjiTable items={kanjiViewItems} marks={kanjiMarks} onPick={setPickedKanji} label={t.kanjiMastery.title} />
            <Legend mastered={t.legend.mastered(kanjiMasteredCount)} learning={t.legend.learning(kanjiLearningCount)} fresh={t.legend.new} dense />
          </section>
        )}

        <section className="flex items-center justify-between flex-wrap gap-x-10 gap-y-4 border-y border-pg-line-2 py-5">
          <div>
            <h2 className="text-[17px]! tracking-normal!">{t.reset.title}</h2>
            <p className="text-(--color-text-secondary)">{t.reset.description}</p>
          </div>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <button type="button" className="pg-btn pg-btn-small" data-testid="reset-progress-btn">
                <MaterialIcon name="restart_alt" size={18} />
                {t.reset.button}
              </button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>{t.reset.confirmTitle}</AlertDialogTitle>
                <AlertDialogDescription>
                  {t.reset.confirmDescription}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>{t.reset.cancel}</AlertDialogCancel>
                <AlertDialogAction
                  onClick={reset}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  data-testid="reset-progress-confirm"
                >
                  {t.reset.confirm}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </section>

        <EndOfPageAd />
      </div>

      <KanjiDialog kanji={pickedKanji} onClose={() => setPickedKanji(null)} />
    </div>
  );
}

const accuracyOf = (record?: { attempts: number; correct: number }) =>
  record && record.attempts > 0 ? Math.round((record.correct / record.attempts) * 100) : 0;

/** A number of the progress page: the value, what it counts and a note. */
function ProgressStat({ value, of, label, note }: { value: number; of: string; label: string; note: string }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>
        <strong>{value}</strong>
        <span className="text-(--color-text-secondary)">{of}</span>
      </dd>
      <dd className="text-[15px] text-(--color-text-secondary)">{note}</dd>
    </div>
  );
}

/** What the squares above mean, with how many are in each state. */
function Legend({ mastered, learning, fresh, dense = false }: { mastered: string; learning: string; fresh: string; dense?: boolean }) {
  return (
    <ul className="nb-legend">
      <li>
        {dense ? <span className="size-6 border border-pg-line-2 bg-pg-red-wash" /> : <Stamp className="w-7 h-auto" />}
        {mastered}
      </li>
      <li>
        <span className="size-6 border border-pg-line-2 grid place-items-center font-japanese text-foreground" aria-hidden="true">あ</span>
        {learning}
      </li>
      <li>
        <span className="size-6 border border-pg-line-2 grid place-items-center font-japanese text-(--pg-pencil)" aria-hidden="true">あ</span>
        {fresh}
      </li>
    </ul>
  );
}
