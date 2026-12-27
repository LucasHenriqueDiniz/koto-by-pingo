import type { ReactNode } from 'react';

interface FlipCardProps {
  flipped: boolean;
  /** A tap on the card. The answer bar has a button for the same, so the card itself is not one. */
  onFlip: () => void;
  front: ReactNode;
  /** At the foot of the front: that a tap turns it. */
  hint: string;
  back: ReactNode;
  'data-testid': string;
}

/** A study card on top of its pile: the question on the front and the answer on the ruled back. */
export function FlipCard({ flipped, onFlip, front, hint, back, ...props }: FlipCardProps) {
  return (
    <div className="nb-flip" onClick={onFlip} data-testid={props['data-testid']}>
      <div className="nb-flip-card" data-flipped={flipped || undefined}>
        <div className="nb-flip-face" aria-hidden={flipped}>
          {front}
          <p className="nb-flip-hint">{hint}</p>
        </div>
        <div className="nb-flip-face nb-flip-back" aria-hidden={!flipped}>{back}</div>
      </div>
    </div>
  );
}
