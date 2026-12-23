import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Link } from 'wouter';
import { useStudyProgress } from '../hooks/useStudyProgress';
import { PageHeader } from '../components/ui/PageHeader';
import { MaterialIcon, type MaterialIconName } from '../components/ui/MaterialIcon';
import { WeeklyActivityChart } from '../components/progress/WeeklyActivityChart';
import { AdSlot } from '../components/ads/AdSlot';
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
import { Sticker } from '../components/practice/Sticker';
import { LANDING_ASSETS } from '../constants/landingAssets';
import { accuracyTone, type Tone } from '../constants/tones';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { meaningIn } from '../strings/locale';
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
import type { KanjiJlptLevel } from '../types/kanji';

type Mastery = 'mastered' | 'learning' | 'new';

function classify(attempts: number, correct: number): Mastery {
  if (attempts === 0) return 'new';
  if (attempts >= 5 && correct / attempts >= 0.85) return 'mastered';
  return 'learning';
}

const HEATMAP_COLORS = ['bg-pg-line', 'bg-pg-sky-wash', 'bg-pg-sky-line', 'bg-pg-sky', 'bg-pg-sky-edge'];

export function DashboardPage() {
  const { summary, refresh, reset } = useStudyProgress();
  const [kanaSet, setKanaSet] = useState<KanaScript>('hiragana');
  const [kanjiLevelView, setKanjiLevelView] = useState<KanjiJlptLevel>('N4');
  const { level: kanjiUserLevel } = useKanjiFilters();
  const strings = useStrings();
  const t = strings.app.progress;
  const { locale } = useLocale();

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
  const weakKanaIds = getWeakKana(basicKana.map(k => k.id), 4);
  const nextReviews = weakKanaIds.map(id => basicKana.find(k => k.id === id)).filter((k): k is NonNullable<typeof k> => !!k);

  // Kanji mastery — only worth showing once the user has moved past N5 in the kanji settings.
  const showKanjiMastery = kanjiUserLevel !== 'N5';
  const kanjiStatsMap = getKanjiStatsMap();
  const kanjiViewItems = useMemo(() => getKanjiByLevel(kanjiLevelView), [kanjiLevelView]);
  const kanjiMasteredCount = kanjiViewItems.filter(k => classify(kanjiStatsMap[k.id]?.attempts ?? 0, kanjiStatsMap[k.id]?.correct ?? 0) === 'mastered').length;
  const kanjiLearningCount = kanjiViewItems.filter(k => classify(kanjiStatsMap[k.id]?.attempts ?? 0, kanjiStatsMap[k.id]?.correct ?? 0) === 'learning').length;
  const kanjiMasteryPct = kanjiViewItems.length > 0 ? Math.round((kanjiMasteredCount / kanjiViewItems.length) * 100) : 0;

  const header = (
    <PageHeader
      title={t.title}
      description={t.description}
      crumbs={[{ label: strings.common.nav.home, href: '/' }, { label: t.title }]}
      art={LANDING_ASSETS.celebrate}
    />
  );

  if (isEmpty) {
    return (
      <div>
        {header}
        <div className="max-w-6xl mx-auto px-5 lg:px-10 pg-page">
          <section className="pg-panel justify-items-center text-center py-10 max-w-2xl w-full mx-auto" data-testid="progress-empty">
            <Sticker pose="happy" className="w-28 h-auto" />
            <h2 className="pg-section-title">{t.empty.title}</h2>
            <p className="text-[16px] font-semibold text-(--color-text-secondary) max-w-[44ch]">{t.empty.hint}</p>
            <Link href="/kana/treinar" className="pg-btn pg-btn-primary">
              <MaterialIcon name="bolt" filled size={20} />
              {t.empty.start}
            </Link>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div>
      {header}

      <div className="max-w-6xl mx-auto px-5 lg:px-10 pg-hub">
        <div className="pg-hub-main">
          <SyncProgressBanner hasLocalProgress={hasProgressToSync()} />

          {/* The four numbers. */}
          <section className="grid grid-cols-2 xl:grid-cols-4 gap-3" aria-label={t.title}>
            <ProgressStat
              tone="sky"
              icon="check_circle"
              value={masteredCount}
              of={`/${basicKana.length} kana`}
              label={t.stats.masteredKana}
              note={t.stats.kanaComplete(masteryPct)}
            />
            <ProgressStat
              tone="grape"
              icon="draw"
              value={kanjiStats.mastered}
              of={`/${kanjiStats.total} kanji`}
              label={t.stats.masteredKanji}
              note={t.stats.kanjiSeen(kanjiStats.seen)}
            />
            <ProgressStat
              tone="beak"
              icon="menu_book"
              value={vocabStats.mastered}
              of={t.stats.outOfWords(vocabStats.total)}
              label={t.stats.masteredVocabulary}
              note={t.stats.wordsSeen(vocabStats.seen)}
            />
            <ProgressStat
              tone="green"
              icon="schedule"
              value={weeklyTotal}
              of={t.stats.attemptsUnit(weeklyTotal)}
              label={t.stats.thisWeek}
              note={t.stats.weekScope}
            />
          </section>

          {/* Kana mastery grid */}
          <section className="pg-panel" aria-labelledby="progress-kana">
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div>
                <h2 id="progress-kana" className="pg-panel-title">
                  <MaterialIcon name="translate" size={26} className="text-pg-sky" />
                  {t.kanaMastery.title}
                </h2>
                <p className="text-[14px] font-semibold text-(--color-text-secondary) mt-1">
                  {t.kanaMastery.summary(masteredCount, basicKana.length, masteryPct)}
                </p>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => setKanaSet('hiragana')} aria-pressed={kanaSet === 'hiragana'} className="pg-chip">
                  あ Hiragana
                </button>
                <button type="button" onClick={() => setKanaSet('katakana')} aria-pressed={kanaSet === 'katakana'} className="pg-chip">
                  ア Katakana
                </button>
              </div>
            </div>

            <div className="pg-progress" data-tone="green" aria-hidden="true">
              <span style={{ width: `${masteryPct}%` }} />
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-9 gap-1.5">
              {basicKana.map(k => {
                const s = statsMap[k.id];
                const state = classify(s?.attempts ?? 0, s?.correct ?? 0);
                return (
                  <MasteryCell key={k.id} state={state} label={k.romaji} title={k.romaji}>
                    {k.character}
                  </MasteryCell>
                );
              })}
            </div>

            <MasteryLegend mastered={t.legend.mastered(masteredCount)} learning={t.legend.learning(learningCount)} fresh={t.legend.new} />
          </section>

          {/* Kanji mastery — only shown once the user has moved past N5 */}
          {showKanjiMastery && (
            <section className="pg-panel" aria-labelledby="progress-kanji">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div>
                  <h2 id="progress-kanji" className="pg-panel-title">
                    <MaterialIcon name="draw" size={26} className="text-pg-grape" />
                    {t.kanjiMastery.title}
                  </h2>
                  <p className="text-[14px] font-semibold text-(--color-text-secondary) mt-1">
                    {t.kanjiMastery.summary(kanjiMasteredCount, kanjiViewItems.length, kanjiMasteryPct)}
                  </p>
                </div>
                <div className="flex gap-2">
                  {KANJI_LEVELS_AVAILABLE.map(lvl => (
                    <button key={lvl} type="button" onClick={() => setKanjiLevelView(lvl)} aria-pressed={kanjiLevelView === lvl} className="pg-chip">
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pg-progress" data-tone="green" aria-hidden="true">
                <span style={{ width: `${kanjiMasteryPct}%` }} />
              </div>

              <div className="grid grid-cols-5 sm:grid-cols-9 gap-1.5">
                {kanjiViewItems.map(k => {
                  const s = kanjiStatsMap[k.id];
                  const state = classify(s?.attempts ?? 0, s?.correct ?? 0);
                  return (
                    <MasteryCell key={k.id} state={state} label={k.onyomi[0] ?? k.kunyomi[0] ?? ''} title={meaningIn(k, locale)}>
                      {k.character}
                    </MasteryCell>
                  );
                })}
              </div>

              <MasteryLegend mastered={t.legend.mastered(kanjiMasteredCount)} learning={t.legend.learning(kanjiLearningCount)} fresh={t.legend.new} />
            </section>
          )}

          {/* Activity calendar */}
          <section className="pg-panel" aria-labelledby="progress-calendar">
            <div className="flex items-start justify-between flex-wrap gap-3">
              <div>
                <h2 id="progress-calendar" className="pg-panel-title">
                  <MaterialIcon name="calendar_month" size={26} className="text-pg-green" />
                  {t.calendar.title}
                </h2>
                <p className="text-[14px] font-semibold text-(--color-text-secondary) mt-1">{t.calendar.lastWeeks(heatmap.length)}</p>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-[12px] font-bold text-(--color-text-secondary) mr-0.5">{t.calendar.less}</span>
                {HEATMAP_COLORS.map(c => <span key={c} className={`size-3.5 rounded-[4px] ${c}`} />)}
                <span className="text-[12px] font-bold text-(--color-text-secondary) ml-0.5">{t.calendar.more}</span>
              </div>
            </div>
            <div className="flex gap-1 overflow-x-auto pb-1">
              <div className="flex flex-col gap-1 mr-0.5 flex-shrink-0">
                {t.calendar.weekdays.map((d, i) => (
                  <div key={i} className="w-5 h-[18px] flex items-center justify-center text-[9px] font-bold text-(--color-text-secondary)">{d}</div>
                ))}
              </div>
              {heatmap.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-1 flex-shrink-0">
                  {week.map(day => {
                    const level = day.count === 0 ? 0 : day.count === 1 ? 1 : day.count <= 3 ? 2 : day.count <= 6 ? 3 : 4;
                    return (
                      <div
                        key={day.date}
                        className={`size-[18px] rounded-[5px] ${HEATMAP_COLORS[level]} ${day.isToday ? 'ring-2 ring-pg-red ring-offset-1' : ''}`}
                        title={t.calendar.dayTitle(day.date, day.count)}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </section>

          <AdSlot slot="banner" />

          {/* Reset */}
          <section className="pg-card p-5 sm:p-6">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <p className="text-[16px] font-black text-foreground">{t.reset.title}</p>
                <p className="text-[14px] font-semibold text-(--color-text-secondary) mt-0.5">{t.reset.description}</p>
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
            </div>
          </section>
        </div>

        <aside className="pg-hub-rail">
          <section className="pg-panel" aria-labelledby="progress-week">
            <div>
              <h2 id="progress-week" className="pg-panel-title text-[17px]">
                <MaterialIcon name="local_fire_department" filled size={24} className="text-pg-beak" />
                {t.weekly.title}
              </h2>
              <p className="text-[13px] font-semibold text-(--color-text-secondary) mt-1">{t.weekly.summary(weeklyTotal)}</p>
            </div>
            <WeeklyActivityChart data={weekly} />
          </section>

          <section className="pg-panel" aria-labelledby="progress-reviews">
            <div className="flex items-center justify-between gap-3">
              <h2 id="progress-reviews" className="pg-panel-title text-[17px]">
                <MaterialIcon name="replay" size={24} className="text-pg-red" />
                {t.reviews.title}
              </h2>
              <Link href="/kana/revisar" className="text-[13px] font-black uppercase tracking-wide text-pg-sky-ink hover:underline">
                {t.reviews.seeAll}
              </Link>
            </div>
            {nextReviews.length === 0 ? (
              <p className="text-[14px] font-semibold text-(--color-text-secondary)">{summary.kanaStats.seen > 0 ? t.reviews.none : t.reviews.noKanaYet}</p>
            ) : (
              <ul className="grid gap-2">
                {nextReviews.map(k => {
                  const s = statsMap[k.id];
                  const acc = s && s.attempts > 0 ? Math.round((s.correct / s.attempts) * 100) : 0;
                  return (
                    <li key={k.id} className="flex items-center gap-3 px-3 py-2 rounded-[14px] border-2 border-pg-line">
                      <span className="font-japanese text-[22px] font-bold text-foreground w-7 text-center flex-shrink-0">{k.character}</span>
                      <span className="flex-1 min-w-0 text-[14px] font-black uppercase text-foreground">{k.romaji}</span>
                      <span className="pg-chip text-[12px] px-2 py-0.5" data-tone={accuracyTone(acc)}>{acc}%</span>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}

/** A number of the progress page: an icon in its tone, the value, what it counts and a note. */
function ProgressStat({ tone, icon, value, of, label, note }: { tone: Tone; icon: MaterialIconName; value: number; of: string; label: string; note: string }) {
  return (
    <div className="pg-card p-4 grid gap-1 content-start" data-tone={tone}>
      <span className="pg-icon-box size-10 rounded-xl">
        <MaterialIcon name={icon} filled size={22} />
      </span>
      <p className="mt-1 flex items-baseline gap-1">
        <span className="text-[26px] font-black leading-none tabular-nums text-foreground">{value}</span>
        <span className="text-[13px] font-bold text-(--color-text-secondary)">{of}</span>
      </p>
      <p className="text-[13px] font-extrabold text-foreground">{label}</p>
      <p className="text-[12px] font-bold text-(--tone-ink)">{note}</p>
    </div>
  );
}

const CELL_TONE: Record<Mastery, Tone | undefined> = { mastered: 'green', learning: 'sky', new: undefined };

/** A kana or kanji in the mastery grid: green when mastered, sky while learning, faded when new. */
function MasteryCell({ state, label, title, children }: { state: Mastery; label: string; title: string; children: ReactNode }) {
  const tone = CELL_TONE[state];
  return (
    <div
      data-tone={tone}
      title={title}
      className={`rounded-[12px] border-2 py-2 flex flex-col items-center gap-0.5 ${
        tone ? 'border-(--tone-line) bg-(--tone-wash) text-(--tone-ink)' : 'border-pg-line bg-(--pg-surface) text-foreground/35'
      }`}
    >
      <span className="font-japanese text-lg font-bold leading-none">{children}</span>
      <span className="text-[9px] font-black opacity-70 tracking-wide uppercase">{label}</span>
    </div>
  );
}

function MasteryLegend({ mastered, learning, fresh }: { mastered: string; learning: string; fresh: string }) {
  return (
    <div className="flex items-center gap-5 pt-3 border-t-2 border-pg-line flex-wrap text-[13px] font-bold text-(--color-text-secondary)">
      <span className="flex items-center gap-1.5">
        <span className="size-3.5 rounded-[4px] border-2 border-pg-green-line bg-pg-green-wash" />
        {mastered}
      </span>
      <span className="flex items-center gap-1.5">
        <span className="size-3.5 rounded-[4px] border-2 border-pg-sky-line bg-pg-sky-wash" />
        {learning}
      </span>
      <span className="flex items-center gap-1.5">
        <span className="size-3.5 rounded-[4px] border-2 border-pg-line bg-(--pg-surface)" />
        {fresh}
      </span>
    </div>
  );
}
