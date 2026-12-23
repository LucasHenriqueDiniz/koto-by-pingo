import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type Ref } from 'react';
import { Link } from 'wouter';
import { KanaTable } from '@/components/notebook/KanaTable';
import { WritingBoard } from '@/components/notebook/WritingBoard';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { useStrings } from '@/contexts/LocaleContext';
import type { KanaMarks } from '@/hooks/useKanaMarks';
import type { KanaItem } from '@/types/kana';
import { Art } from './Art';
import type { SceneIdea } from './useSceneIdea';
import type { Writing } from './useWriting';

export type Mood = Writing['mood'];

interface StageProps {
  idea: SceneIdea;
  /** The page's h1, written on the sky or on the wall. */
  title: string;
  mood: Mood;
  /** What Pingo says. */
  said: string;
  pingoAlt: string;
  board: ReactNode;
  book: ReactNode;
  ref?: Ref<HTMLElement>;
}

/**
 * The first screen as a scene (stage.css): Pingo in the middle, the board where a kana is written on one side and
 * the notebook it goes to on the other. Idea 1 is outdoors, under the mountain; idea 2 is Pingo's desk.
 */
export function Stage({ idea, title, mood, said, pingoAlt, board, book, ref }: StageProps) {
  return (
    <section ref={ref} className="st" data-idea={idea} data-mood={mood}>
      <div className="st-back" aria-hidden="true">{idea === 1 ? <Landscape /> : <Room />}</div>
      <div className="st-set">
        <h1 className="st-title pn">{title}</h1>
        <Pingo mood={mood} alt={pingoAlt} />
        {idea === 2 && <Desk />}
        <p role="status" className="st-say"><span key={said}>{said}</span></p>
        <div className="st-board">
          {idea === 1 && <Art name="home-roof" className="st-roof" />}
          {board}
        </div>
        <div className="st-book">{book}</div>
      </div>
    </section>
  );
}

function Landscape() {
  return (
    <>
      <Art name="home-clouds" className="st-clouds" />
      <Art name="home-mountain" className="st-mountain" />
      <Art name="home-hills" className="st-hills" />
      <Art name="home-water" className="st-water" />
      <Art name="home-bank" className="st-bank" />
      <Art name="home-pine" className="st-pine" />
    </>
  );
}

const Room = () => <Art name="desk-room" className="st-room" />;

/** In front of Pingo: the wood, the open notebook and what is around it. */
function Desk() {
  return (
    <div className="st-desk" aria-hidden="true">
      <Art name="desk-wood" className="st-wood" />
      <Art name="desk-tea" className="st-tea" />
      <Art name="desk-dango" className="st-dango" />
      <Art name="desk-ink" className="st-inkpad" />
      <Art name="desk-stamp" className="st-stamp" />
      <Art name="desk-pencil" className="st-pencil" />
      <Art name="desk-eraser" className="st-eraser" />
      <Art name="desk-book" className="st-cover" />
    </div>
  );
}

const PETALS = 14;

/** Pingo waits with open wings, and jumps under a rain of petals when a kana is done. */
function Pingo({ mood, alt }: { mood: Mood; alt: string }) {
  return (
    <div className="st-pingo">
      <span className="st-shadow" aria-hidden="true" />
      <img className="st-pose st-pose-calm" src="/pingo-happy-720.webp" srcSet="/pingo-happy-360.webp 322w, /pingo-happy-720.webp 643w" sizes="(min-width: 1180px) 27vw, 150px" width={643} height={720} alt={alt} fetchPriority="high" />
      {mood === 'party' && (
        <>
          <img className="st-pose st-pose-party" src="/pingo-jump-720.webp" srcSet="/pingo-jump-400.webp 400w, /pingo-jump-720.webp 720w" sizes="(min-width: 1180px) 27vw, 150px" width={720} height={891} alt="" />
          <span className="st-petals" aria-hidden="true">{Array.from({ length: PETALS }, (_, i) => <i key={i} style={{ '--i': i } as CSSProperties} />)}</span>
        </>
      )}
    </div>
  );
}

/** The board with a kana to write; when it is done, the way to the next one takes the place of the tools. */
export function KanaBoard({ writing, after }: { writing: Writing; /** After the last kana of a row: where to go instead of the next kana. */ after?: ReactNode }) {
  const strings = useStrings();
  const board = strings.notebook.board;
  const { kana, next, glyphs, finished, progress, handle, start, speak } = writing;
  const total = glyphs.flat().length;
  const go = useRef<HTMLDivElement>(null);

  // The board has nothing more to do: whoever is on it with the keyboard goes on to the button that took its place.
  useEffect(() => {
    if (finished && document.activeElement?.closest('.st-board')) go.current?.querySelector<HTMLElement>('a, button')?.focus({ preventScroll: true });
  }, [finished]);

  return (
    <>
      <WritingBoard
        key={kana.id}
        ref={handle}
        text={kana.character}
        glyphs={glyphs}
        mark="flower"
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

/** The learner's notebook: every kana on its square, in pencil until it is written. A tap puts one on the board. */
export function KanaBook({ items, marks, writing, title, count, children }: KanaBookProps) {
  const t = useStrings().landing.stage;
  const [whole, setWhole] = useState(false);
  const calling = (writing.finished && writing.next) || writing.kana;
  const rows = [...new Set(items.map(item => item.row))];
  const shown = Math.max(ROWS_ON_PHONE, rows.indexOf(calling.row) + 1);
  return (
    <>
      <div className="st-book-head">
        <h2 className="pn">{title}</h2>
        <p>{count}</p>
      </div>
      <div className="st-fold" data-whole={whole || shown >= rows.length || undefined} style={{ '--rows': shown } as CSSProperties}>
        <div>
          <KanaTable items={items} marks={marks} currentId={calling.id} onPick={writing.start} layout="side" label={title} testIdPrefix="book" />
        </div>
        <button type="button" onClick={() => setWhole(true)}>
          {t.whole}
          <MaterialIcon name="expand_more" size={24} />
        </button>
      </div>
      {children}
    </>
  );
}

/** The two drawings of the scene under review (`?ideia=2`); the one not chosen goes away, and this with it. */
export function SceneIdeas({ idea, path }: { idea: SceneIdea; path: string }) {
  const t = useStrings().landing.stage.ideas;
  return (
    <nav className="st-ideas" aria-label={t.label}>
      <span aria-hidden="true">{t.label}</span>
      {([1, 2] as const).map(n => (
        <Link key={n} href={n === 1 ? path : `${path}?ideia=${n}`} replace aria-current={idea === n ? 'true' : undefined}>{t[n]}</Link>
      ))}
    </nav>
  );
}
