import { useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { MaterialIcon } from '../ui/MaterialIcon';
import { useStrings } from '../../contexts/LocaleContext';
import { getKanaStatsMap, recordKanaAttempt } from '../../services/progress/progress.local';
import type { KanaItem } from '../../types/kana';
import { checkAnswer } from '../../utils/kana';
import { shuffle } from '../../utils/scoring';

const SHEET_SIZE = 10;
/** A sheet's own order for each kana, the same on every load: the first one is part of the prerendered page. */
const scatter = (kana: KanaItem) => (kana.character.codePointAt(0)! * 37) % 101;

/** Ten kana of the step, the least answered first, so sheet after sheet goes through them all. */
function nextSheet(items: KanaItem[], first: boolean): KanaItem[] {
  const stats = getKanaStatsMap();
  const mixed = first ? [...items].sort((a, b) => scatter(a) - scatter(b)) : shuffle(items);
  const picked = mixed.sort((a, b) => (stats[a.id]?.correct ?? 0) - (stats[b.id]?.correct ?? 0)).slice(0, SHEET_SIZE);
  return first ? picked.sort((a, b) => scatter(a) - scatter(b)) : shuffle(picked);
}

const RIGHT = 'M62 9C36 3 9 22 9 52c0 27 20 41 43 40 25-1 41-19 40-43C91 25 74 8 48 9';
const WRONG = 'M20 22 78 82';

interface ReadingSheetProps {
  items: KanaItem[];
  /** Called once the sheet is marked and its answers are stored. */
  onMarked: () => void;
}

/**
 * The step's reading sheet: the sound of ten kana, typed under each one and marked all at once in red pen, a
 * circle for right and a slash for wrong, as in a Japanese school. A filled square is an answer of the typing
 * mode; one left blank is not an answer.
 */
export function ReadingSheet({ items, onMarked }: ReadingSheetProps) {
  const t = useStrings().notebook.sheet;
  const [sheet, setSheet] = useState(() => nextSheet(items, true));
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [marked, setMarked] = useState(false);
  const [blank, setBlank] = useState(false);
  const list = useRef<HTMLOListElement>(null);

  const isRight = (kana: KanaItem) => checkAnswer(answers[kana.id] ?? '', kana);
  const right = useMemo(() => sheet.filter(isRight).length, [sheet, answers]);
  const field = (i: number) => list.current?.querySelectorAll('input')[i];

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (marked) {
      setSheet(nextSheet(items, false));
      setAnswers({});
      setMarked(false);
      window.setTimeout(() => field(0)?.focus());
      return;
    }
    const answered = sheet.filter(kana => answers[kana.id]?.trim());
    setBlank(answered.length === 0);
    if (answered.length === 0) return field(0)?.focus();
    for (const kana of answered) recordKanaAttempt(kana.id, isRight(kana), { mode: 'typing', group: kana.group });
    setMarked(true);
    onMarked();
  };

  /** Enter goes to the next square; on the last one it hands the sheet in. */
  const handleKeyDown = (event: KeyboardEvent, i: number) => {
    if (event.key !== 'Enter' || marked || i === sheet.length - 1) return;
    event.preventDefault();
    field(i + 1)?.focus();
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-5" noValidate data-testid="reading-sheet">
      <ol className="nb-sheet" ref={list}>
        {sheet.map((kana, i) => {
          const mark = marked ? (isRight(kana) ? 'right' : 'wrong') : undefined;
          return (
            <li key={kana.id} data-wide={kana.character.length > 1 || undefined} data-mark={mark} style={{ '--n': i } as React.CSSProperties}>
              <span className="nb-square"><span lang="ja" className="nb-glyph">{kana.character}</span></span>
              <input
                value={answers[kana.id] ?? ''}
                onChange={event => setAnswers(prev => ({ ...prev, [kana.id]: event.target.value }))}
                onKeyDown={event => handleKeyDown(event, i)}
                readOnly={marked}
                aria-label={mark === 'right' ? t.right(kana.character) : mark === 'wrong' ? t.wrong(kana.character, kana.romaji) : t.field(kana.character)}
                autoComplete="off"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                maxLength={5}
                enterKeyHint={i === sheet.length - 1 ? 'done' : 'next'}
              />
              {mark && (
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  <path className="nb-pen" pathLength={1} d={mark === 'right' ? RIGHT : WRONG} />
                </svg>
              )}
              {mark === 'wrong' && <em>{kana.romaji}</em>}
            </li>
          );
        })}
      </ol>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 min-h-[76px]">
        <button type="submit" className={`pg-btn ${marked ? '' : 'pg-btn-primary'}`} data-testid="reading-sheet-submit">
          {marked && <MaterialIcon name="replay" size={20} />}
          {marked ? t.again : t.submit}
        </button>
        {marked && <span className="nb-score" aria-hidden="true">{right}<small>/{sheet.length}</small></span>}
        <p role="status" className="flex-1 basis-60 leading-snug">
          {blank ? t.empty : marked ? `${right}/${sheet.length}. ${right === sheet.length ? t.perfect : t.corrected} ${t.counts}` : ''}
        </p>
      </div>
    </form>
  );
}
