import { Link, useLocation } from 'wouter';
import { useStrings } from '../../contexts/LocaleContext';
import type { Strings } from '../../strings';

interface SubNavTab {
  href: string;
  label: keyof Omit<Strings['kanji']['subNav'], 'label'>;
}

const TABS: SubNavTab[] = [
  { href: '/kanji', label: 'hub' },
  { href: '/kanji/aprender', label: 'learn' },
  { href: '/kanji/treinar', label: 'train' },
  { href: '/kanji/revisar', label: 'review' },
  { href: '/kanji/estatisticas', label: 'stats' },
  { href: '/kanji/configurar', label: 'settings' },
];

export function KanjiSubNav() {
  const [location] = useLocation();
  const subNav = useStrings().kanji.subNav;

  return (
    <nav
      className="flex gap-1 overflow-x-auto pb-1 mb-5 -mx-1 px-1"
      aria-label={subNav.label}
      data-testid="kanji-sub-nav"
    >
      {TABS.map(tab => {
        const active = location === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`flex-shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
              active ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:text-foreground'
            }`}
            data-testid={`kanji-subnav-${tab.href === '/kanji' ? 'hub' : tab.href.split('/').pop()}`}
          >
            {subNav[tab.label]}
          </Link>
        );
      })}
    </nav>
  );
}
