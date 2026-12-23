import { useMemo, useState } from 'react';
import { Link, useParams } from 'wouter';
import { PageHeader } from '../components/ui/PageHeader';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { EndOfPageAd } from '../components/ads/AdSlot';
import { usePageSEO } from '../hooks/usePageSEO';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { useSpeak } from '../hooks/useSpeak';
import { JlptDataCredit } from '../components/vocabulary/JlptDataCredit';
import { JLPT_LISTS, isJlptListLevel } from '../data/jlptLists';
import { useJlptList } from '../hooks/useJlptList';
import { meaningIn } from '../strings/locale';
import { searchKey } from '../utils/search';
import type { JlptKanji, JlptListData, JlptWord } from '../types/jlpt';

type Tab = 'words' | 'kanji';

const MAX_WORDS_PER_KANJI = 3;

/**
 * How many words the prerendered page carries: the whole N1 list made a 3.5 MB page. The browser loads
 * the list before its first render (main.tsx), so the visitor sees every word, never a loading line.
 */
const PRERENDERED_WORDS = 200;

function WordRow({ word }: { word: JlptWord }) {
  const speak = useSpeak();
  const { locale } = useLocale();
  const t = useStrings().jlpt.list;
  return (
    <li className="nb-word-row">
      <button type="button" onClick={() => speak(word.kana, 0.85)} className="pg-key" aria-label={t.listen(word.written)}>
        <MaterialIcon name="volume_up" size={22} />
      </button>
      <p className="min-w-0">
        <span lang="ja" className="font-japanese text-[23px] leading-tight">{word.written}</span>
        {word.written !== word.kana && <span lang="ja" className="font-japanese text-base text-pg-red-ink ml-2.5">{word.kana}</span>}
        <span className="block text-[15px] leading-tight text-(--color-text-secondary)">{word.romaji}</span>
      </p>
      <p className="leading-snug">{meaningIn(word, locale)}</p>
    </li>
  );
}

