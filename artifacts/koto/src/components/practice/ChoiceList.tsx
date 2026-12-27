import { useEffect, type ReactNode } from 'react';
import { MaterialIcon } from '../ui/MaterialIcon';
import { useStrings } from '../../contexts/LocaleContext';

export interface Choice {
  id: string;
  label: ReactNode;
  /** `lang="ja"` for Japanese text, so it gets the Japanese font and a correct reading. */
  lang?: string;
  'data-testid'?: string;
}

type Mark = 'correct' | 'wrong' | 'faded';

interface ChoiceListProps {
  /** The question over the options ("Qual é a leitura?"). */
  legend: ReactNode;
  choices: Choice[];
  /** The option picked, or `null` before the answer. Picking answers at once: drills move fast. */
  selectedId: string | null;
  /** The right option, marked green once one is picked; leave it out where nothing is shown (a test). */
  correctId?: string;
  onPick: (id: string) => void;
  /** `row`: a key and a line of text, as on the family's questions. `tile`: a big character. */
  variant?: 'row' | 'tile';
  /** Grid columns from 640px; one column below it for rows, two for tiles. */
  columns?: 1 | 2 | 4;
  /** Short answers (romaji): two columns on a phone too, so all four fit above the bar. */
  compact?: boolean;
  /** A class for each option's text, e.g. `font-japanese text-3xl`. */
  bodyClassName?: string;
}

const KEYS = ['A', 'B', 'C', 'D', 'E', 'F'];

function markOf(id: string, selectedId: string | null, correctId: string | undefined): Mark | undefined {
  if (selectedId === null || correctId === undefined) return undefined;
  if (id === correctId) return 'correct';
  return id === selectedId ? 'wrong' : 'faded';
}

/**
 * The options of a question in the family's look (`.pg-option`): a letter key, the text, and a tick
 * or a cross after the answer. On a keyboard, A to D (or 1 to 4) pick an option.
 */
export function ChoiceList({
  legend,
  choices,
  selectedId,
  correctId,
  onPick,
  variant = 'row',
  columns = 2,
  bodyClassName = '',
  compact = false,
}: ChoiceListProps) {
  const t = useStrings().practice;
  const answered = selectedId !== null;

  useEffect(() => {
    if (answered) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target instanceof HTMLElement ? event.target : null;
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;
      const key = event.key.toUpperCase();
      const index = /^[1-9]$/.test(key) ? Number(key) - 1 : KEYS.indexOf(key);
      const choice = index >= 0 ? choices[index] : undefined;
      if (!choice) return;
      event.preventDefault();
      onPick(choice.id);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [answered, choices, onPick]);

  const grid =
    variant === 'tile'
      ? columns === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-2'
      : compact
        ? columns === 4 ? 'grid-cols-2 lg:grid-cols-4' : 'grid-cols-2'
        : columns === 1 ? 'grid-cols-1' : columns === 4 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2';

  return (
    <div className="pg-options" role="group" aria-label={typeof legend === 'string' ? legend : undefined}>
      <p className="pg-options-legend">
        <span>{legend}</span>
        {/* On a short phone the last options may be under the answer bar: this says how far they go. */}
        {!answered && choices.length > 1 && <span aria-hidden="true" className="pg-options-range">A–{KEYS[choices.length - 1]}</span>}
        {!answered && choices.length > 1 && (
          <span aria-hidden="true" className="pg-keys-hint">
            <kbd>A</kbd>–<kbd>{KEYS[choices.length - 1]}</kbd> {t.keysPick}
          </span>
        )}
      </p>
      <div className={`grid gap-x-3 gap-y-2 ${grid}`} data-compact={(compact && variant !== 'tile') || undefined}>
        {choices.map((choice, i) => {
          const mark = markOf(choice.id, selectedId, correctId);
          return (
            <button
              key={choice.id}
              type="button"
              className="pg-option"
              data-variant={variant === 'tile' ? 'tile' : undefined}
              data-mark={mark}
              disabled={answered}
              aria-pressed={choice.id === selectedId}
              onClick={() => onPick(choice.id)}
              data-testid={choice['data-testid']}
            >
              <span className="pg-option-key" aria-hidden="true">{KEYS[i]}</span>
              <span lang={choice.lang} className={`pg-option-body ${choice.lang === 'ja' ? 'font-japanese' : ''} ${bodyClassName}`}>
                {choice.label}
              </span>
              <span aria-hidden="true" className="pg-option-status">
                <MaterialIcon name={mark === 'wrong' ? 'close' : 'check'} size={18} weight={700} />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
