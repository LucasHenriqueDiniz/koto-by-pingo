import { useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { SignIn } from '@clerk/react';
import { useCurrentUser } from '../services/auth/auth.clerk';
import { MaterialIcon, type MaterialIconName } from '../components/ui/MaterialIcon';
import { APP_NAME } from '../constants/brand';
import { BrandMark } from '../components/layout/BrandMark';
import { updatePageSEO } from '../utils/seo';
import { useStrings } from '../contexts/LocaleContext';
import type { Strings } from '../strings';
import { LANDING_ASSETS } from '../constants/landingAssets';
import type { Tone } from '../constants/tones';

const features: { id: keyof Strings['app']['signIn']['features']; icon: MaterialIconName }[] = [
  { id: 'adaptive', icon: 'bolt' },
  { id: 'progress', icon: 'emoji_events' },
  { id: 'listening', icon: 'hearing' },
];

const FEATURE_TONES: Tone[] = ['beak', 'green', 'sky'];

export function LoginPage() {
  const [, setLocation] = useLocation();
  const { isAuthenticated } = useCurrentUser();
  const strings = useStrings();
  const t = strings.app.signIn;

  useEffect(() => {
    updatePageSEO(t.seoTitle, t.seoDescription);
  }, [t]);

  useEffect(() => {
    if (isAuthenticated) setLocation('/');
  }, [isAuthenticated, setLocation]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* No app shell here: a bar with the way back and the brand, as on the family's sign-in. */}
      <div className="border-b-2 border-pg-line">
        <div className="max-w-6xl mx-auto h-16 px-5 lg:px-10 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5" aria-label={strings.common.nav.logoLabel(APP_NAME)}>
            <BrandMark size={36} />
            <span className="text-[20px] font-black text-pg-red">{APP_NAME}</span>
          </Link>
          <Link href="/" className="pg-lesson-close" aria-label={t.back}>
            <MaterialIcon name="close" size={26} />
          </Link>
        </div>
      </div>

      <div className="flex-1 max-w-6xl w-full mx-auto px-5 lg:px-10 py-8 lg:py-14 grid lg:grid-cols-[minmax(0,1fr)_440px] gap-8 lg:gap-14 items-center">
        {/* Pingo on his stage, and what an account adds. */}
        <div className="grid gap-6 justify-items-center lg:justify-items-start text-center lg:text-left">
          <div className="flex items-end gap-3">
            <img src={LANDING_ASSETS.showing} alt="" width={640} height={640} className="w-28 lg:w-44 h-auto" />
            <p className="relative mb-10 rounded-[20px] border-2 border-pg-line-2 bg-(--pg-surface) px-4 py-3 text-[16px] lg:text-[18px] font-black text-foreground shadow-[0_4px_0_var(--pg-line-2)] text-left">
              {t.heroLine1}
              <br />
              {t.heroLine2}
            </p>
          </div>
          <p className="pg-lead max-w-[40ch]">{t.heroSubtitle}</p>
          <ul className="grid gap-2.5 w-full max-w-md max-lg:hidden">
            {features.map((f, i) => (
              <li key={f.id} className="pg-card flex items-center gap-3 px-4 py-3" data-tone={FEATURE_TONES[i]}>
                <span className="pg-icon-box size-10 rounded-xl">
                  <MaterialIcon name={f.icon} filled size={22} />
                </span>
                <span className="text-[15px] font-extrabold text-foreground">{t.features[f.id]}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Clerk's form, in the family's card. */}
        <div className="w-full max-w-md mx-auto grid gap-4 justify-items-center">
          <SignIn
            routing="hash"
            appearance={{
              variables: {
                colorPrimary: '#e11d2a',
                fontFamily: 'Nunito, system-ui, sans-serif',
                borderRadius: '1rem',
              },
              elements: {
                rootBox: 'w-full',
                cardBox: 'w-full shadow-none',
                card: 'shadow-none border-2 border-pg-line-2 rounded-[24px] bg-card',
                headerTitle: 'font-black',
                formButtonPrimary: 'font-black uppercase tracking-wide',
              },
            }}
          />
          <p className="text-[13px] font-semibold text-(--color-text-secondary) text-center max-w-xs">{t.optionalNote}</p>
        </div>
      </div>
    </div>
  );
}
