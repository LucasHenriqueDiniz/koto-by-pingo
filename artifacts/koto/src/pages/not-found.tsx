import { Link } from 'wouter';
import { Head, PlaceTop, Surface } from '@/components/kit';
import { AreaShelf } from '@/components/landing/AreaShelf';
import { Sticker } from '@/components/practice/Sticker';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { useStrings } from '@/contexts/LocaleContext';
import { usePageSEO } from '@/hooks/usePageSEO';

/** An address the site does not have: Pingo lost in the bamboo forest, and the ways out of it. */
export default function NotFound() {
  const t = useStrings().common;
  usePageSEO(t.notFound.seoTitle, t.notFound.seoDescription, { notFound: true });

  return (
    <div className="k-page" data-testid="page-not-found">
      <PlaceTop
        crumbs={[{ label: t.nav.home, href: '/' }, { label: t.notFound.seoTitle }]}
        place="bamboos"
        badge="404"
        title={t.notFound.seoTitle}
        lead={<p>{t.notFound.message}</p>}
        pingo={<Sticker pose="crying" eager className="w-full h-auto" />}
      />
      <Surface on="wood" labelledBy="not-found-where" last>
        <Head id="not-found-where" title={t.notFound.whereTo} />
        <AreaShelf />
        <div className="flex flex-wrap gap-3">
          <Link href="/trilha" className="pg-btn pg-btn-primary">
            <MaterialIcon name="route" size={20} />
            {t.notFound.goToPath}
          </Link>
          <Link href="/" className="pg-btn">
            <MaterialIcon name="home" filled size={20} />
            {t.notFound.backHome}
          </Link>
        </div>
      </Surface>
    </div>
  );
}
