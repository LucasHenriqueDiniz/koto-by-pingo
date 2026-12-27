import { useMemo, useState } from 'react';
import { getRowLabel } from '../data/kana';
import type { KanaGroup, KanaItem } from '../types/kana';
import { useKanaMarks } from '../hooks/useKanaMarks';
import { useKanaFilters } from '../hooks/useKanaFilters';
import { Notebook, PageTop, Sheet, Surface } from '../components/kit';
import { KanaDialog } from '../components/kana/KanaDialog';
import { KanaLegend, KanaTable } from '../components/notebook/KanaTable';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { KanaGroupFilter } from '../components/kana/KanaGroupFilter';
import { KanaSubNav } from '../components/kana/KanaSubNav';
import { EndOfPageAd } from '../components/ads/AdSlot';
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

export function KanaLearnPage() {
  const {
    script, setScript, groupPrefs, setGroupPrefs, onlyWeak, setOnlyWeak, filteredItems,
  } = useKanaFilters('mixed');

  const [picked, setPicked] = useState<KanaItem | null>(null);
  /** Counts the kana written in the dialog, so the tables follow. */
  const [revision, setRevision] = useState(0);
  const marks = useKanaMarks(filteredItems, revision);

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
    return order.map(group => ({
      group,
      // With both scripts in the chart, each has a table of its own: あ to お, then ア to オ.
      tables: (['hiragana', 'katakana'] as const)
        .map(script => ({ script, items: map.get(group)!.filter(item => item.script === script) }))
        .filter(({ items }) => items.length > 0),
    }));
  }, [filteredItems]);

  return (
    <div className="k-page">
      <PageTop
        title={learn.title}
        lead={learn.description}
        crumbs={[
          { label: strings.common.nav.home, href: '/' },
          { label: strings.common.nav.kana, href: '/kana' },
          { label: strings.kana.subNav.learn },
        ]}
        pose="showing"
        board="い"
      />

      <KanaSubNav />

      <Surface on="wood">
        <Notebook className="grid grid-cols-[minmax(0,1fr)] gap-8">
          <KanaGroupFilter
            script={script}
            onScriptChange={setScript}
            groupPrefs={groupPrefs}
            onGroupPrefsChange={setGroupPrefs}
            onlyWeak={onlyWeak}
            onOnlyWeakChange={setOnlyWeak}
          />

          {sections.length === 0 && (
            <p className="text-center text-(--color-text-secondary) py-8">{learn.noItems}</p>
          )}

          {sections.length > 0 && <KanaLegend sample={filteredItems[0]} />}

          {sections.map(({ group, tables }) => (
            <section key={group} className="grid grid-cols-[minmax(0,1fr)] gap-6">
              <h2 className="pg-section-title">{t.groups[group]}</h2>
              {tables.map(({ script: ofScript, items }) => (
                <div key={ofScript} className="grid grid-cols-[minmax(0,1fr)] gap-4">
                  {tables.length > 1 && <h3 className="text-lg">{t.scripts[ofScript]}</h3>}
                  <KanaTable items={items} marks={marks} onPick={setPicked} layout="flow" label={`${t.groups[group]}, ${t.scripts[ofScript]}`} testIdPrefix="kana-learn-card" />
                  <details className="pg-fold border-t border-pg-line-2">
                    <summary>
                      {learn.examples}
                      <MaterialIcon name="expand_more" size={24} />
                    </summary>
                    <dl className="grid lg:grid-cols-2 gap-x-14 pb-4">
                      {groupByRow(items).map(({ row, items: ofRow }) => (
                        <div key={row} className="grid grid-cols-[84px_minmax(0,1fr)] gap-x-3 py-2">
                          <dt className="font-hand text-pg-red-ink">{getRowLabel(row)}</dt>
                          <dd className="flex flex-wrap gap-x-5 gap-y-1">
                            {ofRow.filter(item => item.examples?.[0]).map(item => (
                              <span key={item.id}>
                                <span lang="ja" className="text-lg">{item.examples![0].word}</span>{' '}
                                <span className="text-(--color-text-secondary)">{meaningIn(item.examples![0], locale)}</span>
                              </span>
                            ))}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </details>
                </div>
              ))}
            </section>
          ))}

        </Notebook>
      </Surface>

      <Surface on="floor" last>
        {locale === 'pt-BR' && <Sheet className="k-guide"><HubGuide guide={HUB_GUIDES.kanaLearn} /></Sheet>}
        <EndOfPageAd />
      </Surface>

      <KanaDialog kana={picked} marks={marks} onClose={() => setPicked(null)} onWritten={() => setRevision(n => n + 1)} />
    </div>
  );
}
