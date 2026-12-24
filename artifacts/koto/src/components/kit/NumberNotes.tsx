import type { Figure } from '@/components/ui/Figures';
import { Sheet, type Tint } from './Paper';

const TINTS: Tint[] = ['sky', 'leaf', 'sun', 'blossom'];

/** A few numbers, a note of coloured paper for each: the value large, and what it counts. */
export function NumberNotes({ items, label }: { items: (Figure & { note?: string })[]; label?: string }) {
  return (
    <dl className="k-numbers" aria-label={label} data-count={items.length}>
      {items.map((item, i) => (
        <Sheet key={item.label} tint={TINTS[i % TINTS.length]}>
          <dt>{item.label}{item.note && <span>{item.note}</span>}</dt>
          <dd data-testid={item.testId}><strong className="pn">{item.value}</strong>{item.total !== undefined && `/${item.total}`}</dd>
        </Sheet>
      ))}
    </dl>
  );
}
