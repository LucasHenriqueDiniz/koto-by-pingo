import type { ReactNode } from 'react';
import { useStrings } from '../../contexts/LocaleContext';
import type { KanaMark, KanaMarks, KanaState } from '../../hooks/useKanaMarks';
import type { KanaItem } from '../../types/kana';
import { Stamp } from './Stamp';

const VOWELS = ['a', 'i', 'u', 'e', 'o'];
const YOON_VOWELS = ['a', 'u', 'o'];

/** The kana of a row at its vowel's place, `null` where the language has none (や, い段 of わ). */
function rowsOf(items: KanaItem[], vowels: string[]): (KanaItem | null)[][] {
  const rows = new Map<string, KanaItem[]>();
  for (const item of items) rows.set(item.row, [...(rows.get(item.row) ?? []), item]);
  return [...rows.values()].map(row =>
    row.length === 1 && !vowels.includes(row[0].column)
      ? vowels.map((_, i) => (i === 0 ? row[0] : null))
      : vowels.map(vowel => row.find(item => item.column === vowel) ?? null),
  );
}

/** A small tilt of its own for each stamp, always the same one: no hand stamps twice at the same angle. */
export const tiltOf = (character: string) => ((character.codePointAt(0)! * 7) % 26) - 13;

interface KanaSquareProps {
  kana: KanaItem;
  mark: KanaMark | undefined;
  /** What goes after the reading; `false` leaves the margin out. */
  margin?: ReactNode | false;
}

/**
 * What is inside a kana's square: the printed kana or the learner's own, and in the margin under it the reading,
 * with the stamp of a mastered one. Nothing is ever printed over the kana: the learner has to see all of it.
 */
export function KanaSquare({ kana, mark, margin }: KanaSquareProps) {
  const wide = [...kana.character].length > 1;
  return (
    <>
      <span className="nb-square">
        {mark?.hand && !wide ? (
          <svg viewBox="0 0 109 109" className="nb-hand" aria-hidden="true">
            {mark.hand.map((d, i) => <path key={i} d={d} />)}
          </svg>
        ) : (
          <span lang="ja" className="nb-glyph">{kana.character}</span>
        )}
      </span>
      {margin !== false && (
        <span className="nb-reading">
          {kana.romaji}
          {margin}
          {mark?.state === 'mastered' && <Stamp tilt={tiltOf(kana.character)} />}
        </span>
      )}
    </>
  );
}

interface KanaTableProps {
  items: KanaItem[];
  marks: KanaMarks;
  /** The kana on the board. */
  currentId?: string;
  onPick?: (kana: KanaItem) => void;
  /** From 1024px each row of the data is a column, as on a Japanese kana chart: `side`, narrow enough to sit by the board; `flow`, across the page. */
  layout?: 'rows' | 'flow' | 'side';
  label: string;
  testIdPrefix?: string;
}

/** The chart of the notebook: a square per kana, five vowels to a row, with how well each one is known. */
export function KanaTable({ items, marks, currentId, onPick, layout = 'rows', label, testIdPrefix = 'kana-square' }: KanaTableProps) {
  const t = useStrings().notebook.table;
  const vowels = items.every(item => item.group === 'yoon') ? YOON_VOWELS : VOWELS;
  const wide = vowels === YOON_VOWELS;

  return (
    <ol className="nb-table" data-layout={layout} aria-label={label} style={{ '--cols': vowels.length } as React.CSSProperties}>
      {rowsOf(items, vowels).flat().map((kana, i) => {
        if (!kana) {
          return (
            <li key={`empty-${i}`} aria-hidden="true">
              <span className="nb-cell"><span className="nb-square" /><span className="nb-reading" /></span>
            </li>
          );
        }
        const mark = marks[kana.id];
        const state: KanaState = mark?.state ?? 'new';
        const name = t.cell(kana.character, kana.romaji, t.states[state]);
        const title = mark && mark.attempts > 0
          ? `${name} · ${t.record(Math.round((mark.correct / mark.attempts) * 100), mark.attempts)}`
          : name;
        const shared = { className: 'nb-cell', 'data-state': state, 'data-wide': wide || undefined, title, 'data-testid': `${testIdPrefix}-${kana.id}` };
        const inside: ReactNode = <KanaSquare kana={kana} mark={mark} />;
        return (
          <li key={kana.id}>
            {onPick ? (
              <button type="button" {...shared} aria-label={name} aria-current={kana.id === currentId || undefined} onClick={() => onPick(kana)}>
                {inside}
              </button>
            ) : (
              <span {...shared} data-current={kana.id === currentId || undefined}>{inside}</span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

const LEGEND: KanaState[] = ['new', 'learning', 'weak', 'mastered'];

/** What the squares mean, each with a little one drawn beside its name. */
export function KanaLegend({ sample }: { sample: KanaItem }) {
  const t = useStrings().notebook.table;
  return (
    <ul className="nb-legend" aria-label={t.legend}>
      {LEGEND.map(state => (
        <li key={state}>
          {state === 'mastered' ? <Stamp className="w-7 h-auto" /> : (
            <span className="nb-cell" data-state={state} data-wide={[...sample.character].length > 1 || undefined} aria-hidden="true">
              <KanaSquare kana={sample} mark={{ state, attempts: 0, correct: 0 }} margin={false} />
            </span>
          )}
          {t.states[state]}
        </li>
      ))}
    </ul>
  );
}
