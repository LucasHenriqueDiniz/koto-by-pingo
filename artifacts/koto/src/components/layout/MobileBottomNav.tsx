import { Link, useLocation } from 'wouter';
import { ShellIcon, type ShellIconName } from './ShellIcon';
import { useStrings } from '../../contexts/LocaleContext';
import type { Strings } from '../../strings';

interface Tab {
  href: string;
  label: Exclude<keyof Strings['common']['bottomNav'], 'label'>;
  /** Fixed per tab, so the test ids do not change with the language. */
  testId: string;
  icon: ShellIconName;
  exact?: boolean;
}

const tabs: Tab[] = [
  { href: '/', label: 'home', testId: 'início', icon: 'home', exact: true },
  // Level 0 of the path is kana, and the kana tools are one tap away from it.
  { href: '/trilha', label: 'path', testId: 'trilha', icon: 'path' },
  { href: '/vocabulario', label: 'vocabulary', testId: 'vocab', icon: 'book' },
  { href: '/simulados', label: 'exams', testId: 'provas', icon: 'clock' },
  { href: '/progresso', label: 'progress', testId: 'progresso', icon: 'chart' },
];

interface MobileBottomNavProps {
  /** Asks before leaving a training session (ResponsiveAppShell). */
  guardNav: (e: React.MouseEvent) => void;
}

/** The family's tab bar, below 1024px (family/shell.css): an icon over a short label. It stays over the page. */
export function MobileBottomNav({ guardNav }: MobileBottomNavProps) {
  const [location] = useLocation();
  const t = useStrings();
  const labels = t.common.bottomNav;

  return (
    <nav className="pg-tabbar fixed inset-x-0 bottom-0 z-40" aria-label={labels.label}>
      {tabs.map(tab => {
        const isActive = tab.exact ? location === '/' || location === '/home' : location.startsWith(tab.href);
        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={isActive ? 'page' : undefined}
            className="pg-tab"
            data-testid={`bottom-nav-${tab.testId}`}
            onClick={guardNav}
          >
            <ShellIcon name={tab.icon} size={24} />
            {labels[tab.label]}
          </Link>
        );
      })}
    </nav>
  );
}
