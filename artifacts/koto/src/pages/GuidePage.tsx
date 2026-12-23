import { Link, useParams } from 'wouter';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { AdSlot } from '../components/ads/AdSlot';
import { usePageSEO } from '../hooks/usePageSEO';
import { formatGuideDate, getGuideBySlug } from '../data/guides';
import type { GuideBlock } from '../types/guides';
import { PageHeader } from '../components/ui/PageHeader';
import { Sticker } from '../components/practice/Sticker';
import { useStrings } from '../contexts/LocaleContext';

function Block({ block }: { block: GuideBlock }) {
  switch (block.kind) {
    case 'paragraph':
      return <p>{block.text}</p>;
    case 'list': {
      const ListTag = block.ordered ? 'ol' : 'ul';
      return (
        <ListTag>
          {block.items.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ListTag>
      );
    }
    case 'table':
      return (
        <div className="overflow-x-auto border border-pg-line-2 rounded-xl">
          <table className="w-full text-[15px] leading-normal text-left">
            {block.caption && <caption className="caption-top text-[13px] font-bold text-(--color-text-secondary) px-4 pt-3 text-left">{block.caption}</caption>}
            <thead className="bg-pg-ice">
              <tr>
                {block.head.map(cell => (
                  <th key={cell} scope="col" className="px-4 py-2.5 font-black text-foreground whitespace-nowrap">{cell}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map(row => (
                <tr key={row.join('|')} className="border-t border-pg-line-2">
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
        <aside className="pg-tip">
          <Sticker pose="happy" />
          <div>
            <p className="pg-tip-title">
              <MaterialIcon name="lightbulb" filled size={16} />
              {block.title}
            </p>
            <p className="pg-tip-text">{block.text}</p>
          </div>
        </aside>
      );
  }
}

export function GuidePage() {
  const t = useStrings();
  const { slug } = useParams<{ slug: string }>();
  const guide = slug ? getGuideBySlug(slug) : undefined;

  usePageSEO(guide?.title ?? 'Guia não encontrado', guide?.description, { notFound: !guide });

  if (!guide) {
    return (
      <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10">
        <div className="pg-empty">
          <Sticker pose="crying" eager className="w-36 h-auto" />
          <h1 className="pg-h2">Guia não encontrado</h1>
          <p className="pg-lead">Verifique o link ou escolha um dos guias disponíveis.</p>
          <Link href="/guias" className="pg-btn pg-btn-primary">
            <MaterialIcon name="arrow_back" size={20} />
            Ver guias
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title={guide.title}
        description={`Atualizado em ${formatGuideDate(guide.updatedAt)}`}
        crumbs={[{ label: t.common.nav.home, href: '/' }, { label: 'Guias', href: '/guias' }, { label: guide.title }]}
      />
      {/* TODO(audit B1): author byline. /sobre names who makes the site, but a byline says who wrote
          or checked this guide, so no name goes here until the owner has read it and signs it. */}

      <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 pg-hub">
        <article className="pg-hub-main">
          <div className="pg-panel pg-prose block!">
            {guide.intro.map(paragraph => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {guide.sections.map(section => (
              <section key={section.heading} className="mt-[1.8em] grid gap-4">
                <h2 className="mt-0!">{section.heading}</h2>
                {section.blocks.map((block, index) => (
                  <Block key={index} block={block} />
                ))}
              </section>
            ))}
          </div>

          <AdSlot slot="banner" />
        </article>

        <aside className="pg-hub-rail">
          <section className="pg-panel" aria-labelledby="guide-practice">
            <h2 id="guide-practice" className="pg-panel-title text-[17px]">
              <MaterialIcon name="bolt" filled size={24} className="text-pg-red" />
              Pratique no Pingo Japonês
            </h2>
            <ul className="grid gap-2">
              {guide.practice.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="pg-card-link flex items-center justify-between gap-3 px-4 py-3 text-[15px] font-extrabold text-foreground">
                    {link.label}
                    <MaterialIcon name="arrow_forward" size={20} className="text-pg-sky-ink flex-shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {guide.sources.length > 0 && (
            <section className="pg-panel" aria-labelledby="guide-sources">
              <h2 id="guide-sources" className="pg-panel-title text-[17px]">
                <MaterialIcon name="link" size={24} className="text-pg-sky" />
                Fontes
              </h2>
              <ul className="grid gap-2 text-[14px] font-semibold text-(--color-text-secondary)">
                {guide.sources.map(source => (
                  <li key={source.href}>
                    <a href={source.href} target="_blank" rel="noopener noreferrer" className="text-pg-sky-ink font-bold underline underline-offset-2">
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}
