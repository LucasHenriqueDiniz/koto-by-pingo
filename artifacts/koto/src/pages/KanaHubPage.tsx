import { useMemo, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { KANA_MODES, KANA_MODE_ICONS } from '../components/kana/KanaModeSelector';
import { BentoCharacterGrid } from '../components/kana/BentoCharacterGrid';
import { KanaSubNav } from '../components/kana/KanaSubNav';
import { PageHeader } from '../components/ui/PageHeader';
import { AdSlot } from '../components/ads/AdSlot';
import { usePageSEO } from '../hooks/usePageSEO';
import { HubGuide } from '../components/content/HubGuide';
import { HUB_GUIDES } from '../data/hubGuides';
import { getKanaStats, getKanaAccuracy } from '../services/progress/progress.local';
import { getKanaByScript, getKanaByGroup } from '../data/kana';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { LANDING_ASSETS } from '../constants/landingAssets';
import type { Tone } from '../constants/tones';
import type { KanaScript, KanaTrainingMode } from '../types/kana';
import { useStrings } from '../contexts/LocaleContext';

/** A tone per mode, so the cards read as a set, as the family's module cards do. */
const MODE_TONES: Tone[] = ['sky', 'grape', 'beak', 'green', 'red', 'sky', 'grape'];

/**
 * Kana's home, laid out like a hub of pingoestudos.com: the header with Pingo, the sections as
 * tabs, the progress and the modes on the left, and a rail with what to review and where to go
 * next.
 */
export function KanaHubPage() {
  const [, navigate] = useLocation();
  const [, setKanaMode] = useLocalStorage<KanaTrainingMode>('kana_train_mode', 'typing');
  const [gridScript, setGridScript] = useState<KanaScript>('hiragana');

  const strings = useStrings();
  const t = strings.kana;
  const hub = t.hub;
  usePageSEO(hub.seoTitle, hub.seoDescription);

  const stats = getKanaStats();
  const accuracy = getKanaAccuracy();
  const basicKana = useMemo(() => getKanaByGroup(getKanaByScript(gridScript), 'basic'), [gridScript]);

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
        art={LANDING_ASSETS.hiragana}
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

      <div className="max-w-6xl mx-auto px-5 lg:px-10 pg-hub">
        <div className="pg-hub-main">
          {/* The numbers and every basic kana, coloured by how well you know it. */}
          <section className="pg-panel" aria-labelledby="kana-hub-progress">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <h2 id="kana-hub-progress" className="pg-panel-title">
                <MaterialIcon name="bar_chart" size={26} className="text-pg-red" />
                {hub.progressTitle}
              </h2>
              <div className="flex gap-2">
                <button type="button" onClick={() => setGridScript('hiragana')} aria-pressed={gridScript === 'hiragana'} className="pg-chip">
                  あ Hiragana
                </button>
                <button type="button" onClick={() => setGridScript('katakana')} aria-pressed={gridScript === 'katakana'} className="pg-chip">
                  ア Katakana
                </button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              <div className="pg-tile" data-tone="sky">
                <strong>
                  {stats.mastered}
                  <span className="text-[15px] opacity-60">/{stats.total}</span>
                </strong>
                <span>{hub.mastered}</span>
              </div>
              <div className="pg-tile" data-tone="green">
                <strong>{accuracy}%</strong>
                <span>{hub.accuracy}</span>
              </div>
              <div className="pg-tile" data-tone="beak">
                <strong>
                  {stats.seen}
                  <span className="text-[15px] opacity-60">/{stats.total}</span>
                </strong>
                <span>{hub.seen}</span>
              </div>
            </div>
            <BentoCharacterGrid items={basicKana} />
          </section>

          <AdSlot slot="banner" />

          <section aria-labelledby="kana-hub-modes">
            <h2 id="kana-hub-modes" className="pg-section-title mb-4">{hub.modesTitle}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {KANA_MODES.map((mode, i) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => startMode(mode)}
                  className="pg-card-link text-left p-4 sm:p-5 mb-1 grid grid-cols-[auto_minmax(0,1fr)_auto] sm:grid-cols-1 items-center sm:items-stretch gap-3"
                  data-tone={MODE_TONES[i % MODE_TONES.length]}
                  data-testid={`kana-hub-mode-${mode}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="pg-icon-box">
                      <MaterialIcon name={KANA_MODE_ICONS[mode]} filled size={24} />
                    </span>
                    <span className="pg-chip text-[11px] px-2.5 py-0.5 max-sm:hidden">{t.modes[mode].tag}</span>
                  </div>
                  <div>
                    <h3 className="text-[17px] sm:text-[18px] font-black text-foreground leading-tight">{t.modes[mode].label}</h3>
                    <p className="text-[14px] font-semibold text-(--color-text-secondary) leading-snug mt-0.5">
                      {t.modes[mode].description}
                    </p>
                  </div>
                  <span className="sm:mt-auto flex items-center gap-1 text-[14px] font-black uppercase tracking-wide text-pg-sky-ink">
                    <span className="max-sm:hidden">{hub.practice}</span>
                    <MaterialIcon name="arrow_forward" size={20} />
                  </span>
                </button>
              ))}
            </div>
          </section>

          <HubGuide guide={HUB_GUIDES.kana} />
        </div>

        <aside className="pg-hub-rail">
          <section className="pg-panel" aria-labelledby="kana-hub-review" data-tone="beak">
            <h2 id="kana-hub-review" className="pg-panel-title text-[17px]">
              <MaterialIcon name="replay" size={24} className="text-pg-beak-ink" />
              {hub.reviewTitle}
            </h2>
            {stats.weak > 0 ? (
              <p className="text-[15px] font-bold text-foreground">
                <strong className="text-[28px] font-black text-pg-beak-ink tabular-nums">{stats.weak}</strong>
                {hub.weakSuffix(stats.weak)}
              </p>
            ) : (
              <p className="text-[14px] font-semibold text-(--color-text-secondary)">{hub.reviewEmpty}</p>
            )}
            <Link href="/kana/revisar" className="pg-btn pg-btn-small pg-btn-block" data-testid="kana-hub-review">
              {hub.review}
            </Link>
          </section>

          {/* Kanji has no tab of its own on a phone, so its hub links here. */}
          <Link href="/kanji" className="pg-card-link flex items-center gap-3 p-4 mb-1" data-testid="kana-hub-kanji-crosslink">
            <span className="pg-icon-box font-japanese text-[22px] font-bold" data-tone="grape">字</span>
            <span className="min-w-0 flex-1">
              <span className="block text-[16px] font-black text-foreground leading-tight">{hub.kanjiTitle}</span>
              <span className="block text-[13px] font-semibold text-(--color-text-secondary) mt-0.5">{hub.kanjiDescription}</span>
            </span>
            <MaterialIcon name="arrow_forward" size={20} className="text-pg-sky-ink flex-shrink-0" />
          </Link>
        </aside>
      </div>
    </div>
  );
}
