import { useMemo, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Head, ModeNotes, PageTop, Sheet, Surface } from '../components/kit';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { KANA_MODES, KANA_MODE_ICONS } from '../components/kana/KanaModeSelector';
import { KanaDialog } from '../components/kana/KanaDialog';
import { KanaLegend, KanaTable } from '../components/notebook/KanaTable';
import { KanaSubNav } from '../components/kana/KanaSubNav';
import { Figures } from '../components/ui/Figures';
import { EndOfPageAd } from '../components/ads/AdSlot';
import { usePageSEO } from '../hooks/usePageSEO';
import { HubGuide } from '../components/content/HubGuide';
import { HUB_GUIDES } from '../data/hubGuides';
import { getKanaStats, getKanaAccuracy } from '../services/progress/progress.local';
import { getKanaByScript, getKanaByGroup } from '../data/kana';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useKanaMarks } from '../hooks/useKanaMarks';
import type { KanaItem, KanaScript, KanaTrainingMode } from '../types/kana';
import { useLocale, useStrings } from '../contexts/LocaleContext';

/** Kana's home: the chart with how well each kana is known, the ways to practise, what to review and where to go next. */
export function KanaHubPage() {
  const [, navigate] = useLocation();
  const [, setKanaMode] = useLocalStorage<KanaTrainingMode>('kana_train_mode', 'typing');
  const [gridScript, setGridScript] = useState<KanaScript>('hiragana');
  const [picked, setPicked] = useState<KanaItem | null>(null);
  /** Counts the kana written in the dialog, so the chart follows. */
  const [revision, setRevision] = useState(0);

  const strings = useStrings();
  const { locale } = useLocale();
  const t = strings.kana;
  const hub = t.hub;
  usePageSEO(hub.seoTitle, hub.seoDescription);

  const stats = getKanaStats();
  const accuracy = getKanaAccuracy();
  const basicKana = useMemo(() => getKanaByGroup(getKanaByScript(gridScript), 'basic'), [gridScript]);
  const marks = useKanaMarks(basicKana, revision);

  const startMode = (mode: KanaTrainingMode) => {
    setKanaMode(mode);
    navigate('/kana/treinar');
  };

  return (
    <div className="k-page">
      <PageTop
        title={hub.title}
        lead={hub.description}
        crumbs={[{ label: strings.common.nav.home, href: '/' }, { label: hub.title }]}
        pose="showing"
        board={gridScript === 'hiragana' ? 'あ' : 'ア'}
      >
        <Link href="/kana/treinar" className="pg-btn pg-btn-primary" data-testid="kana-hub-start">
          {hub.start}
          <MaterialIcon name="arrow_forward" size={20} />
        </Link>
        <Link href="/kana/configurar" className="pg-btn" data-testid="kana-configure-header">
          <MaterialIcon name="tune" size={20} />
          {hub.configure}
        </Link>
      </PageTop>

      <KanaSubNav />

      {/* The chart: every basic kana with how well it is known. A tap opens it, to hear and write. */}
      <Surface on="wood" labelledBy="kana-hub-progress">
        <div className="k-notebook sc-paper grid grid-cols-[minmax(0,1fr)] gap-4">
          <div className="flex items-center justify-between flex-wrap gap-x-8 gap-y-3">
            <h2 id="kana-hub-progress" className="pg-section-title">{hub.progressTitle}</h2>
            <div className="flex gap-2">
              {(['hiragana', 'katakana'] as const).map(script => (
                <button key={script} type="button" onClick={() => setGridScript(script)} aria-pressed={gridScript === script} className="pg-chip" data-testid={`kana-hub-${script}`}>
                  <span lang="ja" className="font-japanese">{script === 'hiragana' ? 'あ' : 'ア'}</span> {t.scripts[script]}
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
          <KanaTable items={basicKana} marks={marks} onPick={setPicked} layout="flow" label={t.scripts[gridScript]} testIdPrefix="kana-hub-square" />
          <KanaLegend sample={basicKana[0]} />
        </div>
      </Surface>

      <Surface on="cloth" labelledBy="kana-hub-modes">
        <Head id="kana-hub-modes" title={hub.modesTitle} />
        <ModeNotes
          modes={KANA_MODES.map(mode => ({ id: mode, icon: KANA_MODE_ICONS[mode], title: t.modes[mode].label, description: t.modes[mode].description }))}
          onStart={startMode}
          testIdPrefix="kana-hub-mode"
        />
      </Surface>

      <Surface on="floor">
        <div className="k-pair">
          <Sheet as="section" tint="blossom" tape="red" aria-labelledby="kana-hub-review" className="grid gap-3 content-start justify-items-start">
            <h2 id="kana-hub-review" className="pg-section-title">{hub.reviewTitle}</h2>
            {stats.weak > 0 ? (
              <p>
                <strong className="font-hand text-[32px] leading-none text-pg-red-ink">{stats.weak}</strong>
                {hub.weakSuffix(stats.weak)}
              </p>
            ) : (
              <p>{hub.reviewEmpty}</p>
            )}
            <Link href="/kana/revisar" className="pg-btn" data-testid="kana-hub-review">{hub.review}</Link>
          </Sheet>

          {/* Kanji has no tab of its own on a phone, so its hub links here. */}
          <Link href="/kanji" className="k-book k-book-wide" data-cover="green" data-testid="kana-hub-kanji-crosslink">
            <span>
              <strong className="pn">{hub.kanjiTitle}</strong>
              <span>{hub.kanjiDescription}</span>
            </span>
            <span className="k-book-slip" aria-hidden="true" lang="ja">字</span>
          </Link>
        </div>
      </Surface>

      <Surface on="wood" last>
        {locale === 'pt-BR' && <Sheet className="k-guide"><HubGuide guide={HUB_GUIDES.kana} /></Sheet>}
        <EndOfPageAd />
      </Surface>

      <KanaDialog kana={picked} marks={marks} onClose={() => setPicked(null)} onWritten={() => setRevision(n => n + 1)} />
    </div>
  );
}
