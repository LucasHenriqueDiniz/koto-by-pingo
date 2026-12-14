import { Link, useLocation } from 'wouter';
import { MaterialIcon, type MaterialIconName } from '@/components/ui/MaterialIcon';
import { useActiveSession } from '../../contexts/ActiveSessionContext';
import { usePlatform } from '../../contexts/PlatformContext';
import { useStrings } from '../../contexts/LocaleContext';
import type { Strings } from '../../strings';

interface NavLink {
  href: string;
  label: keyof Strings['common']['nav'];
  /** Fixed per link, so the test ids do not change with the language. */
  testId: string;
  icon: MaterialIconName;
  /** When true, active only on an exact match (avoids clashing with sub-routes). */
  exact?: boolean;
}

const navLinks: NavLink[] = [
  { href: '/', label: 'home', testId: 'início', icon: 'home', exact: true },
  { href: '/trilha', label: 'path', testId: 'trilha', icon: 'route' },
  { href: '/kana', label: 'kana', testId: 'kana', icon: 'translate' },
  { href: '/kanji', label: 'kanji', testId: 'kanji', icon: 'language' },
  { href: '/vocabulario', label: 'vocabulary', testId: 'vocabulário', icon: 'menu_book', exact: true },
  { href: '/vocabulario/treinar', label: 'vocabularyTraining', testId: 'treino vocab', icon: 'sports_esports' },
  { href: '/simulados', label: 'exams', testId: 'simulados', icon: 'assignment' },
  { href: '/guias', label: 'guides', testId: 'guias', icon: 'auto_stories' },
  { href: '/progresso', label: 'progress', testId: 'progresso', icon: 'trending_up' },
];

const bottomLinks: NavLink[] = [
  { href: '/configuracoes', label: 'settings', testId: 'configurações', icon: 'settings' },
];

interface DesktopSidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export function DesktopSidebar({ collapsed, onToggleCollapse }: DesktopSidebarProps) {
  const [location] = useLocation();
  const { isSessionActive } = useActiveSession();
  const { accounts } = usePlatform();
  const t = useStrings();
  const nav = t.common.nav;

  const isActive = (href: string, exact?: boolean) => {
    if (href === '/') return location === '/' || location === '';
    if (exact) return location === href;
    return location.startsWith(href);
  };

  const guardNav = (e: React.MouseEvent) => {
    if (isSessionActive && !window.confirm(t.common.confirmLeaveSession)) {
      e.preventDefault();
    }
  };

  const linkClass = (active: boolean) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-all duration-150 ${collapsed ? 'justify-center' : ''} ${
      active
        ? 'bg-accent text-primary font-bold'
        : 'text-[--color-text-secondary] font-medium hover:bg-muted hover:text-foreground'
    }`;

  return (
    <aside
      className={`hidden lg:flex flex-col fixed top-0 left-0 h-screen bg-card border-r border-border z-30 py-6 px-3 gap-6 transition-all duration-200 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
      aria-label={nav.sidebarLabel}
      data-testid="desktop-sidebar"
      data-collapsed={collapsed}
    >
      {/* Logo */}
      <div className="px-2">
        <Link href="/" className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`} onClick={guardNav}>
          <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-lg shadow-sm flex-shrink-0">
            <MaterialIcon name="translate" filled size={22} className="text-primary-foreground" />
          </div>
          {!collapsed && (
            <div className="leading-none">
              {/* Not an h1: every page has its own, and this logo repeats on all of them. */}
              <span className="block font-heading text-xl font-bold text-foreground leading-none">Koto</span>
              <p className="text-xs text-[--color-text-secondary] opacity-70">by Pingo</p>
            </div>
          )}
        </Link>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={onToggleCollapse}
        aria-label={collapsed ? nav.expandMenu : nav.collapseMenu}
        data-testid="sidebar-collapse-toggle"
        className="flex items-center justify-center w-full py-2 rounded-lg text-[--color-text-secondary] hover:bg-muted hover:text-foreground transition-colors -mt-3"
      >
        <MaterialIcon name={collapsed ? 'chevron_right' : 'chevron_left'} size={20} />
      </button>

      {/* Main nav */}
      <nav className="flex-1 overflow-y-auto space-y-1">
        {navLinks.map(link => {
          const active = isActive(link.href, link.exact);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={linkClass(active)}
              data-testid={`sidebar-link-${link.testId}`}
              onClick={guardNav}
              title={collapsed ? nav[link.label] : undefined}
            >
              <MaterialIcon name={link.icon} size={22} />
              {!collapsed && nav[link.label]}
            </Link>
          );
        })}
      </nav>

      {/* Bottom nav */}
      <div className="border-t border-border pt-3 space-y-1">
        {bottomLinks.map(link => {
          const active = isActive(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={linkClass(active)}
              data-testid={`sidebar-link-${link.testId}`}
              onClick={guardNav}
              title={collapsed ? nav[link.label] : undefined}
            >
              <MaterialIcon name={link.icon} size={22} />
              {!collapsed && nav[link.label]}
            </Link>
          );
        })}

        {/* Authentication */}
        {accounts.available && (
          <accounts.SignedOut>
            <Link
              href="/entrar"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium w-full text-left text-[--color-text-secondary] hover:bg-muted hover:text-foreground transition-colors ${collapsed ? 'justify-center' : ''}`}
              data-testid="sidebar-sign-in"
              onClick={guardNav}
              title={collapsed ? nav.signIn : undefined}
            >
              <MaterialIcon name="login" size={22} />
              {!collapsed && nav.signIn}
            </Link>
          </accounts.SignedOut>
        )}
        <accounts.SignedIn>
          <div className={`flex items-center gap-3 px-4 py-2 ${collapsed ? 'justify-center' : ''}`} data-testid="sidebar-user-button">
            <accounts.UserButton />
            {!collapsed && <span className="text-sm font-medium text-foreground">{nav.myAccount}</span>}
          </div>
        </accounts.SignedIn>
      </div>
    </aside>
  );
}
