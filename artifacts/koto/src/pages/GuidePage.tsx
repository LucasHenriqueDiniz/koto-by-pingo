import { Link, useParams } from 'wouter';
import { PageTop, Sheet, Surface } from '../components/kit';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { EndOfPageAd } from '../components/ads/AdSlot';
import { usePageSEO } from '../hooks/usePageSEO';
import { formatGuideDate, getGuideBySlug } from '../data/guides';
import type { GuideBlock } from '../types/guides';
import { Sticker } from '../components/practice/Sticker';
import { useStrings } from '../contexts/LocaleContext';
import { sectionId } from '../utils/sectionId';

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
        <div className="overflow-x-auto">
          <table className="w-full text-base leading-normal text-left border border-pg-line-2">
            {block.caption && <caption className="caption-top text-[15px] text-(--color-text-secondary) pb-2 text-left">{block.caption}</caption>}
            <thead>
              <tr>
                {block.head.map(cell => (
                  <th key={cell} scope="col" className="px-3.5 py-2 font-hand text-[17px] text-pg-red-ink whitespace-nowrap border-l first:border-l-0 border-pg-line-2">{cell}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map(row => (
                <tr key={row.join('|')} className="border-t border-pg-line-2">
                  {row.map((cell, index) => (
                    <td key={index} className="px-3.5 py-2.5 align-top border-l first:border-l-0 border-pg-line-2">{cell}</td>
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
            <p className="pg-tip-title">{block.title}</p>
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
      <div className="k-page">
        <Surface on="wood" last>
          <Sheet className="k-lost">
            <Sticker pose="crying" eager className="w-36 h-auto" />
            <h1 className="pg-h2">Guia não encontrado</h1>
            <p className="pg-lead">Verifique o link ou escolha um dos guias disponíveis.</p>
            <Link href="/guias" className="pg-btn pg-btn-primary">
              <MaterialIcon name="arrow_back" size={20} />
              Ver guias
            </Link>
          </Sheet>
        </Surface>
      </div>
    );
  }

  return (
    <div className="k-page">
      <PageTop
        title={guide.title}
        lead={`Atualizado em ${formatGuideDate(guide.updatedAt)}`}
        crumbs={[{ label: t.common.nav.home, href: '/' }, { label: 'Guias', href: '/guias' }, { label: guide.title }]}
        pose="writing"
      />
      {/* TODO(audit B1): author byline. /sobre names who makes the site, but a byline says who wrote
          or checked this guide, so no name goes here until the owner has read it and signs it. */}

      <Surface on="floor" last>
        <div className="k-lesson">
          <article className="k-lesson-main">
            <Sheet className="pg-prose lg:text-[18.5px]">
              {guide.intro.map(paragraph => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {guide.sections.map(section => (
                <section key={section.heading} id={sectionId(section.heading)} className="mt-[1.9em] grid gap-4 scroll-mt-[calc(var(--app-header-h)+16px)]">
                  <h2 className="mt-0!">{section.heading}</h2>
                  {section.blocks.map((block, index) => (
                    <Block key={index} block={block} />
                  ))}
                </section>
              ))}
            </Sheet>

            <EndOfPageAd />
          </article>

          <aside className="k-lesson-rail">
            <Sheet as="nav" className="max-lg:hidden grid gap-3" aria-labelledby="guide-toc">
              <h2 id="guide-toc" className="text-[17px]! tracking-normal!">{t.common.editorial.tocLabel}</h2>
              <ol className="nb-index max-h-none!" data-plain>
                {guide.sections.map(section => (
                  <li key={section.heading}><a href={`#${sectionId(section.heading)}`}>{section.heading}</a></li>
                ))}
              </ol>
            </Sheet>

            <Sheet as="section" tint="sun" tape="red" className="grid gap-3" aria-labelledby="guide-practice">
              <h2 id="guide-practice" className="text-[17px]! tracking-normal!">Pratique no Pingo Japonês</h2>
              <ul className="pg-ruled">
                {guide.practice.map(link => (
                  <li key={link.href}>
                    <Link href={link.href} className="flex items-center justify-between gap-3 min-h-[52px] py-2 font-bold leading-snug hover:bg-pg-ice">
                      {link.label}
                      <MaterialIcon name="arrow_forward" size={20} className="text-pg-red-ink flex-shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </Sheet>

            {guide.sources.length > 0 && (
              <Sheet as="section" className="grid gap-3" aria-labelledby="guide-sources">
                <h2 id="guide-sources" className="text-[17px]! tracking-normal!">Fontes</h2>
                <ul className="grid text-[15px] leading-snug">
                  {guide.sources.map(source => (
                    <li key={source.href}>
                      <a href={source.href} target="_blank" rel="noopener noreferrer" className="inline-block py-3 text-(--color-text-secondary) underline decoration-pg-line-2 underline-offset-4 hover:text-foreground hover:decoration-pg-red">
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </Sheet>
            )}
          </aside>
        </div>
      </Surface>
    </div>
  );
}
