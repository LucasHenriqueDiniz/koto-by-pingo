import { SewnBook } from '@/components/kit';
import { useStrings } from '@/contexts/LocaleContext';

/** The areas of the site as sewn books side by side: kana, vocabulary, kanji and the mock exams. */
export function AreaShelf() {
  const { learningPath, hero } = useStrings().landing;
  return (
    <ul className="bk-areas">
      <li><SewnBook href="/kana" cover="blue" slip={['あ', 'ア']} title={learningPath.kana.title} text={learningPath.kana.description} /></li>
      <li><SewnBook href="/vocabulario" cover="gold" slip={['本']} title={learningPath.vocabulary.title} text={learningPath.vocabulary.description} /></li>
      <li><SewnBook href="/kanji" cover="green" slip={['字']} title={hero.strip.kanji} /></li>
      <li><SewnBook href="/simulados" cover="red" slip={['問']} title={hero.strip.exams} /></li>
    </ul>
  );
}
