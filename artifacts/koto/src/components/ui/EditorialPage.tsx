import { Children, isValidElement, type ReactElement, type ReactNode } from 'react';
import { PageHeader } from './PageHeader';
import { useStrings } from '../../contexts/LocaleContext';

/** The anchor of a section, from its title: "3. Conta opcional (Clerk)" → "conta-opcional-clerk". */
function sectionId(title: string): string {
  return title
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/^\d+\.\s*/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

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
  art?: string;
  /** The `EditorialSection`s; any other child goes between them as it is, without a TOC entry. */
  children: ReactNode;
}

/**
 * About, privacy, terms, contact and credits, as the family's legal page: the header with the
 * crumbs, then, from 1024px, a table of contents beside the sections. The contents list the
 * `EditorialSection` children by title; a page with fewer than three has none.
 */
export function EditorialPage({ title, description, art, children }: EditorialPageProps) {
  const t = useStrings().common;
  const sections = Children.toArray(children).filter(
    (child): child is ReactElement<EditorialSectionProps> => isValidElement(child) && child.type === EditorialSection,
  );
  const withToc = sections.length >= 3;

  return (
    <div>
      <PageHeader title={title} description={description} art={art} crumbs={[{ label: t.nav.home, href: '/' }, { label: title }]} />
      <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 pg-page">
        {withToc ? (
          <div className="pg-legal">
            <nav className="pg-toc" aria-label={t.editorial.tocLabel}>
              <p className="pg-label px-3">{t.editorial.tocLabel}</p>
              <ol>
                {sections.map(section => (
                  <li key={section.props.title}>
                    <a href={`#${sectionId(section.props.title)}`}>{section.props.title}</a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="pg-legal-body">{children}</div>
          </div>
        ) : (
          <div className="pg-legal-body max-w-3xl">{children}</div>
        )}
      </div>
    </div>
  );
}
