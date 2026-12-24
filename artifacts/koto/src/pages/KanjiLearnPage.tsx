import { useState } from 'react';
import { kanji } from '../data/kanji';
import { exampleOf } from '../data/kanjiExamples';
import type { KanjiItem } from '../types/kanji';
import { Notebook, PageTop, Sheet, Surface } from '../components/kit';
import { KanjiDialog } from '../components/kanji/KanjiDialog';
import { KanjiSubNav } from '../components/kanji/KanjiSubNav';
import { tiltOf } from '../components/notebook/KanaTable';
import { Stamp } from '../components/notebook/Stamp';
import { EndOfPageAd } from '../components/ads/AdSlot';
import { usePageSEO } from '../hooks/usePageSEO';
import { useKanjiMarks } from '../hooks/useKanjiMarks';
import { HubGuide } from '../components/content/HubGuide';
import { JlptListLinks } from '../components/content/JlptListLinks';
import { HUB_GUIDES } from '../data/hubGuides';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { meaningIn } from '../strings/locale';

const LEVELS = Array.from(new Set(kanji.map(k => k.jlptLevel))).map(level => ({ level, items: kanji.filter(k => k.jlptLevel === level) }));

/** The first kanji as a dictionary: the square at the left, the meaning, the reading and a word at its side. A tap opens it, to write. */
export function KanjiLearnPage() {
  const [picked, setPicked] = useState<KanjiItem | null>(null);
  const strings = useStrings();
  const learn = strings.kanji.learn;
  const { locale } = useLocale();
  const marks = useKanjiMarks(kanji);

  usePageSEO(learn.seoTitle, learn.seoDescription);

  return (
    <div className="k-page">
      <PageTop
        title={learn.title}
        lead={learn.description}
        crumbs={[
          { label: strings.common.nav.home, href: '/' },
          { label: strings.common.nav.kanji, href: '/kanji' },
          { label: strings.kanji.subNav.learn },
        ]}
        pose="showing"
        board="学"
      />

      <KanjiSubNav />

      <Surface on="wood">
        <Notebook className="grid grid-cols-[minmax(0,1fr)] gap-10">
          {LEVELS.map(({ level, items }) => (
            <section key={level} className="grid grid-cols-[minmax(0,1fr)] gap-4">
              <h2 className="pg-section-title">{level}</h2>
              <ul className="nb-entries">
                {items.map(item => {
                  const example = exampleOf(item);
                  const state = marks[item.id].state;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => setPicked(item)}
                        className="nb-entry"
                        data-state={state}
                        data-testid={`kanji-learn-card-${item.id}`}
                        title={learn.cardTitle}
                      >
                        <span lang="ja" className="nb-square">{item.character}</span>
                        <span className="nb-entry-text">
                          <strong>{meaningIn(item, locale)}</strong>
                          <span lang="ja" className="font-japanese text-[15.5px] text-pg-red-ink">{item.onyomi[0] ?? item.kunyomi[0] ?? ''}</span>
                          {example && (
                            <span className="text-[15px] text-(--color-text-secondary)">
                              <span lang="ja" className="font-japanese text-foreground">{example.japanese}</span>
                              {' · '}{meaningIn(example, locale)}
                            </span>
                          )}
                        </span>
                        {state === 'mastered' && <Stamp tilt={tiltOf(item.character)} className="w-8 h-auto mr-2.5" />}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}

        </Notebook>
      </Surface>

      <Surface on="wall" labelledBy="jlpt-lists"><JlptListLinks /></Surface>

      <Surface on="wood" last>
        {locale === 'pt-BR' && <Sheet className="k-guide"><HubGuide guide={HUB_GUIDES.kanjiLearn} /></Sheet>}
        <EndOfPageAd />
      </Surface>

      <KanjiDialog kanji={picked} onClose={() => setPicked(null)} />
    </div>
  );
}
