import { Fragment } from 'react';
import { Link } from 'wouter';
import { useStrings } from '../../contexts/LocaleContext';
import { Pose, type PoseName } from './Pose';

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
  /** The way back up, ending with the page itself ("Início › Trilha"). */
  crumbs?: Crumb[];
  /** Pingo beside the title, standing on the line that closes the header. */
  art?: PoseName;
  /** The same place, for a page with a scene of its own (components/notebook/HeaderScenes.tsx). */
  scene?: React.ReactNode;
  /** Buttons or chips under the description. */
  children?: React.ReactNode;
}

/**
 * The top of a page: breadcrumbs, a big bold title and a lead, ruled off from what follows, with Pingo on the
 * line when the page has a pose or a scene for it.
 */
export function PageHeader({ title, description, crumbs, art, scene, children }: PageHeaderProps) {
  const t = useStrings();
  const side = scene ?? (art && <Pose pose={art} className={`lg:w-auto lg:h-[172px] ${art === 'showing' ? 'w-28' : 'w-20'} sm:w-28`} />);

  return (
    <header className="pg-hero">
      <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 flex items-end gap-4 lg:gap-14">
        <div className="min-w-0 flex-1 grid gap-3 lg:gap-3.5 justify-items-start pt-6 pb-8 lg:pt-9 lg:pb-10">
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
        {side && <div className="shrink-0 self-start pt-14 lg:self-end lg:pt-6">{side}</div>}
      </div>
    </header>
  );
}
