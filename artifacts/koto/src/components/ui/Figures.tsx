export interface Figure {
  value: string | number;
  /** "of how many". */
  total?: number;
  label: string;
  testId?: string;
}

/** Numbers in a line of the page, each with its name after it, in the notebook's hand. No boxes: they are read, not pressed. */
export function Figures({ items, className = '' }: { items: Figure[]; className?: string }) {
  return (
    <dl className={`flex flex-wrap gap-x-8 gap-y-1 ${className}`}>
      {items.map(item => (
        <div key={item.label} className="flex flex-row-reverse items-baseline gap-2">
          <dt className="text-(--color-text-secondary)">{item.label}</dt>
          <dd data-testid={item.testId}>
            <strong className="font-hand text-[29px] leading-none text-pg-red-ink tabular-nums">{item.value}</strong>
            {item.total !== undefined && <span className="text-(--color-text-secondary) tabular-nums">/{item.total}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
