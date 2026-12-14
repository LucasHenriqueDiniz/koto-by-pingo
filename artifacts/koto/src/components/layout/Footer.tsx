import { Link } from 'wouter';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { APP_NAME, PINGO_FAMILY } from '@/constants/brand';
import { useStrings } from '../../contexts/LocaleContext';

export function Footer() {
  const t = useStrings();
  const footer = t.common.footer;
  return (
    <footer className="border-t border-border bg-card mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-12 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary flex items-center justify-center rounded-lg flex-shrink-0">
              <MaterialIcon name="translate" filled size={16} className="text-primary-foreground" />
            </div>
            <span className="font-heading text-lg font-bold text-foreground">{APP_NAME}</span>
          </div>
          <p className="text-sm text-[--color-text-secondary]" data-testid="footer-family">
            {footer.family}{' '}
            {PINGO_FAMILY.map((app, index) => (
              <span key={app.href}>
                {index > 0 && ' · '}
                <a href={app.href} target="_blank" rel="noopener" className="hover:text-primary hover:underline transition-colors">
                  {app.name}
                </a>
              </span>
            ))}
          </p>
          <p className="text-xs text-[--color-text-secondary] opacity-60">
            &copy; {new Date().getFullYear()}{footer.rights}
          </p>
        </div>
        <nav className="flex flex-wrap justify-center gap-x-8 gap-y-4" aria-label={footer.linksLabel}>
          {[
            { href: '/guias', label: footer.guides, testId: 'guias' },
            { href: '/sobre', label: footer.about, testId: 'sobre' },
            { href: '/privacidade', label: footer.privacy, testId: 'privacidade' },
            { href: '/termos', label: footer.terms, testId: 'termos' },
            { href: '/contato', label: footer.contact, testId: 'contato' },
            { href: '/creditos', label: footer.credits, testId: 'creditos' },
          ].map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-[--color-text-secondary] hover:text-primary hover:underline transition-colors"
              data-testid={`footer-link-${link.testId}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
