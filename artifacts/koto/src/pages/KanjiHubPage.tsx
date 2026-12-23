import { useMemo, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { KANJI_MODES, KANJI_MODE_ICONS, useKanjiModeCopy } from '../components/kanji/KanjiModeSelector';
import { KanjiDialog } from '../components/kanji/KanjiDialog';
import { KanjiSubNav } from '../components/kanji/KanjiSubNav';
import { WritingScene } from '../components/notebook/HeaderScenes';
import { KanjiLegend, KanjiTable } from '../components/notebook/KanjiTable';
import { ModeList } from '../components/practice/ModeList';
import { Figures } from '../components/ui/Figures';
import { PageHeader } from '../components/ui/PageHeader';
import { EndOfPageAd } from '../components/ads/AdSlot';
import { usePageSEO } from '../hooks/usePageSEO';
import { useKanjiMarks } from '../hooks/useKanjiMarks';
import { HubGuide } from '../components/content/HubGuide';
import { HUB_GUIDES } from '../data/hubGuides';
import { getKanjiByLevel, KANJI_LEVELS_AVAILABLE } from '../data/kanji';
import { getKanjiStats, getKanjiAccuracy } from '../services/progress/progress.local';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { KanjiItem, KanjiJlptLevel, KanjiTrainingMode } from '../types/kanji';
import { useStrings } from '../contexts/LocaleContext';

/** Kanji's home, laid out like Kana's: the table with how well each one is known, the ways to practise and what to review. */
export function KanjiHubPage() {
  const [, navigate] = useLocation();
  const [, setKanjiMode] = useLocalStorage<KanjiTrainingMode>('kanji_train_mode', 'flashcards');
  const [level, setLevel] = useState<KanjiJlptLevel>(KANJI_LEVELS_AVAILABLE[0]);
  const [picked, setPicked] = useState<KanjiItem | null>(null);
  const strings = useStrings();
  const hub = strings.kanji.hub;
  const modeCopy = useKanjiModeCopy();

  usePageSEO(hub.seoTitle, hub.description);

  const stats = getKanjiStats();
  const accuracy = getKanjiAccuracy();
  const items = useMemo(() => getKanjiByLevel(level), [level]);
  const marks = useKanjiMarks(items);

  const startMode = (mode: KanjiTrainingMode) => {
    setKanjiMode(mode);
    navigate('/kanji/treinar');
  };

  return (
    <div>
      <PageHeader
        title={hub.title}
        description={hub.description}
        crumbs={[{ label: strings.common.nav.home, href: '/' }, { label: hub.title }]}
        scene={<WritingScene word="kanji" />}
      >
        <Link href="/kanji/treinar" className="pg-btn pg-btn-primary" data-testid="kanji-hub-start">
          {hub.start}
          <MaterialIcon name="arrow_forward" size={20} />
        </Link>
        <Link href="/kanji/configurar" className="pg-btn" data-testid="kanji-configure-header">
          <MaterialIcon name="tune" size={20} />
          {hub.settings}
        </Link>
      </PageHeader>

      <KanjiSubNav />

      <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 pt-6 lg:pt-9 pb-12 grid grid-cols-[minmax(0,1fr)] gap-12 lg:gap-16">
        <section aria-labelledby="kanji-hub-progress" className="grid grid-cols-[minmax(0,1fr)] gap-4">
          <div className="flex items-center justify-between flex-wrap gap-x-8 gap-y-3">
            <h2 id="kanji-hub-progress" className="pg-section-title">{hub.progressTitle}</h2>
            <div className="flex gap-2">
              {KANJI_LEVELS_AVAILABLE.map(option => (
                <button key={option} type="button" onClick={() => setLevel(option)} aria-pressed={level === option} className="pg-chip" data-testid={`kanji-hub-level-${option}`}>
                  {option}
                </button>
              ))}
            </div>
          </div>
          <Figures
            items={[
              { value: stats.mastered, total: stats.total, label: hub.mastered },
              { value: `${accuracy}%`, label: hub.accuracy },
              { value: stats.seen, total: stats.total, label: hub.seen },
            ]}
          />
          <KanjiTable items={items} marks={marks} onPick={setPicked} label={`Kanji ${level}`} />
          <KanjiLegend sample={items[0]} />
        </section>

        <section aria-labelledby="kanji-hub-modes" className="grid gap-4">
          <h2 id="kanji-hub-modes" className="pg-section-title">{hub.modesTitle}</h2>
          <ModeList
            modes={KANJI_MODES.map(mode => ({ id: mode, icon: KANJI_MODE_ICONS[mode], title: modeCopy(mode).label, description: modeCopy(mode).description }))}
            onStart={startMode}
            testIdPrefix="kanji-hub-mode"
          />
        </section>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14 items-start">
          <section aria-labelledby="kanji-hub-review" className="grid gap-3 justify-items-start">
            <h2 id="kanji-hub-review" className="pg-section-title">{hub.reviewTitle}</h2>
            {stats.weak > 0 ? (
              <p>
                <strong className="font-hand text-[32px] leading-none text-pg-red-ink">{stats.weak}</strong>
                {hub.weakToReview}
              </p>
            ) : (
              <p className="text-(--color-text-secondary)">{hub.reviewEmpty}</p>
            )}
            <Link href="/kanji/revisar" className="pg-btn" data-testid="kanji-hub-review">{hub.review}</Link>
          </section>

          <Link href="/vocabulario" className="group grid grid-cols-[92px_minmax(0,1fr)] items-center gap-4" data-testid="kanji-hub-vocabulary">
            <span className="block border border-pg-line-2 group-hover:bg-pg-ice transition-colors"><span lang="ja" className="nb-square font-japanese text-[56px] leading-none">本</span></span>
            <span className="min-w-0">
              <strong className="block text-lg leading-snug group-hover:underline underline-offset-4">{hub.vocabularyTitle}</strong>
              <span className="block text-(--color-text-secondary) leading-snug">{hub.vocabularyText}</span>
            </span>
          </Link>
        </div>

        <HubGuide guide={HUB_GUIDES.kanji} />
        <EndOfPageAd />
      </div>

      <KanjiDialog kanji={picked} onClose={() => setPicked(null)} />
    </div>
  );
}
