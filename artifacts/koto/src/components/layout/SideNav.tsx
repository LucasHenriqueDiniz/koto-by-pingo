import { Link, useLocation } from 'wouter';
import { MaterialIcon, type MaterialIconName } from '@/components/ui/MaterialIcon';
import { useStrings } from '../../contexts/LocaleContext';
import type { Strings } from '../../strings';

type Tone = 'red' | 'sky' | 'green' | 'beak' | 'grape';

interface NavLink {
  href: string;
  /** A plain label of the catalogue's nav (not the logo's, which is a function). */
  label: Exclude<keyof Strings['common']['nav'], 'logoLabel'>;
  /** Fixed per link, so the test ids do not change with the language. */
  testId: string;
  icon: MaterialIconName;
  /** The colour of the icon: each area of the app keeps one, as the tiles of the home do. */
  tone: Tone;
  /** When true, active only on an exact match (avoids clashing with sub-routes). */
  exact?: boolean;
}

const navLinks: NavLink[] = [
  { href: '/', label: 'home', testId: 'início', icon: 'home', tone: 'red', exact: true },
  { href: '/trilha', label: 'path', testId: 'trilha', icon: 'route', tone: 'green' },
  { href: '/kana', label: 'kana', testId: 'kana', icon: 'translate', tone: 'sky' },
  { href: '/kanji', label: 'kanji', testId: 'kanji', icon: 'brush', tone: 'grape' },
  { href: '/vocabulario', label: 'vocabulary', testId: 'vocabulário', icon: 'menu_book', tone: 'beak', exact: true },
  { href: '/vocabulario/treinar', label: 'vocabularyTraining', testId: 'treino vocab', icon: 'sports_esports', tone: 'red' },
  { href: '/simulados', label: 'exams', testId: 'simulados', icon: 'assignment', tone: 'sky' },
  { href: '/guias', label: 'guides', testId: 'guias', icon: 'auto_stories', tone: 'grape' },
  { href: '/progresso', label: 'progress', testId: 'progresso', icon: 'trending_up', tone: 'green' },
];

const bottomLinks: NavLink[] = [
  { href: '/configuracoes', label: 'settings', testId: 'configurações', icon: 'settings', tone: 'sky' },
];

const TONE_TEXT: Record<Tone, string> = {
  red: 'text-pg-red',
  sky: 'text-pg-sky',
  green: 'text-pg-green',
  beak: 'text-pg-beak',
  grape: 'text-pg-grape',
};

interface SideNavProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  /** Asks before leaving a training session (ResponsiveAppShell). */
  guardNav: (e: React.MouseEvent) => void;
}

/**
 * The app's navigation from 1024px, under the top bar: big rounded rows in capitals, a coloured
 * icon for each area, and the current page in the family's sky pill. It can shrink to the icons.
 */
export function SideNav({ collapsed, onToggleCollapse, guardNav }: SideNavProps) {
  const [location] = useLocation();
  const t = useStrings();
  const nav = t.common.nav;

  const isActive = (href: string, exact?: boolean) => {
    if (href === '/') return location === '/' || location === '' || location === '/home';
    if (exact) return location === href;
    return location.startsWith(href);
  };

  const renderLink = (link: NavLink) => {
    const active = isActive(link.href, link.exact);
    return (
      <Link
        key={link.href}
        href={link.href}
        aria-current={active ? 'page' : undefined}
        className={`flex items-center gap-4 min-h-[52px] px-3.5 rounded-2xl border-2 text-[15px] font-black uppercase tracking-[0.06em] transition-colors ${
          collapsed ? 'justify-center px-0' : ''
        } ${
          active
            ? 'border-pg-sky-line bg-pg-sky-wash text-pg-sky-ink'
            : 'border-transparent text-[hsl(var(--text-secondary))] hover:bg-pg-ice hover:text-foreground'
        }`}
        data-testid={`sidebar-link-${link.testId}`}
        onClick={guardNav}
        title={collapsed ? nav[link.label] : undefined}
      >
        <MaterialIcon
          name={link.icon}
          filled
          size={28}
          className={active ? 'text-pg-sky' : TONE_TEXT[link.tone]}
        />
        {!collapsed && <span className="truncate">{nav[link.label]}</span>}
      </Link>
    );
  };

  return (
    <aside
      className="hidden lg:flex flex-col fixed left-0 top-[var(--app-header-h)] bottom-0 z-30 border-r-2 border-pg-line bg-background px-4 py-5 gap-4 transition-[width] duration-200"
      style={{ width: collapsed ? 'var(--app-sidenav-w-collapsed)' : 'var(--app-sidenav-w)' }}
      aria-label={nav.sidebarLabel}
      data-testid="desktop-sidebar"
      data-collapsed={collapsed}
    >
      <nav className="flex-1 overflow-y-auto space-y-1.5 -mx-1 px-1">
        {navLinks.map(renderLink)}
      </nav>

      <div className="border-t-2 border-pg-line pt-3 space-y-1.5">
        {bottomLinks.map(renderLink)}
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={collapsed ? nav.expandMenu : nav.collapseMenu}
          title={collapsed ? nav.expandMenu : nav.collapseMenu}
          data-testid="sidebar-collapse-toggle"
          className={`flex items-center gap-4 w-full min-h-[44px] px-3.5 rounded-2xl text-[hsl(var(--text-secondary))] hover:bg-pg-ice hover:text-foreground transition-colors ${
            collapsed ? 'justify-center px-0' : ''
          }`}
        >
          <MaterialIcon name={collapsed ? 'left_panel_open' : 'left_panel_close'} size={24} />
          {!collapsed && <span className="text-sm font-extrabold">{nav.collapseMenu}</span>}
        </button>
      </div>
    </aside>
  );
}
