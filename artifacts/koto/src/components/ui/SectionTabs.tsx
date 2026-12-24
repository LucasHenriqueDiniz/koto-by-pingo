import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'wouter';

export interface SectionTab {
  href: string;
  label: string;
  testId: string;
}

interface SectionTabsProps {
  tabs: SectionTab[];
  /** The name of the navigation, for a screen reader ("Seções de kana"). */
  label: string;
  testId?: string;
}

/**
 * A hub's sections under the page's header, as on pingoestudos.com (`.pg-dashnav`): tabs from
 * 1024px, a row of chips that scrolls sideways on a phone. The current one is the tab whose path
 * is the page's own.
 */
export function SectionTabs({ tabs, label, testId }: SectionTabsProps) {
  const [location] = useLocation();
  const list = useRef<HTMLUListElement>(null);

  // On a phone the row is wider than the screen: the current tab may be past its edge.
  useEffect(() => {
    const current = list.current?.querySelector<HTMLElement>('[aria-current]');
    if (list.current && current) list.current.scrollLeft = current.offsetLeft - (list.current.clientWidth - current.offsetWidth) / 2;
  }, [location]);

  return (
    <nav className="pg-dashnav" aria-label={label} data-testid={testId}>
      <ul ref={list} className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10">
        {tabs.map(tab => (
          <li key={tab.href}>
            <Link href={tab.href} aria-current={location === tab.href ? 'page' : undefined} data-testid={tab.testId}>
              {tab.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
