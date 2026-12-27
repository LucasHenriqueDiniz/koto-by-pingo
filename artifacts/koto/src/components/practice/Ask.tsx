import type { CSSProperties, ReactNode } from 'react';
import type { AnswerOutcome } from './AnswerBar';

/** Japanese text on squared paper: a square for each character, as wide as the place it is in. */
export function Squares({ text, ...props }: { text: string; 'data-testid'?: string }) {
  const characters = Array.from(text);
  return (
    <>
      <span lang="ja" className="sr-only">{text}</span>
      <span lang="ja" key={text} aria-hidden="true" className="nb-squares" style={{ '--n': characters.length } as CSSProperties} data-testid={props['data-testid']}>
        {characters.map((character, i) => (
          <span key={i}><b>{character}</b></span>
        ))}
      </span>
    </>
  );
}

interface AskProps {
  /** What is asked, in Japanese. */
  text: string;
  /** Under the squares before the answer; a question mark without one. */
  note?: ReactNode;
  /** Under the squares after it: the reading, the meaning. The answer bar says it aloud. */
  answer: ReactNode;
  outcome: AnswerOutcome | null;
  /** The answers to pick from, or the field to write it in. */
  children: ReactNode;
  'data-testid'?: string;
}

/**
 * A question of a drill: a square of the kana table with its reading still to fill in, and beside it,
 * from 768px, the answers. A long word takes the line above them.
 */
export function Ask({ text, note, answer, outcome, children, ...props }: AskProps) {
  const count = Array.from(text).length;
  return (
    <div className="nb-ask" data-long={count > 2 || undefined}>
      <AskSheet count={count} outcome={outcome} note={note} answer={answer}>
        <Squares text={text} data-testid={props['data-testid']} />
      </AskSheet>
      <div className="grid min-w-0">{children}</div>
    </div>
  );
}

interface AskSheetProps extends Pick<AskProps, 'note' | 'answer' | 'outcome' | 'children'> {
  /** How many squares stand side by side. */
  count: number;
}

/** The sheet itself: whatever is in the square, and the band under it. */
export function AskSheet({ count, note, answer, outcome, children }: AskSheetProps) {
  return (
    <div className="nb-ask-sheet" data-count={count} data-mark={outcome ?? undefined} style={{ '--n': count } as CSSProperties}>
      {children}
      <p className="nb-ask-band" aria-hidden="true">{outcome ? answer : note ?? '?'}</p>
    </div>
  );
}
