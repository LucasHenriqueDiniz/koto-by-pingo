import { Link } from 'wouter';
import { PageTop, SewnBook, Sheet, Surface } from '../components/kit';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { usePageSEO } from '../hooks/usePageSEO';
import { formatGuideDate, guides } from '../data/guides';
import { useStrings } from '../contexts/LocaleContext';

/** What is written on the cover of each guide. */
const COVERS: Record<string, string> = {
  'hiragana-pronuncia-para-brasileiros': 'ら',
  'katakana-palavras-do-portugues': 'カ',
  'jlpt-n5-como-funciona': 'N5',
};

/** The covers, one after the other. */
const SHELF = ['blue', 'red', 'green'] as const;

export function GuidesPage() {
  const t = useStrings();
  usePageSEO(
    'Guias de japonês para brasileiros',
    'Guias em português sobre pronúncia do hiragana, katakana e palavras vindas do português, e como funciona o JLPT N5.',
  );

  return (
    <div className="k-page">
      <PageTop
        title="Guias"
        lead="Leituras curtas para entender o que você treina no Pingo Japonês."
        crumbs={[{ label: t.common.nav.home, href: '/' }, { label: 'Guias' }]}
        pose="showing"
        board="よ"
      />

      <Surface on="wood" last>
        <Sheet tape="blue" className="max-w-[720px]">
          <p>
            Os treinos ensinam pela repetição; os guias explicam o porquê. Cada um parte de uma dúvida comum de quem fala
            português e aponta para o treino do Pingo Japonês que pratica aquele ponto.
          </p>
        </Sheet>

        <div className="k-shelf">
          {guides.map((guide, i) => (
            <SewnBook
              key={guide.slug}
              href={`/guias/${guide.slug}`}
              cover={SHELF[i % SHELF.length]}
              heading
              title={guide.title}
              text={guide.summary}
              note={`Atualizado em ${formatGuideDate(guide.updatedAt)}`}
              slip={[COVERS[guide.slug] ?? '本']}
              testId={`guide-card-${guide.slug}`}
            />
          ))}
        </div>
      </Surface>
    </div>
  );
}
