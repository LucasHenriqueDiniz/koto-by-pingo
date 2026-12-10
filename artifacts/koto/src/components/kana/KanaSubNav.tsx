import { Link, useLocation } from 'wouter';
import { useStrings } from '../../contexts/LocaleContext';
import type { Strings } from '../../strings';

interface SubNavTab {
  href: string;
  label: Exclude<keyof Strings['kana']['subNav'], 'label'>;
}

const TABS: SubNavTab[] = [
  { href: '/kana', label: 'overview' },
  { href: '/kana/aprender', label: 'learn' },
  { href: '/kana/treinar', label: 'train' },
  { href: '/kana/revisar', label: 'review' },
  { href: '/kana/estatisticas', label: 'stats' },
  { href: '/kana/configurar', label: 'settings' },
];

export function KanaSubNav() {
  const [location] = useLocation();
  const subNav = useStrings().kana.subNav;

  return (
    <nav
      className="flex gap-1 overflow-x-auto pb-1 mb-5 -mx-1 px-1"
      aria-label={subNav.label}
      data-testid="kana-sub-nav"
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
            data-testid={`kana-subnav-${tab.href === '/kana' ? 'hub' : tab.href.split('/').pop()}`}
          >
            {subNav[tab.label]}
          </Link>
        );
      })}
    </nav>
  );
}
