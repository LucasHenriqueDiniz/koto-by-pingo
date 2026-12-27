import type { CSSProperties } from 'react';
import { preload } from 'react-dom';

interface ArtProps {
  /** A picture of public/art, without the extension: it has a version for the night, `<name>-night`. */
  name: string;
  className?: string;
  style?: CSSProperties;
}

/** A drawing of the scenery (scripts/art), as a background: it never delays the page and says nothing to a reader. */
export function Art({ name, className = '', style }: ArtProps) {
  return <span aria-hidden="true" className={`art ${className}`} style={{ ...artOf(name), ...style }} />;
}

/** The two files of a drawing, for an element that has the drawing as its own background (`.art`). */
export const artOf = (name: string) => ({ '--day': `url(/art/${name}.svg)`, '--night': `url(/art/${name}-night.svg)` }) as CSSProperties;

/**
 * For the page written at build time: asks for the drawings of its first screen before the scripts. Only by day, as the
 * theme is not known there; at night they are fetched a moment later, as any other.
 */
export function askFirst(names: string[], media?: string) {
  if (typeof window !== 'undefined') return;
  for (const name of names) preload(`/art/${name}.svg`, { as: 'image', fetchPriority: 'high', media });
}
