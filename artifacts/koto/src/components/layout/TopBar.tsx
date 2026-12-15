import { Link } from 'wouter';
import { MaterialIcon, type MaterialIconName } from '@/components/ui/MaterialIcon';
import { APP_NAME, PINGO_FAMILY } from '@/constants/brand';
import { BrandLogo } from './BrandLogo';
import { useStrings } from '../../contexts/LocaleContext';
import { usePlatform } from '../../contexts/PlatformContext';

/** The icon beside each family link, as the family header draws them. */
const FAMILY_ICONS: Record<(typeof PINGO_FAMILY)[number]['short'], MaterialIconName> = {
  ENEM: 'menu_book',
  CNH: 'directions_car',
};

interface TopBarProps {
  /** Asks before leaving a training session (ResponsiveAppShell). */
  guardNav: (e: React.MouseEvent) => void;
  /** Below 1024px a focused session shows its own bar instead (ResponsiveAppShell). */
  hideOnPhone?: boolean;
}

/**
 * The bar on top of every page, as on pingoestudos.com: the logo with the JAPONÊS tag on the
 * left; from 1024px the other Pingo apps and the account on the right. Below 1024px it is the
 * app's brand bar, and the tab bar at the bottom does the navigating.
 */
export function TopBar({ guardNav, hideOnPhone = false }: TopBarProps) {
  const t = useStrings();
  const { accounts } = usePlatform();
  const nav = t.common.nav;

  return (
    <header
      className={`sticky top-0 z-40 border-b-2 border-pg-line bg-[var(--pg-bar)] backdrop-blur-md backdrop-saturate-150 ${hideOnPhone ? 'max-lg:hidden' : ''}`}
      data-testid="top-bar"
    >
      <div className="h-[var(--app-header-h)] px-5 lg:px-8 flex items-center gap-6">
        <Link href="/" aria-label={nav.logoLabel(APP_NAME)} className="rounded-[14px]" onClick={guardNav}>
          <BrandLogo />
        </Link>

        <nav aria-label={nav.familyLabel} className="hidden lg:flex items-center gap-1.5 ml-auto">
          {PINGO_FAMILY.map(app => (
            <a
              key={app.href}
              href={app.href}
              onClick={guardNav}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[14px] border-2 border-transparent text-[15px] font-black uppercase tracking-[0.06em] text-[hsl(var(--text-secondary))] hover:bg-pg-ice hover:text-foreground transition-colors"
              data-testid={`top-bar-family-${app.short.toLowerCase()}`}
            >
              <MaterialIcon name={FAMILY_ICONS[app.short]} size={20} />
              {app.short}
            </a>
          ))}
        </nav>

        <div className="ml-auto lg:ml-2 flex items-center">
          {accounts.available && (
            <accounts.SignedOut>
              <Link
                href="/entrar"
                className="pg-btn pg-btn-small hidden lg:inline-flex"
                data-testid="top-bar-sign-in"
                onClick={guardNav}
              >
                <MaterialIcon name="person" size={20} />
                {nav.signIn}
              </Link>
              <Link
                href="/entrar"
                aria-label={nav.signIn}
                className="lg:hidden grid place-items-center size-11 rounded-[14px] border-2 border-pg-line-2 text-pg-sky-ink shadow-[0_3px_0_var(--pg-line-2)]"
                data-testid="mobile-sign-in"
                onClick={guardNav}
              >
                <MaterialIcon name="person" size={24} />
              </Link>
            </accounts.SignedOut>
          )}
          <accounts.SignedIn>
            <div className="flex items-center" data-testid="top-bar-user-button">
              <accounts.UserButton />
            </div>
          </accounts.SignedIn>
        </div>
      </div>
    </header>
  );
}
