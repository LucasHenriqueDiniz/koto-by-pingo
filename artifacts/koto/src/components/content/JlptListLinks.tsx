import { Link } from 'wouter';
import { MaterialIcon } from '../ui/MaterialIcon';
import { JLPT_LISTS } from '../../data/jlptLists';
import { useStrings } from '../../contexts/LocaleContext';

/** The full generated JLPT lists, one page per level, for the pages that show only part of them. */
export function JlptListLinks() {
  const t = useStrings().jlpt;
  return (
    <section className="pg-card p-5 grid gap-3" data-testid="jlpt-lists">
      <div>
        <h2 className="text-[18px] font-black text-foreground">{t.library.title}</h2>
        <p className="text-[14px] font-semibold text-(--color-text-secondary)">{t.library.body}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {JLPT_LISTS.map(list => (
          <Link
            key={list.level}
            href={`/vocabulario/jlpt/${list.level}`}
            className="pg-chip hover:border-pg-sky-line"
            data-testid={`jlpt-list-${list.level}`}
          >
            <MaterialIcon name="list_alt" size={16} />
            {t.list.levelLink(list.level.toUpperCase(), list.words, list.kanji)}
          </Link>
        ))}
      </div>
    </section>
  );
}
