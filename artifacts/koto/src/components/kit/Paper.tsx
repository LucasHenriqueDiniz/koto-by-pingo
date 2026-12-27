import type { ComponentPropsWithRef, ElementType, ReactNode } from 'react';
import { Art } from '@/components/scene/Art';
import { MaterialIcon } from '@/components/ui/MaterialIcon';

export type Tint = 'sun' | 'leaf' | 'sky' | 'blossom';
export type TapeColour = 'red' | 'blue' | 'gold';

/** A strip of washi tape holding a paper: in the middle, or across a corner. */
export function Tape({ colour = 'red', at }: { colour?: TapeColour; at?: 'left' | 'right' }) {
  return <Art name={`tape-${colour}`} className="k-tape" {...(at && { 'data-at': at })} />;
}

type SheetProps<T extends ElementType> = {
  as?: T;
  /** White paper without it. */
  tint?: Tint;
  /** A school notebook's page, with rules and the red margin. */
  ruled?: boolean;
  tape?: TapeColour;
  className?: string;
  children: ReactNode;
} & Omit<ComponentPropsWithRef<T>, 'as' | 'children' | 'className'>;

/** A sheet of paper lying on something: where anything longer than a line is read. */
export function Sheet<T extends ElementType = 'div'>({ as, tint, ruled, tape, className = '', children, ...rest }: SheetProps<T>) {
  const Tag: ElementType = as ?? 'div';
  return (
    <Tag {...rest} className={`k-sheet sc-paper ${className}`} data-tint={tint} data-ruled={ruled || undefined}>
      {tape && <Tape colour={tape} />}
      {children}
    </Tag>
  );
}

/** The red notebook, open: where a tool of the page is, or a long list. */
export function Notebook<T extends ElementType = 'div'>({ as, className = '', children, ...rest }: Omit<SheetProps<T>, 'tint' | 'ruled' | 'tape'>) {
  const Tag: ElementType = as ?? 'div';
  return <Tag {...rest} className={`k-notebook sc-paper ${className}`}>{children}</Tag>;
}

/** A strip of paper that unfolds into its answer. */
export function Strip({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <details className="k-strip">
      <summary>
        {title}
        <MaterialIcon name="expand_more" size={26} />
      </summary>
      <p>{children}</p>
    </details>
  );
}
