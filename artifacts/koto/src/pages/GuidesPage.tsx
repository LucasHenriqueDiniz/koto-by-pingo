import { Link } from 'wouter';
import { PageHeader } from '../components/ui/PageHeader';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { usePageSEO } from '../hooks/usePageSEO';
import { formatGuideDate, guides } from '../data/guides';
import { useStrings } from '../contexts/LocaleContext';
import { LANDING_ASSETS } from '../constants/landingAssets';
import type { Tone } from '../constants/tones';

const GUIDE_TONES: Tone[] = ['red', 'sky', 'grape', 'green', 'beak'];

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
        art={LANDING_ASSETS.writing}
      />

      <div className="max-w-6xl mx-auto px-5 lg:px-10 pg-page">
        <p className="pg-lead max-w-2xl">
          Os treinos ensinam pela repetição; os guias explicam o porquê. Cada um parte de uma dúvida comum de quem fala
          português e aponta para o treino do Pingo Japonês que pratica aquele ponto.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {guides.map((guide, i) => (
            <Link
              key={guide.slug}
              href={`/guias/${guide.slug}`}
              className="pg-card-link p-6 grid gap-3 content-start"
              data-tone={GUIDE_TONES[i % GUIDE_TONES.length]}
              data-testid={`guide-card-${guide.slug}`}
            >
              <span className="pg-icon-box size-12 rounded-2xl">
                <MaterialIcon name="menu_book" filled size={26} />
              </span>
              <h2 className="text-[20px] font-black text-foreground leading-snug">{guide.title}</h2>
              <p className="text-[15px] font-semibold text-(--color-text-secondary) leading-relaxed">{guide.summary}</p>
              <div className="flex items-center justify-between gap-3 pt-3 mt-auto border-t-2 border-pg-line text-[13px] font-bold text-(--color-text-secondary)">
                <span>Atualizado em {formatGuideDate(guide.updatedAt)}</span>
                <span className="flex items-center gap-1 font-black uppercase tracking-wide text-(--tone-ink)">
                  Ler <MaterialIcon name="arrow_forward" size={18} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
