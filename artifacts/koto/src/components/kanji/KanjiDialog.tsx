import { useCallback, useRef, useState } from 'react';
import { Link } from 'wouter';
import { KanaStrokeViewer } from '../kana/KanaStrokeViewer';
import { WritingBoard, type WritingBoardHandle } from '../notebook/WritingBoard';
import type { StrokeMiss } from '../notebook/strokeMatch';
import { MaterialIcon } from '../ui/MaterialIcon';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import { useSpeak } from '../../hooks/useSpeak';
import { useStrokes } from '../../hooks/useStrokes';
import { exampleOf } from '../../data/kanjiExamples';
import { meaningIn } from '../../strings/locale';
import type { KanjiItem } from '../../types/kanji';

/** A kanji picked from a table: write it over the model, its readings, a word that has it, and its strokes one by one. */
export function KanjiDialog({ kanji, onClose }: { kanji: KanjiItem | null; onClose: () => void }) {
  const t = useStrings().kanji.learn;
  const { locale } = useLocale();
  return (
    <Dialog open={!!kanji} onOpenChange={open => { if (!open) onClose(); }}>
      <DialogContent className="max-w-md gap-1" data-testid="kanji-dialog">
        <DialogHeader className="pr-12 text-left space-y-0">
          <DialogTitle className="flex items-baseline gap-2.5 text-[19px]">
            <span lang="ja" className="font-japanese text-[34px] leading-none">{kanji?.character}</span>
            {kanji && meaningIn(kanji, locale)}
          </DialogTitle>
          <DialogDescription className="text-[15px]">
            {kanji ? (
              <>
                on: <span lang="ja" className="font-japanese text-foreground">{kanji.onyomi.join(', ') || '—'}</span> · kun: <span lang="ja" className="font-japanese text-foreground">{kanji.kunyomi.join(', ') || '—'}</span>
              </>
            ) : t.strokeOrderHint}
          </DialogDescription>
        </DialogHeader>
        {kanji && <KanjiStudy key={kanji.id} kanji={kanji} />}
      </DialogContent>
    </Dialog>
  );
}

function KanjiStudy({ kanji }: { kanji: KanjiItem }) {
  const strings = useStrings();
  const t = strings.kanji.learn;
  const nb = strings.notebook.board;
  const { locale } = useLocale();
  const speak = useSpeak();
  const { glyphs } = useStrokes(kanji.character);
  const total = glyphs.flat().length;
  const board = useRef<WritingBoardHandle>(null);
  const [done, setDone] = useState(0);
  const [said, setSaid] = useState<{ text: string; tone?: 'right' | 'wrong' }>({ text: nb.start });
  const [round, setRound] = useState(0);
  const [strokes, setStrokes] = useState(false);
  const example = exampleOf(kanji);
  const written = total > 0 && done >= total;

  const handleProgress = useCallback((stroke: number, all: number) => {
    setDone(stroke);
    setSaid(stroke < all ? { text: nb.next(stroke + 1), tone: 'right' } : { text: nb.labelDone(kanji.character), tone: 'right' });
  }, [nb, kanji.character]);

  const clear = () => {
    setDone(0);
    setSaid({ text: nb.start });
    setRound(n => n + 1);
  };

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-3">
      <div>
        <p className="nb-said" role="status" data-tone={said.tone}>{said.text}</p>
        <div className="nb-board">
          <WritingBoard
            key={round}
            ref={board}
            text={kanji.character}
            glyphs={glyphs}
            mark="circle"
            label={(stroke, all) => (all > 0 && stroke >= all ? nb.labelDone(kanji.character) : nb.label(kanji.character, stroke + 1, all))}
            onProgress={handleProgress}
            onMiss={(miss: StrokeMiss) => setSaid({ text: nb.misses[miss], tone: 'wrong' })}
          />
          <div className="nb-tray">
            <span>{total === 0 ? '' : written ? nb.strokes(total) : nb.stroke(done + 1, total)}</span>
            <button type="button" onClick={() => board.current?.showStroke()} disabled={written || total === 0} aria-label={nb.show} title={nb.show}>
              <MaterialIcon name="play_arrow" size={24} />
            </button>
            <button type="button" onClick={clear} disabled={total === 0} aria-label={nb.clear} title={nb.clear}>
              <MaterialIcon name="ink_eraser" size={22} />
            </button>
          </div>
        </div>
      </div>

      {example && (
        <button type="button" className="nb-example" onClick={() => speak({ say: example.reading, written: example.japanese }, 0.85)} aria-label={strings.path.step.listen(example.japanese)}>
          <span lang="ja" className="font-japanese">{example.japanese}</span>
          <span>
            <strong>{meaningIn(example, locale)}</strong>
            <span lang="ja" className="font-japanese">{example.reading}</span>
          </span>
          <MaterialIcon name="volume_up" size={22} className="text-pg-red-ink" />
        </button>
      )}

      <Link href="/kanji/treinar" className="pg-btn">{t.practiceThis}</Link>

      <div>
        <button type="button" className="pg-link cursor-pointer" aria-expanded={strokes} onClick={() => setStrokes(open => !open)} data-testid="kanji-dialog-strokes">
          {t.strokeOrder}
          <MaterialIcon name="expand_more" size={22} className={`transition-transform ${strokes ? 'rotate-180' : ''}`} />
        </button>
        {strokes && <KanaStrokeViewer character={kanji.character} />}
      </div>
    </div>
  );
}
