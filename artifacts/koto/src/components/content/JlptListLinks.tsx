import { Head } from '../kit';
import { LevelCards } from './LevelCards';
import { JLPT_LISTS } from '../../data/jlptLists';
import { useStrings } from '../../contexts/LocaleContext';

/** The full generated JLPT lists, one page per level, for the pages that show only part of them. The block around it takes its
 * name from `jlpt-lists`. */
export function JlptListLinks() {
  const t = useStrings().jlpt;
  return (
    <div className="grid gap-6" data-testid="jlpt-lists">
      <Head id="jlpt-lists" title={t.library.title}>{t.library.body}</Head>
      <LevelCards lists={JLPT_LISTS} testIdPrefix="jlpt-list" />
    </div>
  );
}
