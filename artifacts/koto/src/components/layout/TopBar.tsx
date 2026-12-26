import { Link, useLocation } from 'wouter';
import { APP_NAME } from '@/constants/brand';
import { colourOf, THIS_AREA } from '@/family/family';
import { AreaSwitch } from './AreaSwitch';
import { BrandLogo } from './BrandLogo';
import { ShellIcon } from './ShellIcon';
import { StreakChip } from './StreakChip';
import { useStrings } from '../../contexts/LocaleContext';
import { usePlatform } from '../../contexts/PlatformContext';

interface NavLink {
  href: string;
  /** Its label in the catalogue's nav. */
  label: 'path' | 'kana' | 'kanji' | 'vocabulary' | 'exams' | 'guides' | 'progress';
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
 * The family's bar on top of every page (family/shell.css): the logo, the area's tag with the way to the other areas,
 * and at the right the account and the streak. This area keeps its own menu in the middle of the bar from 1024px, not in
 * a column at the left as the others do: the scenes and the notebook use the whole width of the screen. Below 1024px the
 * tab bar at the bottom does the navigating.
 */
export function TopBar({ guardNav, hideOnPhone = false }: TopBarProps) {
  const [location] = useLocation();
  const { accounts } = usePlatform();
  const session = accounts.useSessionState();
  const nav = useStrings().common.nav;

  const settings = (className: string, testId: string) => (
    <Link
      href="/configuracoes"
      aria-label={nav.settings}
      title={nav.settings}
      aria-current={location === '/configuracoes' ? 'page' : undefined}
      className={`pg-header-key ${className}`}
      onClick={guardNav}
      data-testid={testId}
    >
      <ShellIcon name="gear" size={24} />
    </Link>
  );

  return (
    <header className={`pg-header app-topbar ${hideOnPhone ? 'max-lg:hidden' : ''}`} style={colourOf(THIS_AREA)} data-testid="top-bar">
      <div className="pg-header-inner">
        <div className="pg-brandbar">
          <Link href="/" aria-label={nav.logoLabel(APP_NAME)} className="pg-logo" onClick={guardNav}>
            <BrandLogo />
          </Link>
          <AreaSwitch />
        </div>

        <nav aria-label={nav.mainLabel} className="pg-nav">
          {NAV_LINKS.map(link => (
            <Link
              key={link.href}
              href={link.href}
              onClick={guardNav}
              aria-current={location === link.href || location.startsWith(`${link.href}/`) ? 'page' : undefined}
              className="pg-nav-page"
              data-testid={`nav-link-${link.testId}`}
            >
              {nav[link.label]}
            </Link>
          ))}
          {settings('', 'nav-link-configurações')}
          {accounts.available && (
            <div className="pg-account">
              {session === 'in' && <accounts.UserButton />}
              {session === 'out' && (
                <Link href="/entrar" className="pg-enter" onClick={guardNav} data-testid="top-bar-sign-in">
                  <ShellIcon name="user" size={18} />
                  <span>{nav.signIn}</span>
                </Link>
              )}
            </div>
          )}
        </nav>

        {/* A phone's bar has no account, as in the rest of the family: the settings and the progress lead to it. */}
        {settings('lg:hidden! ml-auto', 'mobile-link-configurações')}
        <StreakChip guardNav={guardNav} />
      </div>
    </header>
  );
}
