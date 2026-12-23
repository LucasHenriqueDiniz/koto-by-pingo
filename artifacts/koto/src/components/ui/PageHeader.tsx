import { Fragment } from 'react';
import { Link } from 'wouter';
import { useStrings } from '../../contexts/LocaleContext';

/** A step of the breadcrumbs; the last one, the page itself, has no link. */
export interface Crumb {
  label: string;
  href?: string;
  /** For a step at the address already open, where the link alone changes nothing. */
  onClick?: () => void;
}

interface PageHeaderProps {
  title: string;
  description?: string;
  /** @deprecated kept for compatibility; the title takes the family's ink colour. */
  color?: string;
  /** The way back up, ending with the page itself ("Início › Trilha"). */
  crumbs?: Crumb[];
  /** A sticker of Pingo beside the title (a path under public/). */
  art?: string;
  /** Buttons or chips under the description. */
  children?: React.ReactNode;
}

/**
 * The top of a page, as on pingoestudos.com: breadcrumbs, a big bold title and a lead on a wash
 * of ice, with Pingo on the side when the page has a sticker for it.
 */
export function PageHeader({ title, description, crumbs, art, children }: PageHeaderProps) {
  const t = useStrings();

  return (
    <header className="pg-hero">
      <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 pt-6 pb-8 lg:pt-10 lg:pb-12 flex items-center gap-4 lg:gap-12">
        <div className="min-w-0 flex-1 grid gap-3 lg:gap-4 justify-items-start">
          {crumbs && crumbs.length > 0 && (
            <nav aria-label={t.common.nav.breadcrumbLabel}>
              <ol className="pg-crumbs">
                {crumbs.map((crumb, i) => (
                  <Fragment key={`${crumb.label}-${i}`}>
                    {i > 0 && <li aria-hidden="true" className="text-[hsl(var(--text-secondary))]">›</li>}
                    <li>
                      {crumb.href ? <Link href={crumb.href} onClick={crumb.onClick}>{crumb.label}</Link> : <span aria-current="page">{crumb.label}</span>}
                    </li>
                  </Fragment>
                ))}
              </ol>
            </nav>
          )}
          <h1 className="pg-h1 text-foreground">{title}</h1>
          {description && <p className="pg-lead max-w-[62ch]">{description}</p>}
          {children && <div className="flex flex-wrap items-center gap-3 pt-1">{children}</div>}
        </div>
        {art && (
          <img
            src={art}
            alt=""
            width={640}
            height={640}
            className="w-24 sm:w-32 lg:w-60 flex-shrink-0 self-start lg:self-center pointer-events-none select-none"
          />
        )}
      </div>
    </header>
  );
}
