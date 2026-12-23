import { Link } from 'wouter';
import { JLPT_LISTS } from '../../data/jlptLists';
import { useStrings } from '../../contexts/LocaleContext';

/** The full generated JLPT lists, one page per level, for the pages that show only part of them. */
export function JlptListLinks() {
  const t = useStrings().jlpt;
  return (
    <section className="grid gap-4" aria-labelledby="jlpt-lists" data-testid="jlpt-lists">
      <div>
        <h2 id="jlpt-lists" className="pg-section-title">{t.library.title}</h2>
        <p className="text-(--color-text-secondary)">{t.library.body}</p>
      </div>
      <ul className="nb-levels">
        {JLPT_LISTS.map(list => (
          <li key={list.level}>
            <Link href={`/vocabulario/jlpt/${list.level}`} data-testid={`jlpt-list-${list.level}`}>
              <span className="font-hand text-[34px] lg:text-[46px] leading-none text-pg-red-ink" aria-hidden="true">{list.level.toUpperCase()}</span>
              <span className="leading-snug">{t.list.levelLink(list.level.toUpperCase(), list.words, list.kanji)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
