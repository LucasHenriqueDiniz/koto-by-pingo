import { useMemo, useState } from 'react';
import { getRowLabel } from '../data/kana';
import type { KanaGroup, KanaItem } from '../types/kana';
import { useKanaFilters } from '../hooks/useKanaFilters';
import { KanaCharacterCard } from '../components/kana/KanaCharacterCard';
import { KanaStrokeViewer } from '../components/kana/KanaStrokeViewer';
import { KanaGroupFilter } from '../components/kana/KanaGroupFilter';
import { KanaSubNav } from '../components/kana/KanaSubNav';
import { PageHeader } from '../components/ui/PageHeader';
import { AdSlot } from '../components/ads/AdSlot';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../components/ui/dialog';
import { usePageSEO } from '../hooks/usePageSEO';
import { HubGuide } from '../components/content/HubGuide';
import { HUB_GUIDES } from '../data/hubGuides';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { meaningIn } from '../strings/locale';

function groupByRow(items: KanaItem[]): { row: string; items: KanaItem[] }[] {
  const order: string[] = [];
  const map = new Map<string, KanaItem[]>();
  for (const item of items) {
    if (!map.has(item.row)) {
      map.set(item.row, []);
      order.push(item.row);
    }
    map.get(item.row)!.push(item);
  }
  return order.map(row => ({ row, items: map.get(row)! }));
}

/** With both scripts in the chart, each starts on its own line: あ to お, then ア to オ. */
function byScript(items: KanaItem[]): KanaItem[][] {
  return (['hiragana', 'katakana'] as const)
    .map(script => items.filter(item => item.script === script))
    .filter(ofScript => ofScript.length > 0);
}

export function KanaLearnPage() {
  const {
    script, setScript, groupPrefs, setGroupPrefs, onlyWeak, setOnlyWeak, filteredItems,
  } = useKanaFilters('mixed');

  const [strokeItem, setStrokeItem] = useState<KanaItem | null>(null);

  const strings = useStrings();
  const t = strings.kana;
  const learn = t.learn;
  const { locale } = useLocale();
  usePageSEO(learn.seoTitle, learn.seoDescription);

  const sections = useMemo(() => {
    const order: KanaGroup[] = [];
    const map = new Map<KanaGroup, KanaItem[]>();
    for (const item of filteredItems) {
      if (!map.has(item.group)) {
        map.set(item.group, []);
        order.push(item.group);
      }
      map.get(item.group)!.push(item);
    }
    return order.map(group => ({ group, rows: groupByRow(map.get(group)!) }));
  }, [filteredItems]);

  return (
    <div>
      <PageHeader
        title={learn.title}
        description={learn.description}
        crumbs={[
          { label: strings.common.nav.home, href: '/' },
          { label: strings.common.nav.kana, href: '/kana' },
          { label: strings.kana.subNav.learn },
        ]}
      />

      <KanaSubNav />

      <div className="max-w-6xl mx-auto px-5 lg:px-10 pg-page">

        <div className="pg-panel">
          <KanaGroupFilter
            script={script}
            onScriptChange={setScript}
            groupPrefs={groupPrefs}
            onGroupPrefsChange={setGroupPrefs}
            onlyWeak={onlyWeak}
            onOnlyWeakChange={setOnlyWeak}
          />
        </div>

        <AdSlot slot="banner" />

        {sections.length === 0 && (
          <p className="text-center text-[15px] font-semibold text-(--color-text-secondary) py-8">{learn.noItems}</p>
        )}

        {sections.map(({ group, rows }) => (
          <section key={group} className="pg-panel">
            <h2 className="pg-panel-title">{t.groups[group]}</h2>
            <div className="space-y-4">
              {rows.map(({ row, items }) => (
                <div key={row}>
                  <p className="pg-label mb-2">{getRowLabel(row)}</p>
                  <div className="space-y-2">
                    {byScript(items).map(ofScript => (
                      <div key={ofScript[0].id} className="flex flex-wrap gap-2">
                        {ofScript.map(item => (
                          <div key={item.id} className="flex flex-col items-center gap-1">
                            <button
                              type="button"
                              onClick={() => setStrokeItem(item)}
                              className="rounded-[20px] mb-1 hover:[&>div]:border-pg-sky-line"
                              title={learn.viewStrokeOrder}
                              data-testid={`kana-learn-card-${item.id}`}
                            >
                              <KanaCharacterCard character={item.character} romaji={item.romaji} showRomaji size="sm" />
                            </button>
                            {item.examples?.[0] && (
                              <p className="text-[12px] font-semibold text-(--color-text-secondary) text-center max-w-24 sm:max-w-28 leading-tight">
                                <span className="font-japanese">{item.examples[0].word}</span>
                                {' · '}
                                {meaningIn(item.examples[0], locale)}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        <HubGuide guide={HUB_GUIDES.kanaLearn} />
      </div>

      <Dialog open={!!strokeItem} onOpenChange={open => { if (!open) setStrokeItem(null); }}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <span style={{ fontFamily: "'Noto Sans JP', sans-serif" }} className="text-2xl">
                {strokeItem?.character}
              </span>
              {learn.strokeOrder}
            </DialogTitle>
            <DialogDescription>
              {strokeItem?.romaji ? learn.romaji(strokeItem.romaji) : learn.strokeHint}
            </DialogDescription>
          </DialogHeader>
          {strokeItem && <KanaStrokeViewer character={strokeItem.character} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}
