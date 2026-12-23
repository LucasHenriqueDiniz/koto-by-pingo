import type { ReactNode } from 'react';

/**
 * What a block of a page lies on: the desk (wood), the papered wall, the indigo cloth, the tatami floor or the light
 * cloth with cherry blossoms. The names are the material's place in the standard, not its colour (styles/kit.css).
 */
export type Material = 'wood' | 'wall' | 'cloth' | 'floor' | 'print';

interface SurfaceProps {
  on: Material;
  /** The id of the heading that names the block; without it the block only holds others, each with its own. */
  labelledBy?: string;
  id?: string;
  /** The same material as the block above: no edge between the two. */
  flush?: boolean;
  /** The last block of the page: it goes down to the footer. */
  last?: boolean;
  className?: string;
  children: ReactNode;
}

/** A block of the page, across the whole window, with its content in the page's column. */
export function Surface({ on, labelledBy, id, flush, last, className = '', children }: SurfaceProps) {
  const Tag = labelledBy ? 'section' : 'div';
  return (
    <Tag id={id} aria-labelledby={labelledBy} className={`k-on ${className}`} data-on={on} data-flush={flush || undefined} data-last={last || undefined}>
      <div className="k-in">{children}</div>
    </Tag>
  );
}

/** A block's title and what goes under it, straight on the material. */
export function Head({ id, title, children }: { id: string; title: ReactNode; children?: ReactNode }) {
  return (
    <div className="k-head">
      <h2 id={id} className="pn">{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}
