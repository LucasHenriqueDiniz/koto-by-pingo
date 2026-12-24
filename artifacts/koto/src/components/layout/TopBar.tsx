import { Link, useLocation } from 'wouter';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { APP_NAME } from '@/constants/brand';
import { BrandLogo } from './BrandLogo';
import { useStrings } from '../../contexts/LocaleContext';
import { usePlatform } from '../../contexts/PlatformContext';
import type { Strings } from '../../strings';

interface NavLink {
  href: string;
  /** A plain label of the catalogue's nav (not the logo's, which is a function). */
  label: Exclude<keyof Strings['common']['nav'], 'logoLabel'>;
  /** Fixed per link, so the test ids do not change with the language. */
  testId: string;
}

const NAV_LINKS: NavLink[] = [
  { href: '/trilha', label: 'path', testId: 'trilha' },
  { href: '/kana', label: 'kana', testId: 'kana' },
  { href: '/kanji', label: 'kanji', testId: 'kanji' },
  { href: '/vocabulario', label: 'vocabulary', testId: 'vocabulário' },
  { href: '/simulados', label: 'exams', testId: 'simulados' },
  { href: '/guias', label: 'guides', testId: 'guias' },
  { href: '/progresso', label: 'progress', testId: 'progresso' },
];

interface TopBarProps {
  /** Asks before leaving a training session (ResponsiveAppShell). */
  guardNav: (e: React.MouseEvent) => void;
  /** Below 1024px a focused session shows its own bar instead (ResponsiveAppShell). */
  hideOnPhone?: boolean;
}

/**
 * The bar on top of every page: the logo, from 1024px the whole navigation, and the settings and the account at
 * the right. Below 1024px the tab bar at the bottom does the navigating.
 */
export function TopBar({ guardNav, hideOnPhone = false }: TopBarProps) {
  const [location] = useLocation();
  const { accounts } = usePlatform();
  const nav = useStrings().common.nav;

  return (
    <header
      className={`app-topbar sticky top-0 z-40 border-b border-pg-line-2 bg-background ${hideOnPhone ? 'max-lg:hidden' : ''}`}
      data-testid="top-bar"
    >
      <div className="max-w-6xl mx-auto h-[var(--app-header-h)] px-[var(--pg-gutter)] lg:px-10 flex items-center">
        <Link href="/" aria-label={nav.logoLabel(APP_NAME)} className="mr-auto inline-flex items-center min-h-11 rounded-lg" onClick={guardNav}>
          <BrandLogo />
        </Link>

        <nav aria-label={nav.mainLabel} className="hidden lg:flex self-stretch">
          {NAV_LINKS.map(link => {
            const active = location === link.href || location.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={guardNav}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center px-2.5 xl:px-3.5 border-b-3 pt-[3px] transition-colors ${
                  active ? 'border-pg-red font-bold' : 'border-transparent hover:bg-pg-ice'
                }`}
                data-testid={`nav-link-${link.testId}`}
              >
                {nav[link.label]}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 lg:ml-3">
          <Link
            href="/configuracoes"
            aria-label={nav.settings}
            title={nav.settings}
            aria-current={location === '/configuracoes' ? 'page' : undefined}
            className="pg-key text-foreground!"
            onClick={guardNav}
            data-testid="nav-link-configurações"
          >
            <MaterialIcon name="settings" size={24} />
          </Link>
          {accounts.available && (
            <accounts.SignedOut>
              <Link href="/entrar" className="pg-btn pg-btn-small max-lg:hidden ml-1" data-testid="top-bar-sign-in" onClick={guardNav}>
                {nav.signIn}
              </Link>
              <Link href="/entrar" aria-label={nav.signIn} title={nav.signIn} className="pg-key text-foreground! lg:hidden" data-testid="mobile-sign-in" onClick={guardNav}>
                <MaterialIcon name="person" size={26} />
              </Link>
            </accounts.SignedOut>
          )}
          <accounts.SignedIn>
            <div className="flex items-center ml-1" data-testid="top-bar-user-button">
              <accounts.UserButton />
            </div>
          </accounts.SignedIn>
        </div>
      </div>
    </header>
  );
}
