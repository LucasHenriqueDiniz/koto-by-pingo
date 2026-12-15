import type { ReactNode } from 'react';
import { Link } from 'wouter';
import { usePageSEO } from '../hooks/usePageSEO';
import { useStrings } from '../contexts/LocaleContext';
import { CREDITED_SOURCES, EDRDG_LINKS, OPEN_DATA_LICENCE } from '../data/credits';
import { JLPT_LISTS } from '../data/jlptLists';

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
      {children}
    </a>
  );
}

/** /creditos — the open data Pingo Japonês uses, with authors and licences (JMdict and KANJIDIC2 require it). */
export function CreditsPage() {
  const t = useStrings().jlpt.credits;
  usePageSEO(t.seoTitle, t.seoDescription);

  return (
    <div className="max-w-6xl mx-auto px-5 lg:px-10 py-10">
      <div className="max-w-2xl space-y-8">
        <header className="space-y-3">
          <h1 className="font-heading text-2xl font-bold text-foreground">{t.title}</h1>
          <p className="text-sm text-[--color-text-secondary] leading-relaxed">{t.intro}</p>
        </header>

        <section className="space-y-4">
          <h2 className="font-heading text-lg font-bold text-foreground">{t.sourcesTitle}</h2>
          <ul className="space-y-3">
            {CREDITED_SOURCES.map((source) => (
              <li key={source.id} className="bg-card border border-card-border rounded-2xl p-4 space-y-1.5" data-testid={`credit-${source.id}`}>
                <p className="font-semibold text-foreground">
                  <a href={source.url} target="_blank" rel="noopener noreferrer" className="hover:text-primary hover:underline">
                    {source.name}
                  </a>
                  <span className="font-normal text-[--color-text-secondary]"> · {source.author}</span>
                </p>
                <p className="text-sm text-[--color-text-secondary]">
                  <span className="font-semibold text-foreground">{t.usedFor}: </span>
                  {t.sources[source.id]}
                </p>
                <p className="text-sm text-[--color-text-secondary]">
                  <span className="font-semibold text-foreground">{t.licence}: </span>
                  <a href={source.licenceUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    {source.licence}
                  </a>
                </p>
              </li>
            ))}
          </ul>
          <p className="text-sm text-[--color-text-secondary] leading-relaxed" data-testid="credit-edrdg-statement">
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
        </section>

        <section className="space-y-3">
          <h2 className="font-heading text-lg font-bold text-foreground">{t.oursTitle}</h2>
          <p className="text-sm text-[--color-text-secondary] leading-relaxed">
            {t.oursBody}{' '}
            <a href={OPEN_DATA_LICENCE.licenceUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
              {OPEN_DATA_LICENCE.licence}
            </a>
          </p>
          <ul className="flex flex-wrap gap-3">
            {JLPT_LISTS.map((item) => (
              <li key={item.level}>
                <Link href={`/vocabulario/jlpt/${item.level}`} className="text-sm font-semibold text-primary hover:underline">
                  {t.listsLink} · {item.level.toUpperCase()}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
