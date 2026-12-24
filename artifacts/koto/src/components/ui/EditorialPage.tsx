import { Children, isValidElement, type ReactElement, type ReactNode } from 'react';
import { PageTop, Sheet, Surface } from '../kit';
import { Art } from '../scene/Art';
import type { PoseName } from './Pose';
import { useStrings } from '../../contexts/LocaleContext';
import { sectionId } from '../../utils/sectionId';

interface EditorialSectionProps {
  title: string;
  children: ReactNode;
}

/** One card of an editorial page, with its title; the page's table of contents links to it. */
export function EditorialSection({ title, children }: EditorialSectionProps) {
  return (
    <section id={sectionId(title)} className="pg-legal-section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

interface EditorialPageProps {
  title: string;
  description?: string;
  art?: PoseName;
  /** A thing drawn on the desk beside a short page, from 1024px. */
  beside?: string;
  /** The `EditorialSection`s; any other child goes between them as it is, without a TOC entry. */
  children: ReactNode;
}

/**
 * About, privacy, terms, contact and credits, as the family's legal page: the header with the
 * crumbs, then, from 1024px, a table of contents beside the sections. The contents list the
 * `EditorialSection` children by title; a page with fewer than three has none.
 */
export function EditorialPage({ title, description, art, beside, children }: EditorialPageProps) {
  const t = useStrings().common;
  const sections = Children.toArray(children).filter(
    (child): child is ReactElement<EditorialSectionProps> => isValidElement(child) && child.type === EditorialSection,
  );
  const withToc = sections.length >= 3;

  return (
    <div className="k-page">
      <PageTop title={title} lead={description} pose={art} crumbs={[{ label: t.nav.home, href: '/' }, { label: title }]} />
      <Surface on="wood" last>
        {withToc ? (
          <div className="pg-legal">
            <Sheet as="nav" className="pg-toc" aria-label={t.editorial.tocLabel}>
              <p className="pg-label px-3">{t.editorial.tocLabel}</p>
              <ol>
                {sections.map(section => (
                  <li key={section.props.title}>
                    <a href={`#${sectionId(section.props.title)}`}>{section.props.title}</a>
                  </li>
                ))}
              </ol>
            </Sheet>
            <Sheet className="pg-legal-body">{children}</Sheet>
          </div>
        ) : (
          <div className="k-beside">
            <Sheet className="pg-legal-body">{children}</Sheet>
            {beside && <Art name={beside} />}
          </div>
        )}
      </Surface>
    </div>
  );
}
