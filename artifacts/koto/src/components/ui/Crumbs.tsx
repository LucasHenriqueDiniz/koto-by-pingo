import { Fragment } from 'react';
import { Link } from 'wouter';
import { useStrings } from '../../contexts/LocaleContext';

/** A step of the breadcrumbs; the last one, the page itself, has no link. */
export interface Crumb {
  label: string;
  href?: string;
  /** For a step at the address already open, where the link alone changes nothing. */
  onClick?: () => void;
  testId?: string;
}

/** The way back up, ending with the page itself ("Início › Trilha"). */
export function Crumbs({ crumbs, className }: { crumbs: Crumb[]; className?: string }) {
  const t = useStrings();
  return (
    <nav aria-label={t.common.nav.breadcrumbLabel} className={className}>
      <ol className="pg-crumbs">
        {crumbs.map((crumb, i) => (
          <Fragment key={`${crumb.label}-${i}`}>
            {i > 0 && <li aria-hidden="true">›</li>}
            <li>{crumb.href ? <Link href={crumb.href} onClick={crumb.onClick} data-testid={crumb.testId}>{crumb.label}</Link> : <span aria-current="page">{crumb.label}</span>}</li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
