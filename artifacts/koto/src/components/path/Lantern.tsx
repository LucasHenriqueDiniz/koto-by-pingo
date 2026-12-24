import type { ReactNode } from 'react';
import { Art } from '@/components/scene/Art';

interface LanternProps {
  /** The name of the place in scripts/art: each has a lantern of its own. */
  place: string;
  on: boolean;
  /** What is written on it. */
  children: ReactNode;
}

/** The lantern of a step. The one that is out lights up under the pointer or the keyboard's focus. */
export function Lantern({ place, on, children }: LanternProps) {
  return (
    <span className="jr-object" data-object={place}>
      <Art name={`step-${place}-${on ? 'on' : 'off'}`} />
      {!on && <Art name={`step-${place}-on`} className="jr-light" />}
      <span className="jr-glyph">{children}</span>
    </span>
  );
}
