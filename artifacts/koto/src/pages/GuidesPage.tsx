import { Link } from 'wouter';
import { PageHeader } from '../components/ui/PageHeader';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { BoardScene } from '../components/notebook/HeaderScenes';
import { usePageSEO } from '../hooks/usePageSEO';
import { formatGuideDate, guides } from '../data/guides';
import { useStrings } from '../contexts/LocaleContext';

/** What is written on the cover of each guide. */
const COVERS: Record<string, string> = {
  'hiragana-pronuncia-para-brasileiros': 'ら',
  'katakana-palavras-do-portugues': 'カ',
  'jlpt-n5-como-funciona': 'N5',
};

/** "To read", and what two of the guides are about. */
const BOARD = ['よむ', 'ら', 'カ'];

export function GuidesPage() {
  const t = useStrings();
  usePageSEO(
    'Guias de japonês para brasileiros',
    'Guias em português sobre pronúncia do hiragana, katakana e palavras vindas do português, e como funciona o JLPT N5.',
  );

  return (
    <div>
      <PageHeader
        title="Guias"
        description="Leituras curtas para entender o que você treina no Pingo Japonês."
        crumbs={[{ label: t.common.nav.home, href: '/' }, { label: 'Guias' }]}
        scene={<BoardScene words={BOARD} />}
      />

      <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 pg-page">
        <p className="pg-lead max-w-[84ch]">
          Os treinos ensinam pela repetição; os guias explicam o porquê. Cada um parte de uma dúvida comum de quem fala
          português e aponta para o treino do Pingo Japonês que pratica aquele ponto.
        </p>

        <div className="grid gap-9 md:grid-cols-3 md:gap-8 lg:gap-12">
          {guides.map(guide => (
            <Link
              key={guide.slug}
              href={`/guias/${guide.slug}`}
              className="group grid grid-cols-[104px_minmax(0,1fr)] md:grid-cols-1 gap-x-5 gap-y-2.5 md:gap-y-3 content-start"
              data-testid={`guide-card-${guide.slug}`}
            >
              <span className="nb-cover max-md:row-span-2 md:mb-2" aria-hidden="true"><span lang="ja">{COVERS[guide.slug] ?? '本'}</span></span>
              <h2 className="text-xl leading-snug max-md:self-end group-hover:underline decoration-pg-red decoration-2 underline-offset-4">{guide.title}</h2>
              <p className="max-md:order-1 max-md:col-span-2 text-(--color-text-secondary) leading-relaxed">{guide.summary}</p>
              <div className="flex flex-wrap items-center justify-between gap-x-3 content-start text-[15px] text-(--color-text-secondary)">
                <span>Atualizado em {formatGuideDate(guide.updatedAt)}</span>
                <span className="flex items-center gap-1 font-bold text-foreground">
                  Ler <MaterialIcon name="arrow_forward" size={18} className="text-pg-red-ink transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
