import type { CSSProperties } from 'react';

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
