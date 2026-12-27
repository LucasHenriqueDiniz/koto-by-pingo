import { useState } from 'react';
import { KanaStudy } from '../notebook/KanaStudy';
import { MaterialIcon } from '../ui/MaterialIcon';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { KanaStrokeViewer } from './KanaStrokeViewer';
import { useStrings } from '../../contexts/LocaleContext';
import type { KanaMarks } from '../../hooks/useKanaMarks';
import type { KanaItem } from '../../types/kana';

interface KanaDialogProps {
  /** The kana open; null closes it. */
  kana: KanaItem | null;
  onClose: () => void;
  /** Called when the kana was written, so the page reads the progress again. */
  onWritten: () => void;
  /** How well each kana is known. */
  marks: KanaMarks;
}

/** A kana picked from a chart: hear it, write it, its mnemonic and a word, and its strokes one by one. */
export function KanaDialog({ kana, onClose, onWritten, marks }: KanaDialogProps) {
  const t = useStrings().kana.learn;
  const table = useStrings().notebook.table;
  const mark = kana && marks[kana.id];
  const [strokes, setStrokes] = useState(false);
  return (
    <Dialog open={!!kana} onOpenChange={open => { if (!open) { setStrokes(false); onClose(); } }}>
      <DialogContent className="k-dialog sc-paper max-w-md gap-1" data-testid="kana-dialog">
        <DialogHeader className="pr-12 text-left space-y-0">
          <DialogTitle className="flex items-baseline gap-2.5 text-[17px]">
            <span lang="ja" className="font-japanese text-[34px] leading-none">{kana?.character}</span>
            {kana && t.romaji(kana.romaji)}
          </DialogTitle>
          <DialogDescription className="sr-only">{t.strokeHint}</DialogDescription>
        </DialogHeader>
        {mark && (
          <p className="text-[15px] text-(--color-text-secondary)" data-testid="kana-dialog-record">
            {table.states[mark.state]}
            {mark.attempts > 0 && ` · ${table.record(Math.round((mark.correct / mark.attempts) * 100), mark.attempts)}`}
          </p>
        )}
        {kana && <KanaStudy key={kana.id} kana={kana} onWritten={onWritten} />}
        {kana && (
          <div>
            <button type="button" className="pg-link cursor-pointer" aria-expanded={strokes} onClick={() => setStrokes(open => !open)} data-testid="kana-dialog-strokes">
              {t.strokeOrder}
              <MaterialIcon name="expand_more" size={22} className={`transition-transform ${strokes ? 'rotate-180' : ''}`} />
            </button>
            {strokes && <KanaStrokeViewer character={kana.character} />}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
