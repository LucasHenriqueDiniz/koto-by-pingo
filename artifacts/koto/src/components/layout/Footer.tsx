import { Link } from 'wouter';
import { BrandLogo } from './BrandLogo';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { APP_NAME } from '@/constants/brand';
import { colourOf, OTHER_AREAS, THIS_AREA } from '@/family/family';
import { LooseKana } from '@/components/notebook/HeaderScenes';
import { Pose } from '@/components/ui/Pose';
import { useStrings } from '../../contexts/LocaleContext';

/**
 * The footer is the notebook's red cover, with the paper label on it and Pingo sitting on its edge writing, then
 * the columns of links.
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
    { href: '/vocabulario/treinar', label: nav.vocabularyTraining, testId: 'treino vocab' },
    { href: '/simulados', label: nav.exams, testId: 'simulados' },
    { href: '/progresso', label: nav.progress, testId: 'progresso' },
  ];
  const siteLinks = [
    { href: '/guias', label: footer.guides, testId: 'guias' },
    { href: '/sobre', label: footer.about, testId: 'sobre' },
    { href: '/privacidade', label: footer.privacy, testId: 'privacidade' },
    { href: '/termos', label: footer.terms, testId: 'termos' },
    { href: '/contato', label: footer.contact, testId: 'contato' },
    { href: '/creditos', label: footer.credits, testId: 'creditos' },
  ];

  const linkClass = 'inline-flex items-center gap-1.5 min-h-11 text-white hover:underline underline-offset-4';
  const headingClass = 'mb-1 font-hand text-[19px] tracking-normal text-white';

  return (
    <footer className="relative mt-36 lg:mt-44 bg-(--pg-cover) text-white [&_:focus-visible]:outline-white">
      <div className="absolute inset-x-0 bottom-full max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 pointer-events-none">
        <div className="relative ml-auto mr-6 lg:mr-20 w-[76px] lg:w-[104px]">
          <LooseKana className="-top-6 -left-1 lg:-top-7" />
          <Pose pose="writing" lazy className="w-full -mb-px" />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 pt-9 pb-10 lg:pt-14 lg:pb-12">
        <div className="grid gap-9 lg:grid-cols-[340px_1fr] lg:gap-20 items-start">
          {/* The label on the cover. */}
          <div className="max-w-[340px] rounded-xl bg-[#fcfcfa] dark:bg-[#f4f1ea] px-5 pt-4 pb-4 text-[#17171b]">
            <Link href="/" aria-label={nav.logoLabel(APP_NAME)} className="pg-logo [--shell-word:#e11d2a] focus-visible:outline-[#17171b]!" style={colourOf(THIS_AREA)}>
              <BrandLogo tag />
            </Link>
            <p className="mt-2 border-t border-[#e6aaa8] pt-3 leading-snug">{footer.blurb}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-8">
            <nav aria-label={footer.trainHeading}>
              <h2 className={headingClass}>{footer.trainHeading}</h2>
              <ul>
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
              <ul>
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
              <ul>
                {OTHER_AREAS.map(area => (
                  <li key={area.key}>
                    <a href={area.url} target="_blank" rel="noopener" className={linkClass}>
                      Pingo {area.name}
                      <MaterialIcon name="open_in_new" size={16} />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <p className="mt-9 lg:mt-12 text-[15px]">
          &copy; {new Date().getFullYear()}{footer.rights}
        </p>
      </div>
    </footer>
  );
}
