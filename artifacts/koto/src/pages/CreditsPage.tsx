import type { ReactNode } from 'react';
import { Link } from 'wouter';
import { usePageSEO } from '../hooks/usePageSEO';
import { EditorialPage, EditorialSection } from '../components/ui/EditorialPage';
import { useStrings } from '../contexts/LocaleContext';
import { CREDITED_SOURCES, EDRDG_LINKS, OPEN_DATA_LICENCE } from '../data/credits';
import { JLPT_LISTS } from '../data/jlptLists';

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

/** /creditos — the open data Pingo Japonês uses, with authors and licences (JMdict and KANJIDIC2 require it). */
export function CreditsPage() {
  const t = useStrings().jlpt.credits;
  usePageSEO(t.seoTitle, t.seoDescription);

  return (
    <EditorialPage title={t.title} description={t.intro}>
      <EditorialSection title={t.sourcesTitle}>
        <ul className="list-none! pl-0! grid divide-y-2 divide-pg-line">
          {CREDITED_SOURCES.map((source) => (
            <li key={source.id} className="grid gap-1 py-3 first:pt-0" data-testid={`credit-${source.id}`}>
              <p className="font-extrabold">
                <a href={source.url} target="_blank" rel="noopener noreferrer">
                  {source.name}
                </a>
                <span className="font-semibold text-(--color-text-secondary)"> · {source.author}</span>
              </p>
              <p className="text-[15px]! text-(--color-text-secondary)">
                <span className="font-extrabold text-foreground">{t.usedFor}: </span>
                {t.sources[source.id]}
              </p>
              <p className="text-[15px]! text-(--color-text-secondary)">
                <span className="font-extrabold text-foreground">{t.licence}: </span>
                <a href={source.licenceUrl} target="_blank" rel="noopener noreferrer">
                  {source.licence}
                </a>
              </p>
            </li>
          ))}
        </ul>
        <p className="rounded-[16px] bg-pg-ice px-4 py-3 text-[15px]!" data-testid="credit-edrdg-statement">
          {t.edrdg.before}
          <ExternalLink href={EDRDG_LINKS.jmdict}>JMdict/EDICT</ExternalLink>
          {t.edrdg.between}
          <ExternalLink href={EDRDG_LINKS.kanjidic}>KANJIDIC</ExternalLink>
          {t.edrdg.afterFiles}
          <ExternalLink href={EDRDG_LINKS.group}>Electronic Dictionary Research and Development Group</ExternalLink>
          {t.edrdg.afterGroup}
          <ExternalLink href={EDRDG_LINKS.licence}>{t.edrdg.licence}</ExternalLink>
          {t.edrdg.end}
        </p>
      </EditorialSection>

      <EditorialSection title={t.oursTitle}>
        <p>
          {t.oursBody}{' '}
          <a href={OPEN_DATA_LICENCE.licenceUrl} target="_blank" rel="noopener noreferrer">
            {OPEN_DATA_LICENCE.licence}
          </a>
        </p>
        <ul className="list-none! pl-0! flex flex-wrap gap-2">
          {JLPT_LISTS.map((item) => (
            <li key={item.level}>
              <Link href={`/vocabulario/jlpt/${item.level}`} className="pg-chip no-underline!" data-tone="sky">
                {t.listsLink} · {item.level.toUpperCase()}
              </Link>
            </li>
          ))}
        </ul>
      </EditorialSection>
    </EditorialPage>
  );
}
