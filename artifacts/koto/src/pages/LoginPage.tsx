import { useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Surface } from '../components/kit';
import { MaterialIcon, type MaterialIconName } from '../components/ui/MaterialIcon';
import { APP_NAME } from '../constants/brand';
import { BrandLogo } from '../components/layout/BrandLogo';
import { updatePageSEO } from '../utils/seo';
import { useStrings } from '../contexts/LocaleContext';
import { usePlatform } from '../contexts/PlatformContext';
import type { Strings } from '../strings';
import { BoardScene } from '../components/notebook/HeaderScenes';

const features: { id: keyof Strings['app']['signIn']['features']; icon: MaterialIconName }[] = [
  { id: 'adaptive', icon: 'bolt' },
  { id: 'progress', icon: 'emoji_events' },
  { id: 'listening', icon: 'hearing' },
];

export function LoginPage() {
  const [, setLocation] = useLocation();
  const { accounts } = usePlatform();
  const { isAuthenticated } = accounts.useCurrentUser();
  const strings = useStrings();
  const t = strings.app.signIn;

  useEffect(() => {
    updatePageSEO(t.seoTitle, t.seoDescription);
  }, [t]);

  useEffect(() => {
    if (isAuthenticated) setLocation('/');
  }, [isAuthenticated, setLocation]);

  return (
    <div className="k-page k-login min-h-screen flex flex-col">
      {/* No app shell here: a bar with the way back and the brand, as on the family's sign-in. */}
      <div className="border-b border-pg-line-2 bg-[var(--pg-bar)]">
        <div className="max-w-6xl mx-auto h-16 px-[var(--pg-gutter)] lg:px-10 flex items-center justify-between gap-4">
          <Link href="/" className="rounded-xl" aria-label={strings.common.nav.logoLabel(APP_NAME)}>
            <BrandLogo />
          </Link>
          <Link href="/" className="pg-lesson-close" aria-label={t.back}>
            <MaterialIcon name="close" size={26} />
          </Link>
        </div>
      </div>

      <Surface on="wall" className="flex-1">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_440px] gap-8 lg:gap-16 items-center">
          {/* Pingo at his board, and what an account adds. */}
          <div>
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
              <p className="pn pb-5 text-[clamp(28px,4.2vw,50px)] leading-[1.06] text-balance">
                {t.heroLine1}
                <br />
                {t.heroLine2}
              </p>
              <BoardScene className="w-28 lg:w-52" />
            </div>
            <p className="pt-5 max-w-[44ch] text-lg">{t.heroSubtitle}</p>
            <ul className="mt-6 max-w-md max-lg:hidden">
              {features.map(f => (
                <li key={f.id} className="flex items-center gap-4 py-3 text-[17px]">
                  <MaterialIcon name={f.icon} size={26} className="text-[#ffc83a]" />
                  {t.features[f.id]}
                </li>
              ))}
            </ul>
          </div>

          {/* The account's form (Clerk on the web). */}
          <div className="w-full max-w-md mx-auto grid gap-4 justify-items-center">
            <accounts.SignInForm />
            <p className="text-[15px] text-center max-w-xs">{t.optionalNote}</p>
          </div>
        </div>
      </Surface>
    </div>
  );
}
