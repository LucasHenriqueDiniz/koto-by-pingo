import { useMemo, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { KANA_MODES, KANA_MODE_ICONS } from '../components/kana/KanaModeSelector';
import { KanaDialog } from '../components/kana/KanaDialog';
import { KanaLegend, KanaTable } from '../components/notebook/KanaTable';
import { KanaSubNav } from '../components/kana/KanaSubNav';
import { PageHeader } from '../components/ui/PageHeader';
import { EndOfPageAd } from '../components/ads/AdSlot';
import { usePageSEO } from '../hooks/usePageSEO';
import { HubGuide } from '../components/content/HubGuide';
import { HUB_GUIDES } from '../data/hubGuides';
import { getKanaStats, getKanaAccuracy } from '../services/progress/progress.local';
import { getKanaByScript, getKanaByGroup } from '../data/kana';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useKanaMarks } from '../hooks/useKanaMarks';
import type { KanaItem, KanaScript, KanaTrainingMode } from '../types/kana';
import { useStrings } from '../contexts/LocaleContext';

/** Kana's home: the chart with how well each kana is known, the ways to practise, what to review and where to go next. */
export function KanaHubPage() {
  const [, navigate] = useLocation();
  const [, setKanaMode] = useLocalStorage<KanaTrainingMode>('kana_train_mode', 'typing');
  const [gridScript, setGridScript] = useState<KanaScript>('hiragana');
  const [picked, setPicked] = useState<KanaItem | null>(null);
  /** Counts the kana written in the dialog, so the chart follows. */
  const [revision, setRevision] = useState(0);

  const strings = useStrings();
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
    <div>
      <PageHeader
        title={hub.title}
        description={hub.description}
        crumbs={[{ label: strings.common.nav.home, href: '/' }, { label: hub.title }]}
      >
        <Link href="/kana/treinar" className="pg-btn pg-btn-primary" data-testid="kana-hub-start">
          {hub.start}
          <MaterialIcon name="arrow_forward" size={20} />
        </Link>
        <Link href="/kana/configurar" className="pg-btn" data-testid="kana-configure-header">
          <MaterialIcon name="tune" size={20} />
          {hub.configure}
        </Link>
      </PageHeader>

      <KanaSubNav />

      <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 pt-6 lg:pt-9 pb-12 grid grid-cols-[minmax(0,1fr)] gap-12 lg:gap-16">
        {/* The chart: every basic kana with how well it is known. A tap opens it, to hear and write. */}
        <section aria-labelledby="kana-hub-progress" className="grid grid-cols-[minmax(0,1fr)] gap-4">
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
          <dl className="flex flex-wrap gap-x-7 gap-y-1">
            <Count value={stats.mastered} total={stats.total} label={hub.mastered} />
            <Count value={`${accuracy}%`} label={hub.accuracy} />
            <Count value={stats.seen} total={stats.total} label={hub.seen} />
          </dl>
          <KanaTable items={basicKana} marks={marks} onPick={setPicked} layout="flow" label={t.scripts[gridScript]} testIdPrefix="kana-hub-square" />
          <KanaLegend sample={basicKana[0]} />
        </section>

        <section aria-labelledby="kana-hub-modes" className="grid gap-4">
          <h2 id="kana-hub-modes" className="pg-section-title">{hub.modesTitle}</h2>
          <ul className="grid lg:grid-cols-2 lg:gap-x-14 border-t border-pg-line-2">
            {KANA_MODES.map(mode => (
              <li key={mode} className="border-b border-pg-line-2">
                <button
                  type="button"
                  onClick={() => startMode(mode)}
                  className="grid grid-cols-[32px_minmax(0,1fr)_auto] items-center gap-x-3 w-full min-h-[70px] text-left cursor-pointer hover:bg-pg-ice transition-colors"
                  data-testid={`kana-hub-mode-${mode}`}
                >
                  <MaterialIcon name={KANA_MODE_ICONS[mode]} size={26} />
                  <span>
                    <strong className="block text-[17px] leading-snug">{t.modes[mode].label}</strong>
                    <span className="block text-[15.5px] leading-snug text-(--color-text-secondary)">{t.modes[mode].description}</span>
                  </span>
                  <MaterialIcon name="arrow_forward" size={20} className="text-pg-red-ink" />
                </button>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14 items-start">
          <section aria-labelledby="kana-hub-review" className="grid gap-3 justify-items-start">
            <h2 id="kana-hub-review" className="pg-section-title">{hub.reviewTitle}</h2>
            {stats.weak > 0 ? (
              <p>
                <strong className="font-hand text-[32px] leading-none text-pg-red-ink">{stats.weak}</strong>
                {hub.weakSuffix(stats.weak)}
              </p>
            ) : (
              <p className="text-(--color-text-secondary)">{hub.reviewEmpty}</p>
            )}
            <Link href="/kana/revisar" className="pg-btn" data-testid="kana-hub-review">{hub.review}</Link>
          </section>

          {/* Kanji has no tab of its own on a phone, so its hub links here. */}
          <Link href="/kanji" className="group grid grid-cols-[92px_minmax(0,1fr)] items-center gap-4" data-testid="kana-hub-kanji-crosslink">
            <span className="block border border-pg-line-2 group-hover:bg-pg-ice transition-colors"><span lang="ja" className="nb-square font-japanese text-[56px] leading-none">字</span></span>
            <span className="min-w-0">
              <strong className="block text-lg leading-snug group-hover:underline underline-offset-4">{hub.kanjiTitle}</strong>
              <span className="block text-(--color-text-secondary) leading-snug">{hub.kanjiDescription}</span>
            </span>
          </Link>
        </div>

        <HubGuide guide={HUB_GUIDES.kana} />
        <EndOfPageAd />
      </div>

      <KanaDialog kana={picked} marks={marks} onClose={() => setPicked(null)} onWritten={() => setRevision(n => n + 1)} />
    </div>
  );
}

function Count({ value, total, label }: { value: string | number; total?: number; label: string }) {
  return (
    <div className="flex flex-row-reverse items-baseline gap-2">
      <dt className="text-(--color-text-secondary)">{label}</dt>
      <dd>
        <strong className="font-hand text-[27px] leading-none text-pg-red-ink">{value}</strong>
        {total !== undefined && <span className="text-(--color-text-secondary)">/{total}</span>}
      </dd>
    </div>
  );
}
