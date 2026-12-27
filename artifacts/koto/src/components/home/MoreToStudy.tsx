import { Link } from 'wouter';
import { useStrings } from '../../contexts/LocaleContext';

const AREAS = [
  { href: '/kana', name: 'kana', cover: 'blue', glyph: 'あ' },
  { href: '/kanji', name: 'kanji', cover: 'green', glyph: '字' },
  { href: '/guias', name: 'guides', cover: 'gold', glyph: '読' },
] as const;

/** The areas with no place in the tab bar, at the end of the app's home. On the site the footer leads to them. */
export function MoreToStudy() {
  const t = useStrings();
  const more = t.app.home.more;
  return (
    <section aria-labelledby="home-more" className="hm-more" data-testid="home-more">
      <h2 id="home-more" className="pn">{more.title}</h2>
      <ul>
        {AREAS.map(area => (
          <li key={area.href}>
            <Link href={area.href} className="k-book k-book-wide" data-cover={area.cover} data-testid={`home-more-${area.name}`}>
              <span>
                <strong className="pn">{t.common.nav[area.name]}</strong>
                <span>{more[area.name]}</span>
              </span>
              <span className="k-book-slip" aria-hidden="true" lang="ja">{area.glyph}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
