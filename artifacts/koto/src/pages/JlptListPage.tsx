import { useMemo, useState } from 'react';
import { Link, useParams } from 'wouter';
import { PageHeader } from '../components/ui/PageHeader';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { AdSlot } from '../components/ads/AdSlot';
import { usePageSEO } from '../hooks/usePageSEO';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { usePlatform } from '../contexts/PlatformContext';
import { JlptDataCredit } from '../components/vocabulary/JlptDataCredit';
import { JLPT_LISTS, isJlptListLevel } from '../data/jlptLists';
import { useJlptList } from '../hooks/useJlptList';
import { meaningIn } from '../strings/locale';
import type { JlptKanji, JlptListData, JlptWord } from '../types/jlpt';

type Tab = 'words' | 'kanji';

const MAX_WORDS_PER_KANJI = 3;

/**
 * How many words the prerendered page carries: the whole N1 list made a 3.5 MB page. The browser loads
 * the list before its first render (main.tsx), so the visitor sees every word, never a loading line.
 */
const PRERENDERED_WORDS = 200;

function normalise(text: string): string {
  return text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

function WordRow({ word }: { word: JlptWord }) {
  const { speech } = usePlatform();
  const { locale } = useLocale();
  const t = useStrings().jlpt.list;
  return (
    <li className="flex items-center gap-3 px-4 py-3 [content-visibility:auto] [contain-intrinsic-size:auto_64px]">
      <button
        type="button"
        onClick={() => speech.speak(word.kana, 0.85)}
        className="flex-shrink-0 w-9 h-9 rounded-full border border-border flex items-center justify-center text-[--color-text-secondary] hover:border-primary hover:text-primary transition-colors"
        aria-label={t.listen(word.written)}
      >
        <MaterialIcon name="volume_up" size={18} />
      </button>
      <div className="min-w-0 flex-1 sm:flex sm:items-baseline sm:gap-4">
        <div className="sm:w-56 flex-shrink-0">
          <span lang="ja" className="font-japanese text-xl font-bold text-foreground">{word.written}</span>
          {word.written !== word.kana && (
            <span lang="ja" className="font-japanese text-sm text-[--color-text-secondary] ml-2">{word.kana}</span>
          )}
          <span className="block text-xs font-mono text-[--color-text-secondary]">{word.romaji}</span>
        </div>
        <p className="text-sm text-foreground">{meaningIn(word, locale)}</p>
      </div>
    </li>
  );
}

function KanjiCard({ kanji, words }: { kanji: JlptKanji; words: JlptWord[] }) {
  const { locale } = useLocale();
  const t = useStrings().jlpt.list;
  return (
    <li className="bg-card border border-card-border rounded-2xl p-4 flex gap-4 [content-visibility:auto] [contain-intrinsic-size:auto_160px]">
      <div className="flex flex-col items-center flex-shrink-0 w-16">
        <span lang="ja" className="font-japanese text-5xl font-bold text-foreground leading-none">{kanji.character}</span>
        <span className="mt-2 text-[11px] text-[--color-text-secondary]">{t.strokes(kanji.strokes)}</span>
      </div>
      <div className="min-w-0 flex-1 space-y-1.5">
        <p className="text-sm font-semibold text-foreground">{meaningIn(kanji, locale)}</p>
        {kanji.onyomi.length > 0 && (
          <p className="text-xs text-[--color-text-secondary]">
            <span className="font-bold mr-1.5">{t.onyomi}</span>
            <span lang="ja" className="font-japanese">{kanji.onyomi.join('、')}</span>
          </p>
        )}
        {kanji.kunyomi.length > 0 && (
          <p className="text-xs text-[--color-text-secondary]">
            <span className="font-bold mr-1.5">{t.kunyomi}</span>
            <span lang="ja" className="font-japanese">{kanji.kunyomi.join('、')}</span>
          </p>
        )}
        {words.length > 0 && (
          <div className="pt-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[--color-text-secondary]">{t.wordsWithKanji}</p>
            <ul className="text-sm text-foreground">
              {words.map((word) => (
                <li key={word.id}>
                  <span lang="ja" className="font-japanese">{word.written}</span>
                  <span lang="ja" className="font-japanese text-xs text-[--color-text-secondary] mx-1.5">{word.kana}</span>
                  <span className="text-xs text-[--color-text-secondary]">{meaningIn(word, locale)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </li>
  );
}

function ListBody({ data }: { data: JlptListData }) {
  const t = useStrings().jlpt.list;
  const { locale } = useLocale();
  const [tab, setTab] = useState<Tab>('words');
  const [query, setQuery] = useState('');

  const q = normalise(query.trim());
  const words = useMemo(
    () =>
      q
        ? data.words.filter((word) =>
            [word.written, word.kana, word.romaji, meaningIn(word, locale)].some((field) => normalise(field).includes(q)),
          )
        : data.words,
    [data.words, q, locale],
  );
  const kanji = useMemo(
    () =>
      q
        ? data.kanji.filter((item) =>
            [item.character, meaningIn(item, locale), ...item.onyomi, ...item.kunyomi].some((field) => normalise(field).includes(q)),
          )
        : data.kanji,
    [data.kanji, q, locale],
  );
  const wordsByKanji = useMemo(() => {
    const map = new Map<string, JlptWord[]>();
    for (const item of data.kanji) {
      map.set(item.character, data.words.filter((word) => word.written.includes(item.character)).slice(0, MAX_WORDS_PER_KANJI));
    }
    return map;
  }, [data]);

  const shown = tab === 'words' ? words.length : kanji.length;
  const total = tab === 'words' ? data.words.length : data.kanji.length;
  const cut = import.meta.env.SSR && words.length > PRERENDERED_WORDS;
  const listedWords = cut ? words.slice(0, PRERENDERED_WORDS) : words;

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div role="tablist" className="inline-flex bg-card border border-border rounded-full p-1 gap-0.5 self-start">
          {(['words', 'kanji'] as const).map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors ${
                tab === id ? 'bg-primary text-primary-foreground font-extrabold' : 'text-[--color-text-secondary] font-semibold hover:text-foreground'
              }`}
              data-testid={`jlpt-tab-${id}`}
            >
              {id === 'words' ? t.tabs.words(data.words.length) : t.tabs.kanji(data.kanji.length)}
            </button>
          ))}
        </div>
        <div className="flex items-center bg-card border border-border rounded-xl px-3 flex-1 sm:max-w-md focus-within:border-primary transition-colors">
          <MaterialIcon name="search" size={20} className="text-[--color-text-secondary] flex-shrink-0" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="flex-1 border-none py-2.5 px-2 text-sm bg-transparent text-foreground placeholder:text-[--color-text-secondary] outline-none"
            placeholder={t.searchPlaceholder}
            aria-label={t.searchPlaceholder}
            type="search"
            data-testid="jlpt-search"
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} className="text-[--color-text-secondary] hover:text-foreground p-1" aria-label={t.clearSearch}>
              <MaterialIcon name="close" size={18} />
            </button>
          )}
        </div>
        <span className="text-xs text-[--color-text-secondary] sm:ml-auto">{t.resultCount(shown, total)}</span>
      </div>

      {shown === 0 ? (
        <p className="py-12 text-center text-sm text-[--color-text-secondary]">{t.empty}</p>
      ) : tab === 'words' ? (
        <ul className="bg-card border border-card-border rounded-2xl divide-y divide-border">
          {listedWords.map((word) => (
            <WordRow key={word.id} word={word} />
          ))}
        </ul>
      ) : (
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {kanji.map((item) => (
            <KanjiCard key={item.character} kanji={item} words={wordsByKanji.get(item.character) ?? []} />
          ))}
        </ul>
      )}
      {cut && tab === 'words' && (
        <p className="text-center text-sm text-[--color-text-secondary]" data-testid="jlpt-prerender-more">
          {t.prerenderMore(words.length - PRERENDERED_WORDS)}
        </p>
      )}
    </div>
  );
}

/** /vocabulario/jlpt/:level — every word and kanji on a JLPT level's list. */
export function JlptListPage() {
  const params = useParams<{ level: string }>();
  const t = useStrings().jlpt.list;
  const level = isJlptListLevel(params.level) ? params.level : undefined;
  const summary = JLPT_LISTS.find((item) => item.level === level);
  const label = level?.toUpperCase() ?? '';
  const { data, failed, retry } = useJlptList(level);

  usePageSEO(
    summary ? t.seoTitle(label) : t.notFoundTitle,
    summary ? t.seoDescription(label, summary.words, summary.kanji) : undefined,
    { notFound: !summary },
  );

  if (!level || !summary) {
    return (
      <div className="max-w-6xl mx-auto px-5 lg:px-10 py-16 text-center space-y-3">
        <h1 className="font-heading text-2xl font-bold text-foreground">{t.notFoundTitle}</h1>
        <p className="text-sm text-[--color-text-secondary]">{t.notFoundBody}</p>
        <div className="flex justify-center gap-3 pt-2">
          {JLPT_LISTS.map((item) => (
            <Link key={item.level} href={`/vocabulario/jlpt/${item.level}`} className="text-sm font-semibold text-primary hover:underline">
              JLPT {item.level.toUpperCase()}
            </Link>
          ))}
        </div>
      </div>
    );
  }

  const otherLevels = JLPT_LISTS.filter((item) => item.level !== level);

  return (
    <div>
      <PageHeader title={t.title(label)} description={t.description(summary.words, summary.kanji)} />

      <div className="max-w-6xl mx-auto px-5 lg:px-10 py-8 space-y-6">
        <section className="max-w-3xl space-y-3 text-sm text-[--color-text-secondary] leading-relaxed">
          <p>{t.intro}</p>
          <p>{t.howToUse}</p>
          <p className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href={`/vocabulario/jlpt/${level}/estudar`} className="inline-flex items-center gap-1 font-semibold text-primary hover:underline" data-testid="jlpt-study-link">
              <MaterialIcon name="school" size={16} />
              {t.studyLink}
            </Link>
            <Link href={`/trilha#path-level-${level}`} className="inline-flex items-center gap-1 font-semibold text-primary hover:underline" data-testid="jlpt-grammar-link">
              <MaterialIcon name="route" size={16} />
              {t.grammarLink(label)}
            </Link>
            <Link href="/vocabulario/treinar" className="inline-flex items-center gap-1 font-semibold text-primary hover:underline">
              <MaterialIcon name="sports_esports" size={16} />
              {t.practiceVocabulary}
            </Link>
            <Link href="/kanji/treinar" className="inline-flex items-center gap-1 font-semibold text-primary hover:underline">
              <MaterialIcon name="draw" size={16} />
              {t.practiceKanji}
            </Link>
            <Link href="/creditos" className="inline-flex items-center gap-1 font-semibold text-primary hover:underline">
              <MaterialIcon name="info" size={16} />
              {t.creditsLink}
            </Link>
          </p>
        </section>

        {data ? (
          <ListBody data={data} />
        ) : failed ? (
          <div className="py-12 text-center space-y-3">
            <p className="text-sm text-[--color-text-secondary]">{t.loadError}</p>
            <button type="button" onClick={retry} className="px-5 py-2 rounded-full bg-primary text-primary-foreground text-sm font-bold">
              {t.retry}
            </button>
          </div>
        ) : (
          <p className="py-12 text-center text-sm text-[--color-text-secondary]" role="status">{t.loading}</p>
        )}

        {otherLevels.length > 0 && (
          <nav aria-label={t.otherLevels} className="space-y-2">
            <h2 className="font-heading text-base font-bold text-foreground">{t.otherLevels}</h2>
            <ul className="flex flex-wrap gap-3">
              {otherLevels.map((item) => (
                <li key={item.level}>
                  <Link
                    href={`/vocabulario/jlpt/${item.level}`}
                    className="inline-flex px-4 py-2 rounded-full border border-border bg-card text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition-colors"
                  >
                    {t.levelLink(item.level.toUpperCase(), item.words, item.kanji)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <AdSlot slot="banner" />

        <JlptDataCredit />
      </div>
    </div>
  );
}
