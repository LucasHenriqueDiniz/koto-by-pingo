import type { ReactNode } from 'react';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import { meaningIn } from '../../strings/locale';
import type { KanaState } from '../../hooks/useKanaMarks';
import type { KanjiMarks } from '../../hooks/useKanjiMarks';
import type { KanjiItem } from '../../types/kanji';
import { tiltOf } from './KanaTable';
import { Stamp } from './Stamp';

interface KanjiTableProps {
  items: KanjiItem[];
  marks: KanjiMarks;
  onPick: (kanji: KanjiItem) => void;
  label: string;
}

/** A level of kanji at a glance: a small square each, with how well it is known. A tap opens it. */
export function KanjiTable({ items, marks, onPick, label }: KanjiTableProps) {
  const { locale } = useLocale();
  const t = useStrings().notebook.table;
  return (
    <ol className="nb-dense" aria-label={label}>
      {items.map(item => {
        const state = marks[item.id]?.state ?? 'new';
        const name = t.cell(item.character, meaningIn(item, locale), t.states[state]);
        return (
          <li key={item.id}>
            <button type="button" className="nb-cell" data-state={state} title={name} aria-label={name} onClick={() => onPick(item)} data-testid={`kanji-square-${item.id}`}>
              <span className="nb-square"><span lang="ja" className="nb-glyph">{item.character}</span></span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

const LEGEND: KanaState[] = ['new', 'learning', 'weak', 'mastered'];

/** What the small squares mean. They have no margin for a stamp: a mastered one is on red paper. */
export function KanjiLegend({ sample }: { sample: KanjiItem }) {
  const t = useStrings().notebook.table;
  return (
    <ul className="nb-legend" aria-label={t.legend}>
      {LEGEND.map(state => (
        <li key={state}>
          <span className="nb-dense" aria-hidden="true">
            <span className="nb-cell" data-state={state}><span className="nb-square"><span lang="ja" className="nb-glyph">{sample.character}</span></span></span>
          </span>
          {t.states[state]}
        </li>
      ))}
    </ul>
  );
}

/** Kanji in squares with the meaning in the margin, as many as fit in each row: the lists of the review page. */
export function KanjiStrip({ items, marks, extra }: { items: KanjiItem[]; marks: KanjiMarks; /** After the meaning: how often it was right. */ extra?: (kanji: KanjiItem) => ReactNode }) {
  const { locale } = useLocale();
  return (
    <>
      {items.map(item => {
        const state = marks[item.id]?.state ?? 'new';
        return (
          <li key={item.id}>
            <span className="nb-cell" data-state={state} data-testid="kanji-character-card">
              <span className="nb-square"><span lang="ja" className="nb-glyph">{item.character}</span></span>
              <span className="nb-reading">
                <span>{meaningIn(item, locale)}{extra && <> {extra(item)}</>}</span>
                {state === 'mastered' && <Stamp tilt={tiltOf(item.character)} />}
              </span>
            </span>
          </li>
        );
      })}
    </>
  );
}
