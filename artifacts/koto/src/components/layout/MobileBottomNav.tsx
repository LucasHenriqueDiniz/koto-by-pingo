import { Link, useLocation } from 'wouter';
import { MaterialIcon, type MaterialIconName } from '@/components/ui/MaterialIcon';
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

interface MobileBottomNavProps {
  /** Asks before leaving a training session (ResponsiveAppShell). */
  guardNav: (e: React.MouseEvent) => void;
}

/**
 * The tab bar below 1024px, as in the family's app and site: an icon over a short label, the
 * current tab in a sky pill.
 */
export function MobileBottomNav({ guardNav }: MobileBottomNavProps) {
  const [location] = useLocation();
  const t = useStrings();
  const labels = t.common.bottomNav;

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t-2 border-pg-line bg-background px-2 pt-1.5 pb-[calc(6px+env(safe-area-inset-bottom,0px))]"
      aria-label={labels.label}
    >
      <div className="flex justify-around gap-1">
        {tabs.map(tab => {
          const isActive = tab.exact ? location === '/' || location === '/home' : location.startsWith(tab.href);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-1 basis-0 max-w-[120px] min-h-[54px] flex-col items-center justify-center gap-0.5 p-1 rounded-2xl border-2 text-xs font-black tracking-[0.02em] ${
                isActive
                  ? 'border-pg-sky-line bg-pg-sky-wash text-pg-sky-ink'
                  : 'border-transparent text-muted-foreground'
              }`}
              data-testid={`bottom-nav-${tab.testId}`}
              onClick={guardNav}
            >
              <MaterialIcon name={tab.icon} filled={isActive} size={26} />
              <span className="leading-none">{labels[tab.label]}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
