import { useState } from 'react';
import { MaterialIcon } from '../ui/MaterialIcon';
import { Stamp } from './Stamp';
import { tiltOf } from './KanaTable';
import { KANA_MNEMONICS } from '../../data/path/mnemonics';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import { useSpeak } from '../../hooks/useSpeak';
import { meaningIn } from '../../strings/locale';
import type { KanaMarks } from '../../hooks/useKanaMarks';
import type { KanaItem } from '../../types/kana';

interface MnemonicListProps {
  /** The kana with a mnemonic, in the step's order. */
  items: KanaItem[];
  marks: KanaMarks;
  onStrokes: (kana: KanaItem) => void;
  onWrite: (kana: KanaItem) => void;
}

/** Every mnemonic of the step on one page, to read again before practising: all of them, or only the kana missed most. */
export function MnemonicList({ items, marks, onStrokes, onWrite }: MnemonicListProps) {
  const strings = useStrings();
  const t = strings.notebook.mnemonics;
  const states = strings.notebook.table;
  const step = strings.path.step;
  const { locale } = useLocale();
  const speak = useSpeak();
  const [onlyReview, setOnlyReview] = useState(false);

  const toReview = items.filter(item => {
    const mark = marks[item.id];
    return mark?.state === 'weak' || (mark?.state === 'learning' && mark.attempts > mark.correct);
  });
  const shown = onlyReview ? toReview : items;

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap gap-2">
        <button type="button" className="pg-chip" aria-pressed={!onlyReview} onClick={() => setOnlyReview(false)}>
          {t.all} ({items.length})
        </button>
        <button type="button" className="pg-chip" aria-pressed={onlyReview} onClick={() => setOnlyReview(true)} data-testid="mnemonics-review">
          {t.review} ({toReview.length})
        </button>
      </div>
      {shown.length === 0 ? (
        <p className="text-(--color-text-secondary)">{t.reviewEmpty}</p>
      ) : (
        <ul className="pg-ruled lg:columns-2 lg:gap-14">
          {shown.map(item => {
            const mark = marks[item.id];
            const example = item.examples?.[0];
            return (
              <li key={item.id} className="grid grid-cols-[60px_minmax(0,1fr)] gap-x-4 py-4 break-inside-avoid" data-testid={`path-kana-${item.id}`}>
                <div className="relative grid justify-items-center content-start gap-1">
                  <span lang="ja" className="font-japanese text-[46px] leading-none">{item.character}</span>
                  <span className="font-hand text-[19px] leading-none text-pg-red-ink">{item.romaji}</span>
                  {mark?.state === 'mastered' && <Stamp tilt={tiltOf(item.character)} className="absolute -right-1 top-6 w-8 h-auto" />}
                </div>
                <div className="min-w-0">
                  <p className="leading-relaxed">{KANA_MNEMONICS[item.id]}</p>
                  {example && (
                    <p className="mt-1 text-[15px] text-(--color-text-secondary)">
                      {step.example}: <span lang="ja" className="font-japanese text-[17px] text-foreground">{example.word}</span> ({example.reading}, {meaningIn(example, locale)})
                    </p>
                  )}
                  {mark && mark.attempts > 0 && (
                    <p className="text-[15px] text-(--color-text-secondary)">
                      {states.record(Math.round((mark.correct / mark.attempts) * 100), mark.attempts)}
                    </p>
                  )}
                  <div className="-ml-2.5 flex flex-wrap items-center">
                    <button type="button" className="pg-key" onClick={() => speak(item.character, 0.85)} aria-label={step.listen(item.character)} title={step.listen(item.character)}>
                      <MaterialIcon name="volume_up" size={22} />
                    </button>
                    <button type="button" className="pg-key" onClick={() => onWrite(item)} aria-label={t.write(item.character)} title={t.write(item.character)}>
                      <MaterialIcon name="edit" size={21} />
                    </button>
                    <button type="button" className="pg-link px-2 text-[15px]" onClick={() => onStrokes(item)}>
                      {step.strokes}
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
