import { Link, useParams } from 'wouter';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { AdSlot } from '../components/ads/AdSlot';
import { usePageSEO } from '../hooks/usePageSEO';
import { formatGuideDate, getGuideBySlug } from '../data/guides';
import type { GuideBlock } from '../types/guides';

function Block({ block }: { block: GuideBlock }) {
  switch (block.kind) {
    case 'paragraph':
      return <p className="text-[15px] text-foreground leading-relaxed">{block.text}</p>;
    case 'list': {
      const ListTag = block.ordered ? 'ol' : 'ul';
      return (
        <ListTag className={`${block.ordered ? 'list-decimal' : 'list-disc'} pl-5 space-y-1.5 text-[15px] text-foreground leading-relaxed marker:text-primary`}>
          {block.items.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ListTag>
      );
    }
    case 'table':
      return (
        <div className="overflow-x-auto border border-border rounded-xl">
          <table className="w-full text-sm text-left">
            {block.caption && <caption className="caption-top text-xs text-(--color-text-secondary) px-4 pt-3 text-left">{block.caption}</caption>}
            <thead className="bg-muted/50">
              <tr>
                {block.head.map(cell => (
                  <th key={cell} scope="col" className="px-4 py-2.5 font-bold text-foreground whitespace-nowrap">{cell}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map(row => (
                <tr key={row.join('|')} className="border-t border-border">
                  {row.map((cell, index) => (
                    <td key={index} className="px-4 py-2.5 text-foreground align-top">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'callout':
      return (
        <div className="bg-accent/40 border-l-4 border-primary rounded-r-xl px-4 py-3">
          <p className="text-sm font-bold text-foreground mb-1">{block.title}</p>
          <p className="text-sm text-foreground leading-relaxed">{block.text}</p>
        </div>
      );
  }
}

export function GuidePage() {
  const { slug } = useParams<{ slug: string }>();
  const guide = slug ? getGuideBySlug(slug) : undefined;

  usePageSEO(guide?.title ?? 'Guia não encontrado', guide?.description, { notFound: !guide });

  if (!guide) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center space-y-5">
        <MaterialIcon name="search_off" size={48} className="text-muted-foreground mx-auto" />
        <h1 className="font-heading text-xl font-bold text-foreground">Guia não encontrado</h1>
        <p className="text-sm text-(--color-text-secondary)">Verifique o link ou escolha um dos guias disponíveis.</p>
        <Link
          href="/guias"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-bold hover:opacity-90 transition-opacity"
        >
          <MaterialIcon name="arrow_back" size={18} />
          Ver guias
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto px-4 py-10">
      <nav aria-label="Trilha" className="text-xs text-(--color-text-secondary) mb-4">
        <Link href="/guias" className="hover:text-primary hover:underline">Guias</Link>
        <span className="mx-1.5">/</span>
        <span>{guide.title}</span>
      </nav>

      <header className="mb-8">
        <h1 className="font-heading text-3xl font-bold text-foreground leading-tight mb-3">{guide.title}</h1>
        {/* TODO(audit B1): author byline. The owner has not decided which identity to publish
            (a person or a registered company), so no name goes here until that is settled. */}
        <p className="text-xs text-(--color-text-secondary)">
          Atualizado em <time dateTime={guide.updatedAt}>{formatGuideDate(guide.updatedAt)}</time>
        </p>
      </header>

      <div className="space-y-4 mb-10">
        {guide.intro.map(paragraph => (
          <p key={paragraph} className="text-base text-foreground leading-relaxed">{paragraph}</p>
        ))}
      </div>

      <div className="space-y-10">
        {guide.sections.map(section => (
          <section key={section.heading} className="space-y-4">
            <h2 className="font-heading text-xl font-bold text-foreground">{section.heading}</h2>
            {section.blocks.map((block, index) => (
              <Block key={index} block={block} />
            ))}
          </section>
        ))}
      </div>

      <AdSlot slot="banner" className="my-10" />

      <section className="bg-card border border-border rounded-2xl p-6 space-y-3">
        <h2 className="font-heading text-lg font-bold text-foreground">Pratique no Pingo Japonês</h2>
        <ul className="space-y-2">
          {guide.practice.map(link => (
            <li key={link.href}>
              <Link href={link.href} className="inline-flex items-center gap-1.5 text-sm text-primary font-semibold hover:underline">
                {link.label}
                <MaterialIcon name="arrow_forward" size={16} />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {guide.sources.length > 0 && (
        <section className="mt-8 space-y-2">
          <h2 className="font-heading text-base font-bold text-foreground">Fontes</h2>
          <ul className="list-disc pl-5 space-y-1 text-xs text-(--color-text-secondary)">
            {guide.sources.map(source => (
              <li key={source.href}>
                <a href={source.href} target="_blank" rel="noopener noreferrer" className="hover:text-primary hover:underline">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
