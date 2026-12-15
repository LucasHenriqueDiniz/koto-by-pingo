import { Link } from 'wouter';
import { BrandLogo } from './BrandLogo';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { APP_NAME, PINGO_FAMILY } from '@/constants/brand';
import { LANDING_ASSETS } from '@/constants/landingAssets';
import { useStrings } from '../../contexts/LocaleContext';

/**
 * The family's footer (pingoestudos.com): dark, under a hill with Pingo sitting on it, the logo and
 * a line about the app, then the columns of links.
 */
export function Footer() {
  const t = useStrings();
  const footer = t.common.footer;
  const nav = t.common.nav;

  const trainLinks = [
    { href: '/trilha', label: nav.path, testId: 'trilha' },
    { href: '/kana', label: nav.kana, testId: 'kana' },
    { href: '/kanji', label: nav.kanji, testId: 'kanji' },
    { href: '/vocabulario', label: nav.vocabulary, testId: 'vocabulario' },
    { href: '/simulados', label: nav.exams, testId: 'simulados' },
  ];
  const siteLinks = [
    { href: '/guias', label: footer.guides, testId: 'guias' },
    { href: '/sobre', label: footer.about, testId: 'sobre' },
    { href: '/privacidade', label: footer.privacy, testId: 'privacidade' },
    { href: '/termos', label: footer.terms, testId: 'termos' },
    { href: '/contato', label: footer.contact, testId: 'contato' },
    { href: '/creditos', label: footer.credits, testId: 'creditos' },
  ];

  const linkClass = 'text-[15px] font-bold text-[#c9d0da] hover:text-white hover:underline transition-colors';
  const headingClass = 'mb-3 text-[13px] font-black uppercase tracking-[0.12em] text-white';

  return (
    <footer className="relative mt-36 lg:mt-48 bg-[#0f1115] text-[#c9d0da]">
      <img
        src={LANDING_ASSETS.gamification}
        alt=""
        width={640}
        height={640}
        loading="lazy"
        className="absolute bottom-[calc(100%+8px)] right-[8%] w-32 lg:w-44 pointer-events-none select-none"
      />
      <svg
        aria-hidden="true"
        className="absolute left-0 bottom-[calc(100%-1px)] block w-full h-9 text-[#0f1115]"
        preserveAspectRatio="none"
        viewBox="0 0 1440 36"
      >
        <path d="M0 36V22C120 8 240 2 360 10s240 22 360 18 240-26 360-26 240 16 360 20v14z" fill="currentColor" />
      </svg>

      <div className="max-w-6xl mx-auto px-5 lg:px-10 pt-12 pb-8 lg:pt-16">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-11">
          <div>
            <Link href="/" aria-label={nav.logoLabel(APP_NAME)} className="inline-flex rounded-[14px]">
              <BrandLogo onDark />
            </Link>
            <p className="mt-4 text-base font-bold leading-relaxed text-[#e6eaf0]">{footer.blurb}</p>
          </div>

          <nav aria-label={footer.trainHeading}>
            <h2 className={headingClass}>{footer.trainHeading}</h2>
            <ul className="space-y-2.5">
              {trainLinks.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass} data-testid={`footer-link-${link.testId}`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={footer.linksLabel}>
            <h2 className={headingClass}>{footer.siteHeading}</h2>
            <ul className="space-y-2.5">
              {siteLinks.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass} data-testid={`footer-link-${link.testId}`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={footer.familyHeading} data-testid="footer-family">
            <h2 className={headingClass}>{footer.familyHeading}</h2>
            <ul className="space-y-2.5">
              {PINGO_FAMILY.map(app => (
                <li key={app.href}>
                  <a href={app.href} target="_blank" rel="noopener" className={`${linkClass} inline-flex items-center gap-1.5`}>
                    {app.name}
                    <MaterialIcon name="open_in_new" size={16} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-12 border-t border-white/10 pt-6 text-sm text-[#aab3c0]">
          &copy; {new Date().getFullYear()}{footer.rights}
        </p>
      </div>
    </footer>
  );
}
