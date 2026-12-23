import { useState } from 'react';
import { Link } from 'wouter';
import { kanji } from '../data/kanji';
import { vocabulary } from '../data/vocabulary';
import type { KanjiExampleWord, KanjiItem } from '../types/kanji';
import { KanjiSubNav } from '../components/kanji/KanjiSubNav';
import { KanaStrokeViewer } from '../components/kana/KanaStrokeViewer';
import { PageHeader } from '../components/ui/PageHeader';
import { AdSlot } from '../components/ads/AdSlot';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../components/ui/dialog';
import { usePageSEO } from '../hooks/usePageSEO';
import { HubGuide } from '../components/content/HubGuide';
import { JlptListLinks } from '../components/content/JlptListLinks';
import { HUB_GUIDES } from '../data/hubGuides';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { meaningIn } from '../strings/locale';

function resolveExample(item: KanjiItem): KanjiExampleWord | undefined {
  if (item.exampleWordIds?.length) {
    const word = vocabulary.find(w => w.id === item.exampleWordIds![0]);
    if (word) return { japanese: word.japanese, reading: word.kana, meaningPt: word.meaningPt, meaningEn: word.meaningEn };
  }
  return item.examples?.[0];
}

export function KanjiLearnPage() {
  const [strokeItem, setStrokeItem] = useState<KanjiItem | null>(null);
  const strings = useStrings();
  const learn = strings.kanji.learn;
  const { locale } = useLocale();

  usePageSEO(learn.seoTitle, learn.seoDescription);

  const levels = Array.from(new Set(kanji.map(k => k.jlptLevel)));

  return (
    <div>
      <PageHeader
        title={learn.title}
        description={learn.description}
        crumbs={[
          { label: strings.common.nav.home, href: '/' },
          { label: strings.common.nav.kanji, href: '/kanji' },
          { label: strings.kanji.subNav.learn },
        ]}
      />

      <KanjiSubNav />

      <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 pg-page">

        <AdSlot slot="banner" />

        {levels.map(level => (
          <section key={level} className="pg-panel">
            <h2 className="pg-panel-title">{level}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {kanji.filter(item => item.jlptLevel === level).map(item => {
                const example = resolveExample(item);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setStrokeItem(item)}
                    className="pg-card-link flex flex-col items-center gap-1 p-3 mb-1"
                    data-testid={`kanji-learn-card-${item.id}`}
                    title={learn.cardTitle}
                  >
                    <span className="text-4xl font-medium font-japanese">
                      {item.character}
                    </span>
                    <span className="text-[14px] font-black text-foreground text-center">{meaningIn(item, locale)}</span>
                    <span className="text-[13px] font-bold text-pg-sky-ink font-japanese text-center">
                      {item.onyomi[0] ?? item.kunyomi[0] ?? ''}
                    </span>
                    {example && (
                      <p className="text-[13px] font-semibold text-(--color-text-secondary) text-center leading-tight">
                        <span className="font-japanese">{example.japanese}</span>
                        {' · '}{meaningIn(example, locale)}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        ))}

        <JlptListLinks />

        <HubGuide guide={HUB_GUIDES.kanjiLearn} />
      </div>

      <Dialog open={!!strokeItem} onOpenChange={open => { if (!open) setStrokeItem(null); }}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <span style={{ fontFamily: "var(--app-font-japanese)" }} className="text-2xl">
                {strokeItem?.character}
              </span>
              {learn.strokeOrder}
            </DialogTitle>
            <DialogDescription>
              {strokeItem
                ? `${meaningIn(strokeItem, locale)} — on: ${strokeItem.onyomi.join(', ') || '—'} · kun: ${strokeItem.kunyomi.join(', ') || '—'}`
                : learn.strokeOrderHint}
            </DialogDescription>
          </DialogHeader>
          {strokeItem && <KanaStrokeViewer character={strokeItem.character} />}
          {strokeItem && (
            <Link
              href="/kanji/treinar"
              className="pg-btn pg-btn-sky pg-btn-small pg-btn-block mt-1"
            >
              {learn.practiceThis}
            </Link>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
