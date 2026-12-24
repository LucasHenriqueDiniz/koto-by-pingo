import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type Ref } from 'react';
import { LivePingo } from '@/components/kit/LivePingo';
import { KanaTable } from '@/components/notebook/KanaTable';
import { WritingBoard } from '@/components/notebook/WritingBoard';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { useStrings } from '@/contexts/LocaleContext';
import type { KanaMarks } from '@/hooks/useKanaMarks';
import type { KanaItem } from '@/types/kana';
import { Art } from './Art';
import type { Writing } from './useWriting';

interface StageProps {
  /** The page's h1, written on the wall. */
  title: string;
  /** What moves Pingo: without it he only looks around. */
  writing?: Pick<Writing, 'mood' | 'beat'>;
  /** What Pingo says. */
  said: string;
  pingoAlt: string;
  board: ReactNode;
  book: ReactNode;
  ref?: Ref<HTMLElement>;
}

/**
 * The first screen as a scene (stage.css): Pingo's desk under the window, with him sitting on it, the page where a kana
 * is written and the notebook it goes to.
 */
export function Stage({ title, writing, said, pingoAlt, board, book, ref }: StageProps) {
  return (
    <section ref={ref} className="st">
      <div className="st-wall" aria-hidden="true"><Art name="kit-window" className="st-window" /></div>
      <div className="st-set">
        <h1 className="st-title pn">{title}</h1>
        <div className="st-desk" aria-hidden="true">
          <Art name="desk-book" className="st-cover" />
          <Art name="desk-pencil" className="st-pencil" />
        </div>
        <LivePingo first className="st-pingo" mood={writing?.mood} beat={writing?.beat} alt={pingoAlt} sizes="(min-width: 1180px) 27vw, 170px" />
        <p role="status" className="st-say"><span key={said}>{said}</span></p>
        <div className="st-board">{board}</div>
        <div className="st-book">{book}</div>
      </div>
    </section>
  );
}

/** The board with a kana to write; when it is done, the way to the next one takes the place of the tools. */
export function KanaBoard({ writing, after }: { writing: Writing; /** After the last kana of a row: where to go instead of the next kana. */ after?: ReactNode }) {
  const strings = useStrings();
  const board = strings.notebook.board;
  const { kana, round, next, glyphs, finished, progress, handle, start, speak } = writing;
  const total = glyphs.flat().length;
  const go = useRef<HTMLDivElement>(null);

  // The board has nothing more to do: whoever is on it with the keyboard goes on to the button that took its place.
  useEffect(() => {
    if (finished && document.activeElement?.closest('.st-board')) go.current?.querySelector<HTMLElement>('a, button')?.focus({ preventScroll: true });
  }, [finished]);

  return (
    <>
      <WritingBoard
        key={round}
        ref={handle}
        text={kana.character}
        glyphs={glyphs}
        mark="stamp"
        label={(done, of) => (done >= of ? board.labelDone(kana.character) : board.label(kana.character, done + 1, of))}
        onProgress={writing.handleProgress}
        onMiss={writing.handleMiss}
        onFinish={writing.handleFinish}
      />
      {finished ? (
        <div className="st-go" ref={go}>
          {after || (next && (
            <button type="button" className="pg-btn pg-btn-primary pg-btn-block" onClick={() => start(next)} data-testid="stage-next">
              {strings.landing.stage.next(next.character)}
              <MaterialIcon name="arrow_forward" size={22} />
            </button>
          ))}
        </div>
      ) : (
        <div className="nb-tray">
          <button type="button" onClick={() => speak(kana.character, 0.85)} aria-label={strings.path.step.listen(kana.character)}>
            <MaterialIcon name="volume_up" size={24} />
            {kana.romaji}
          </button>
          <span>{board.stroke(Math.min(progress.done + 1, total || 1), total || 1)}</span>
          <button type="button" onClick={() => handle.current?.showStroke()} aria-label={board.show} title={board.show} data-testid="stage-show">
            <MaterialIcon name="play_arrow" size={26} />
          </button>
        </div>
      )}
    </>
  );
}

interface KanaBookProps {
  items: KanaItem[];
  marks: KanaMarks;
  writing: Writing;
  title: string;
  /** How far the notebook went, beside the title. */
  count: string;
  children?: ReactNode;
}

/** On a phone the notebook opens this many rows, or as many as reach the kana on the board. */
const ROWS_ON_PHONE = 3;

/** Out of the rows in sight, or brought into them by the browser to show what has the focus. */
const isBelow = (cell: Element, box: Element) => box.scrollTop > 0 || cell.getBoundingClientRect().bottom > box.getBoundingClientRect().bottom + 2;

/** The learner's notebook: every kana on its square, in pencil until it is written. A tap puts one on the board. */
export function KanaBook({ items, marks, writing, title, count, children }: KanaBookProps) {
  const t = useStrings().landing.stage;
  const [whole, setWhole] = useState(false);
  const fold = useRef<HTMLDivElement>(null);
  const calling = (writing.finished && writing.next) || writing.kana;
  const rows = [...new Set(items.map(item => item.row))];
  const shown = Math.max(ROWS_ON_PHONE, rows.indexOf(calling.row) + 1);
  /** This button goes away: whoever pressed it goes on from the first kana it brought. */
  const openRest = () => {
    const box = fold.current!;
    [...box.querySelectorAll('button')].find(cell => isBelow(cell, box))?.focus();
    setWhole(true);
  };
  return (
    <>
      <div className="st-book-head">
        <h2 className="pn">{title}</h2>
        <p>{count}</p>
      </div>
      <div className="st-fold" data-whole={whole || shown >= rows.length || undefined} style={{ '--rows': shown } as CSSProperties}>
        {/* The keyboard that goes past the last row in sight opens the rest. */}
        <div ref={fold} onFocus={event => { if (isBelow(event.target, event.currentTarget)) setWhole(true); }}>
          <KanaTable items={items} marks={marks} currentId={calling.id} onPick={writing.start} layout="side" label={title} testIdPrefix="book" />
        </div>
        <button type="button" onClick={openRest}>
          {t.whole}
          <MaterialIcon name="expand_more" size={24} />
        </button>
      </div>
      {children}
    </>
  );
}
