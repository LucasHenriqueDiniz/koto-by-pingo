import { useEffect, useRef } from 'react';
import { useStrings } from '../../contexts/LocaleContext';
import type { BuildQuestion } from '../../types/path';

/** Whether the pieces, in this order, are the sentence. */
export const isBuilt = ({ pieces, also = [] }: BuildQuestion, chosen: string[]) => [pieces, ...also].some(order => order.length === chosen.length && order.every((piece, i) => piece === chosen[i]));

interface BuildSentenceProps {
  /** Every piece of the question, in the order they lie on the desk. */
  pieces: string[];
  /** Indexes into `pieces`, in the order of the sentence. */
  chosen: number[];
  onChange: (chosen: number[]) => void;
  /** Once checked, the pieces stay where they are. */
  outcome: 'correct' | 'wrong' | null;
}

/** The pieces of a sentence, to tap in order. A tap on one already in the sentence gives it back. */
export function BuildSentence({ pieces, chosen, onChange, outcome }: BuildSentenceProps) {
  const t = useStrings().path.quiz;
  const buttons = useRef(new Map<number, HTMLButtonElement>());
  const moved = useRef<number | null>(null);

  // A piece changes places, and the keyboard goes with it.
  useEffect(() => {
    if (moved.current !== null) buttons.current.get(moved.current)?.focus({ preventScroll: true });
    moved.current = null;
  }, [chosen]);

  const piece = (i: number, next: () => number[]) => (
    <button
      key={i}
      ref={node => { if (node) buttons.current.set(i, node); }}
      type="button"
      lang="ja"
      className="pg-btn font-japanese text-[20px]!"
      disabled={outcome !== null}
      onClick={() => { moved.current = i; onChange(next()); }}
      data-testid="build-piece"
    >
      {pieces[i]}
    </button>
  );

  return (
    <div className="grid gap-4">
      <div role="group" aria-label={t.sentence} className="pl-build-line" data-mark={outcome ?? undefined} data-testid="build-line">
        {chosen.map(i => piece(i, () => chosen.filter(other => other !== i)))}
      </div>
      <div role="group" aria-label={t.pieces} className="flex flex-wrap gap-2 min-h-[54px]" data-testid="build-pieces">
        {pieces.map((_, i) => !chosen.includes(i) && piece(i, () => [...chosen, i]))}
      </div>
    </div>
  );
}
