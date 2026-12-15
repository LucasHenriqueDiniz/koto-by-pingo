import { Link } from 'wouter';
import { PageHeader } from '../components/ui/PageHeader';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { usePageSEO } from '../hooks/usePageSEO';
import { formatGuideDate, guides } from '../data/guides';

export function GuidesPage() {
  usePageSEO(
    'Guias de japonês para brasileiros',
    'Guias em português sobre pronúncia do hiragana, katakana e palavras vindas do português, e como funciona o JLPT N5.',
  );

  return (
    <div>
      <PageHeader title="Guias" description="Leituras curtas para entender o que você treina no Pingo Japonês." />

      <div className="max-w-6xl mx-auto px-5 lg:px-10 py-8 space-y-6">
        <p className="text-sm text-(--color-text-secondary) leading-relaxed max-w-2xl">
          Os treinos ensinam pela repetição; os guias explicam o porquê. Cada um parte de uma dúvida comum de quem fala
          português e aponta para o treino do Pingo Japonês que pratica aquele ponto.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {guides.map(guide => (
            <Link
              key={guide.slug}
              href={`/guias/${guide.slug}`}
              className="bg-card border border-border rounded-2xl p-6 flex flex-col gap-3 hover:border-primary hover:shadow-sm transition-all"
              data-testid={`guide-card-${guide.slug}`}
            >
              <h2 className="font-heading text-lg font-bold text-foreground leading-snug">{guide.title}</h2>
              <p className="text-sm text-(--color-text-secondary) leading-relaxed flex-1">{guide.summary}</p>
              <div className="flex items-center justify-between text-xs text-(--color-text-secondary)">
                <span>Atualizado em {formatGuideDate(guide.updatedAt)}</span>
                <span className="flex items-center gap-1 text-primary font-bold">
                  Ler <MaterialIcon name="arrow_forward" size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
