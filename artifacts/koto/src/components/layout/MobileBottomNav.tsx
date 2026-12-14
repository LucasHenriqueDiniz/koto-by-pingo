import { Link, useLocation } from 'wouter';
import { MaterialIcon, type MaterialIconName } from '@/components/ui/MaterialIcon';
import { useActiveSession } from '../../contexts/ActiveSessionContext';
import { useStrings } from '../../contexts/LocaleContext';
import type { Strings } from '../../strings';

interface Tab {
  href: string;
  label: Exclude<keyof Strings['common']['bottomNav'], 'label'>;
  /** Fixed per tab, so the test ids do not change with the language. */
  testId: string;
  icon: MaterialIconName;
  exact?: boolean;
}

const tabs: Tab[] = [
  { href: '/', label: 'home', testId: 'início', icon: 'home', exact: true },
  // Level 0 of the path is kana, and the kana tools are one tap away from it.
  { href: '/trilha', label: 'path', testId: 'trilha', icon: 'route' },
  { href: '/vocabulario', label: 'vocabulary', testId: 'vocab', icon: 'menu_book' },
  { href: '/simulados', label: 'exams', testId: 'provas', icon: 'assignment' },
  { href: '/progresso', label: 'progress', testId: 'progresso', icon: 'trending_up' },
];

export function MobileBottomNav() {
  const [location] = useLocation();
  const { isSessionActive } = useActiveSession();
  const t = useStrings();
  const labels = t.common.bottomNav;

  const guardNav = (e: React.MouseEvent) => {
    if (isSessionActive && !window.confirm(t.common.confirmLeaveSession)) {
      e.preventDefault();
    }
  };

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-card border-t border-border"
      aria-label={labels.label}
    >
      <div className="flex items-stretch h-16">
        {tabs.map(tab => {
          const isActive = tab.exact ? location === '/' : location.startsWith(tab.href);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex-1 flex flex-col items-center justify-center gap-0.5 text-xs font-medium transition-colors ${
                isActive ? 'text-primary' : 'text-[--color-text-secondary]'
              }`}
              data-testid={`bottom-nav-${tab.testId}`}
              onClick={guardNav}
            >
              <MaterialIcon name={tab.icon} filled={isActive} size={22} />
              <span className="leading-none">{labels[tab.label]}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
