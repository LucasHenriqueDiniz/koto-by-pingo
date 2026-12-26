import { useEffect, useRef, type ReactNode } from 'react';

interface HeaderMenuProps {
  /** What it opens from, as `shell.css` draws it: the area's tag, or one of the pages in the middle of the bar. */
  kind: 'area' | 'page';
  summary: ReactNode;
  /** One of its links is the page on the screen. */
  current?: boolean;
  testId: string;
  /** The `<li>`s. */
  children: ReactNode;
}

/**
 * A menu of the bar on top (family/shell.css). A `<details>`, so it opens before the script and its links are always in
 * the HTML; the script closes it: on Esc, on a press outside, when the focus leaves and when a link is chosen.
 */
export function HeaderMenu({ kind, summary, current = false, testId, children }: HeaderMenuProps) {
  const box = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const close = (event: Event) => {
      const details = box.current;
      if (!details?.open) return;
      if (event instanceof KeyboardEvent) {
        if (event.key !== 'Escape') return;
        details.querySelector('summary')?.focus();
      } else if (details.contains(event.target as Node)) return;
      details.open = false;
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('focusin', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('focusin', close);
      document.removeEventListener('keydown', close);
    };
  }, []);

  return (
    <details className="pg-switch" data-kind={kind} ref={box} data-testid={testId}>
      <summary aria-current={current || undefined}>{summary}</summary>
      <ul
        className="pg-switch-menu"
        onClick={event => {
          if (box.current && (event.target as Element).closest('a')) box.current.open = false;
        }}
      >
        {children}
      </ul>
    </details>
  );
}
