import { useMemo, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Head, ModeNotes, Notebook, PageTop, Sheet, Surface } from '../components/kit';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { KANJI_MODES, KANJI_MODE_ICONS, useKanjiModeCopy } from '../components/kanji/KanjiModeSelector';
import { KanjiDialog } from '../components/kanji/KanjiDialog';
import { KanjiSubNav } from '../components/kanji/KanjiSubNav';
import { KanjiLegend, KanjiTable } from '../components/notebook/KanjiTable';
import { Figures } from '../components/ui/Figures';
import { EndOfPageAd } from '../components/ads/AdSlot';
import { usePageSEO } from '../hooks/usePageSEO';
import { useKanjiMarks } from '../hooks/useKanjiMarks';
import { HubGuide } from '../components/content/HubGuide';
import { HUB_GUIDES } from '../data/hubGuides';
import { getKanjiByLevel, KANJI_LEVELS_AVAILABLE } from '../data/kanji';
import { getKanjiStats, getKanjiAccuracy } from '../services/progress/progress.local';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { KanjiItem, KanjiJlptLevel, KanjiTrainingMode } from '../types/kanji';
import { useLocale, useStrings } from '../contexts/LocaleContext';

/** Kanji's home, laid out like Kana's: the table with how well each one is known, the ways to practise and what to review. */
export function KanjiHubPage() {
  const [, navigate] = useLocation();
  const [, setKanjiMode] = useLocalStorage<KanjiTrainingMode>('kanji_train_mode', 'flashcards');
  const [level, setLevel] = useState<KanjiJlptLevel>(KANJI_LEVELS_AVAILABLE[0]);
  const [picked, setPicked] = useState<KanjiItem | null>(null);
  const strings = useStrings();
  const { locale } = useLocale();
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
    <div className="k-page">
      <PageTop
        title={hub.title}
        lead={hub.description}
        crumbs={[{ label: strings.common.nav.home, href: '/' }, { label: hub.title }]}
        pose="showing"
        board="字"
      >
        <Link href="/kanji/treinar" className="pg-btn pg-btn-primary" data-testid="kanji-hub-start">
          {hub.start}
          <MaterialIcon name="arrow_forward" size={20} />
        </Link>
        <Link href="/kanji/configurar" className="pg-btn" data-testid="kanji-configure-header">
          <MaterialIcon name="tune" size={20} />
          {hub.settings}
        </Link>
      </PageTop>

      <KanjiSubNav />

      <Surface on="wood" labelledBy="kanji-hub-progress">
        <Notebook className="grid grid-cols-[minmax(0,1fr)] gap-4">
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
        </Notebook>
      </Surface>

      <Surface on="cloth" labelledBy="kanji-hub-modes">
        <Head id="kanji-hub-modes" title={hub.modesTitle} />
        <ModeNotes
          modes={KANJI_MODES.map(mode => ({ id: mode, icon: KANJI_MODE_ICONS[mode], title: modeCopy(mode).label, description: modeCopy(mode).description }))}
          onStart={startMode}
          testIdPrefix="kanji-hub-mode"
        />
      </Surface>

      <Surface on="floor">
        <div className="k-pair">
          <Sheet as="section" tint="blossom" tape="red" aria-labelledby="kanji-hub-review" className="grid gap-3 content-start justify-items-start">
            <h2 id="kanji-hub-review" className="pg-section-title">{hub.reviewTitle}</h2>
            {stats.weak > 0 ? (
              <p>
                <strong className="font-hand text-[32px] leading-none text-pg-red-ink">{stats.weak}</strong>
                {hub.weakToReview}
              </p>
            ) : (
              <p>{hub.reviewEmpty}</p>
            )}
            <Link href="/kanji/revisar" className="pg-btn" data-testid="kanji-hub-review">{hub.review}</Link>
          </Sheet>

          <Link href="/vocabulario" className="k-book k-book-wide" data-cover="gold" data-testid="kanji-hub-vocabulary">
            <span>
              <strong className="pn">{hub.vocabularyTitle}</strong>
              <span>{hub.vocabularyText}</span>
            </span>
            <span className="k-book-slip" aria-hidden="true" lang="ja">本</span>
          </Link>
        </div>
      </Surface>

      <Surface on="wood" last>
        {locale === 'pt-BR' && <Sheet className="k-guide"><HubGuide guide={HUB_GUIDES.kanji} /></Sheet>}
        <EndOfPageAd />
      </Surface>

      <KanjiDialog kanji={picked} onClose={() => setPicked(null)} />
    </div>
  );
}
