import { Postcard } from '../kit';
import { PLACES } from '../path/places';
import type { JLPT_LISTS } from '../../data/jlptLists';
import { useStrings } from '../../contexts/LocaleContext';

/** The JLPT lists as postcards of the places of the path, on a string. */
export function LevelCards({ lists, testIdPrefix }: { lists: readonly (typeof JLPT_LISTS)[number][]; testIdPrefix?: string }) {
  const t = useStrings().jlpt.list;
  return (
    <ul className="k-string k-levels" data-count={lists.length}>
      {lists.map(list => (
        <li key={list.level}>
          <Postcard
            href={`/vocabulario/jlpt/${list.level}`}
            place={PLACES[list.level].art}
            badge={list.level.toUpperCase()}
            title={t.levelLink(list.level.toUpperCase(), list.words, list.kanji)}
            testId={testIdPrefix && `${testIdPrefix}-${list.level}`}
          />
        </li>
      ))}
    </ul>
  );
}