function KanjiCard({ kanji, words }: { kanji: JlptKanji; words: JlptWord[] }) {
  const { locale } = useLocale();
  const t = useStrings().jlpt.list;
  return (
    <li>
      <div className="nb-entry" data-tall>
        <span className="nb-square">
          <span lang="ja" className="font-japanese">{kanji.character}</span>
          <span className="absolute bottom-1.5 inset-x-0 text-center text-[13px] font-sans font-medium leading-none text-(--color-text-secondary)">{t.strokes(kanji.strokes)}</span>
        </span>
        <div className="nb-entry-text">
          <strong>{meaningIn(kanji, locale)}</strong>
          {kanji.onyomi.length > 0 && (
            <p className="text-[15px]">
              <span className="text-(--color-text-secondary) mr-2">{t.onyomi}</span>
              <span lang="ja" className="font-japanese">{kanji.onyomi.join('、')}</span>
            </p>
          )}
          {kanji.kunyomi.length > 0 && (
            <p className="text-[15px]">
              <span className="text-(--color-text-secondary) mr-2">{t.kunyomi}</span>
              <span lang="ja" className="font-japanese">{kanji.kunyomi.join('、')}</span>
            </p>
          )}
          {words.length > 0 && (
            <div className="pt-1.5">
              <p className="text-[14px] text-(--color-text-secondary)">{t.wordsWithKanji}</p>
              <ul>
                {words.map((word) => (
                  <li key={word.id}>
                    <span lang="ja" className="font-japanese">{word.written}</span>
                    <span lang="ja" className="font-japanese text-[15px] text-pg-red-ink mx-2">{word.kana}</span>
                    <span className="text-[15px] text-(--color-text-secondary)">{meaningIn(word, locale)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </li>
  );
}

/** The list's place while it loads. */
function ListSkeleton({ label }: { label: string }) {
  return (
    <div role="status" aria-label={label} className="grid gap-4">
      <div className="flex gap-3">
        <span className="pg-skeleton h-11 w-32" />
        <span className="pg-skeleton h-11 w-28" />
        <span className="pg-skeleton h-11 flex-1 max-sm:hidden" />
      </div>
      <ul className="nb-word-rows" aria-hidden="true">
        {Array.from({ length: 16 }).map((_, i) => (
          <li key={i} className="nb-word-row">
            <span className="pg-skeleton size-9" />
            <span className="grid gap-1.5"><span className="pg-skeleton h-6 w-3/5" /><span className="pg-skeleton h-3.5 w-2/5" /></span>
            <span className="pg-skeleton h-4 w-4/5" />
          </li>
        ))}
      </ul>
    </div>
  );
}

function ListBody({ data }: { data: JlptListData }) {
  const t = useStrings().jlpt.list;
  const { locale } = useLocale();
  const [tab, setTab] = useState<Tab>('words');
  const [query, setQuery] = useState('');

  const q = searchKey(query.trim());
  const words = useMemo(
    () =>
      q
        ? data.words.filter((word) =>
            [word.written, word.kana, word.romaji, meaningIn(word, locale)].some((field) => searchKey(field).includes(q)),
          )
        : data.words,
    [data.words, q, locale],
  );
  const kanji = useMemo(
    () =>
      q
        ? data.kanji.filter((item) =>
            [item.character, meaningIn(item, locale), ...item.onyomi, ...item.kunyomi].some((field) => searchKey(field).includes(q)),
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
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4">
      {/* Stays at the top while the list goes by. */}
      <div className="sticky top-[var(--app-header-h)] z-10 bg-background py-2.5 flex flex-col sm:flex-row sm:items-center gap-3">
        <div role="tablist" className="flex gap-2 self-start">
          {(['words', 'kanji'] as const).map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className="pg-chip whitespace-nowrap"
              data-testid={`jlpt-tab-${id}`}
            >
              {id === 'words' ? t.tabs.words(data.words.length) : t.tabs.kanji(data.kanji.length)}
            </button>
          ))}
        </div>
        <label className="pg-field mb-1! flex-1 min-h-[52px]!">
          <MaterialIcon name="search" size={24} className="text-(--color-text-secondary) flex-shrink-0" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="text-[19px]!"
            placeholder={t.searchPlaceholder}
            aria-label={t.searchPlaceholder}
            type="search"
            data-testid="jlpt-search"
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} className="pg-key" aria-label={t.clearSearch}>
              <MaterialIcon name="close" size={22} />
            </button>
          )}
        </label>
        <span className="text-(--color-text-secondary) whitespace-nowrap max-sm:hidden" role="status">{t.resultCount(shown, total)}</span>
      </div>

      {shown === 0 ? (
        <p className="py-12 text-center text-(--color-text-secondary)">{t.empty}</p>
      ) : tab === 'words' ? (
        <ul className="nb-word-rows">
          {listedWords.map((word) => (
            <WordRow key={word.id} word={word} />
          ))}
        </ul>
      ) : (
        <ul className="nb-entries" data-columns="2">
          {kanji.map((item) => (
            <KanjiCard key={item.character} kanji={item} words={wordsByKanji.get(item.character) ?? []} />
          ))}
        </ul>
      )}
      {cut && tab === 'words' && (
        <p className="text-center text-(--color-text-secondary)" data-testid="jlpt-prerender-more">
          {t.prerenderMore(words.length - PRERENDERED_WORDS)}
        </p>
      )}
    </div>
  );
}

/** /vocabulario/jlpt/:level — every word and kanji on a JLPT level's list. */
export function JlptListPage() {
  const params = useParams<{ level: string }>();
  const strings = useStrings();
  const t = strings.jlpt.list;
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
      <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 py-16 text-center grid gap-3 justify-items-center">
        <h1 className="pg-h2">{t.notFoundTitle}</h1>
        <p className="pg-lead">{t.notFoundBody}</p>
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          {JLPT_LISTS.map((item) => (
            <Link key={item.level} href={`/vocabulario/jlpt/${item.level}`} className="pg-chip">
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
      <PageHeader
        title={t.title(label)}
        description={t.description(summary.words, summary.kanji)}
        crumbs={[
          { label: strings.common.nav.home, href: '/' },
          { label: strings.common.nav.vocabulary, href: '/vocabulario' },
          { label: `JLPT ${label}` },
        ]}
      >
        <Link href={`/vocabulario/jlpt/${level}/estudar`} className="pg-btn pg-btn-primary" data-testid="jlpt-study-link">
          <MaterialIcon name="school" size={20} />
          {t.studyLink}
        </Link>
      </PageHeader>

      <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 pg-page">
        <section className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16 items-start">
          <div className="grid gap-3 max-w-[78ch] leading-relaxed">
            <p>{t.intro}</p>
            <p>{t.howToUse}</p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-x-8">
            <li><Link href={`/trilha#path-level-${level}`} className="pg-link" data-testid="jlpt-grammar-link">{t.grammarLink(label)}</Link></li>
            <li><Link href="/vocabulario/treinar" className="pg-link">{t.practiceVocabulary}</Link></li>
            <li><Link href="/kanji/treinar" className="pg-link">{t.practiceKanji}</Link></li>
            <li><Link href="/creditos" className="pg-link">{t.creditsLink}</Link></li>
          </ul>
        </section>

        {data ? (
          <ListBody data={data} />
        ) : failed ? (
          <div className="py-12 text-center grid gap-3 justify-items-center">
            <p className="text-(--color-text-secondary)">{t.loadError}</p>
            <button type="button" onClick={retry} className="pg-btn">
              {t.retry}
            </button>
          </div>
        ) : (
          <ListSkeleton label={t.loading} />
        )}

        {otherLevels.length > 0 && (
          <nav aria-label={t.otherLevels} className="grid gap-3">
            <h2 className="pg-section-title">{t.otherLevels}</h2>
            <ul className="nb-levels" data-columns="4">
              {otherLevels.map((item) => (
                <li key={item.level}>
                  <Link href={`/vocabulario/jlpt/${item.level}`}>
                    <span className="font-hand text-[34px] lg:text-[46px] leading-none text-pg-red-ink" aria-hidden="true">{item.level.toUpperCase()}</span>
                    <span className="leading-snug">{t.levelLink(item.level.toUpperCase(), item.words, item.kanji)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <JlptDataCredit />
        <EndOfPageAd />
      </div>
    </div>
  );
}
