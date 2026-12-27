import { useMemo, useState, type CSSProperties } from 'react';
import { Link } from 'wouter';
import { vocabulary, categories, categoryLabel } from '../data/vocabulary';
import type { VocabularyWord } from '../types/vocabulary';
import { Notebook, NumberNotes, PageTop, Sheet, Surface } from '../components/kit';
import { VoiceButton } from '../components/voice/VoiceButton';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { WordListCard } from '../components/vocabulary/WordListCard';
import { EndOfPageAd } from '../components/ads/AdSlot';
import { Stamp } from '../components/notebook/Stamp';
import { Sticker } from '../components/practice/Sticker';
import { usePageSEO } from '../hooks/usePageSEO';
import { HubGuide } from '../components/content/HubGuide';
import { HUB_GUIDES } from '../data/hubGuides';
import { getWordProgressMap } from '../services/progress/progress.local';
import type { WordProgressRecord } from '../services/progress/progress.types';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { useSpeak } from '../hooks/useSpeak';
import { meaningIn } from '../strings/locale';
import { searchKey } from '../utils/search';
import { JlptListLinks } from '../components/content/JlptListLinks';

const LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'];
const PAGE_SIZE_GRID = 12;
const PAGE_SIZE_LIST = 10;

type Status = 'mastered' | 'learning' | 'new';

function statusOf(word: VocabularyWord, map: Record<string, WordProgressRecord>): Status {
  const rec = map[word.id];
  if (!rec || rec.attempts === 0) return 'new';
  if (rec.attempts >= 5 && rec.correct / rec.attempts >= 0.85) return 'mastered';
  return 'learning';
}

function masteryOf(word: VocabularyWord, map: Record<string, WordProgressRecord>): number {
  const rec = map[word.id];
  if (!rec || rec.attempts === 0) return 0;
  return Math.max(1, Math.round((rec.correct / rec.attempts) * 5));
}

export function VocabularyLibraryPage() {
  const strings = useStrings();
  const t = strings.vocabulary;
  const lib = t.library;
  const { locale } = useLocale();
  const speak = useSpeak();
  const labelOf = (category: string) => categoryLabel(t.categories, category);
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState('N5');
  const [category, setCategory] = useState('todas');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [page, setPage] = useState(1);

  usePageSEO(lib.seoTitle, lib.seoDescription);

  const progressMap = useMemo(() => getWordProgressMap(), []);
  // Only the levels that have words get a tab, in JLPT order.
  const levels = useMemo(() => LEVELS.filter(lv => vocabulary.some(w => w.level === lv)), []);

  const levelWords = useMemo(() => vocabulary.filter(w => w.level === level), [level]);
  const masteredCount = levelWords.filter(w => statusOf(w, progressMap) === 'mastered').length;
  const learningCount = levelWords.filter(w => statusOf(w, progressMap) === 'learning').length;
  const newCount = levelWords.filter(w => statusOf(w, progressMap) === 'new').length;

  const filtered = useMemo(() => {
    const q = searchKey(query.trim());
    return levelWords.filter(w => {
      if (category !== 'todas' && w.category !== category) return false;
      if (!q) return true;
      return [w.japanese, w.kana, w.romaji, meaningIn(w, locale)].some(field => searchKey(field).includes(q));
    });
  }, [levelWords, query, category, locale]);

  const pageSize = view === 'grid' ? PAGE_SIZE_GRID : PAGE_SIZE_LIST;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const resetPage = () => setPage(1);
  const hasActiveFilter = category !== 'todas' || !!query.trim();
  const clearFilters = () => { setCategory('todas'); setQuery(''); resetPage(); };

  return (
    <div className="k-page">
      <PageTop
        title={lib.title}
        lead={lib.description}
        crumbs={[{ label: strings.common.nav.home, href: '/' }, { label: lib.title }]}
        pose="showing"
        board="本"
      >
        <Link href="/vocabulario/treinar" className="pg-btn pg-btn-primary" data-testid="vocab-train-cta">
          {lib.practiceCta}
          <MaterialIcon name="arrow_forward" size={20} />
        </Link>
      </PageTop>

      <Surface on="wood">
        <Notebook className="grid grid-cols-[minmax(0,1fr)] gap-7">
          {/* The word bank of the level: its numbers and the search. */}
          <section className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-2 lg:gap-16 lg:items-end" aria-labelledby="vocab-bank">
            <div className="grid grid-cols-[minmax(0,1fr)] gap-3">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <h2 id="vocab-bank" className="pg-section-title">{lib.wordBank}</h2>
                <div className="flex gap-2" role="group" aria-label={lib.levelLabel}>
                  {levels.map(lv => (
                    <button
                      key={lv}
                      type="button"
                      onClick={() => { setLevel(lv); resetPage(); }}
                      aria-pressed={level === lv}
                      className="pg-chip"
                      data-testid={`vocab-level-${lv}`}
                    >
                      {lv} <span className="font-normal">({vocabulary.filter(w => w.level === lv).length})</span>
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-(--color-text-secondary)">
                {levelWords.length}{lib.wordCountSuffix(levelWords.length)}{masteredCount}{lib.masteredCountSuffix(masteredCount)}
              </p>
              <NumberNotes
                items={[
                  { value: masteredCount, label: lib.stats.mastered },
                  { value: learningCount, label: lib.stats.learning },
                  { value: newCount, label: lib.stats.new },
                ]}
              />
            </div>

            <label className="pg-field">
              <MaterialIcon name="search" size={24} className="text-(--color-text-secondary) flex-shrink-0" />
              <input
                value={query}
                onChange={e => { setQuery(e.target.value); resetPage(); }}
                className="text-[19px]!"
                placeholder={lib.searchPlaceholder}
                aria-label={lib.searchPlaceholder}
                type="search"
                data-testid="vocab-search"
              />
              {query && (
                <button type="button" onClick={() => { setQuery(''); resetPage(); }} className="pg-key" aria-label={lib.clearFilter}>
                  <MaterialIcon name="close" size={22} />
                </button>
              )}
            </label>
          </section>

          <section className="grid grid-cols-[minmax(0,1fr)] gap-6" aria-label={lib.wordBank}>
            {/* Categories and the view */}
            <div className="flex items-start justify-between gap-3.5">
              <div className="nb-chips" role="group" aria-label={lib.categoryLabel}>
                <button type="button" onClick={() => { setCategory('todas'); resetPage(); }} aria-pressed={category === 'todas'} className="pg-chip">
                  {lib.allCategories}
                </button>
                {categories.map(cat => (
                  <button key={cat} type="button" onClick={() => { setCategory(cat); resetPage(); }} aria-pressed={category === cat} className="pg-chip">
                    {labelOf(cat)}
                  </button>
                ))}
              </div>

              <div className="flex gap-1.5 flex-shrink-0" role="group" aria-label={lib.viewLabel}>
                <button type="button" onClick={() => { setView('grid'); resetPage(); }} aria-pressed={view === 'grid'} className="pg-chip w-11 justify-center px-0!" aria-label={lib.gridView}>
                  <MaterialIcon name="grid_view" size={21} />
                </button>
                <button type="button" onClick={() => { setView('list'); resetPage(); }} aria-pressed={view === 'list'} className="pg-chip w-11 justify-center px-0!" aria-label={lib.listView}>
                  <MaterialIcon name="view_list" size={21} />
                </button>
              </div>
            </div>

            <VoiceButton className="justify-self-start" />

            {hasActiveFilter && (
              <p className="flex flex-wrap items-center gap-x-4 border-y border-pg-line-2 min-h-12">
                <span className="flex-1" role="status">
                  <strong>{lib.filteredCount(filtered.length)}</strong>
                  {category !== 'todas' && ` · ${labelOf(category)}`}
                  {query.trim() && ` · "${query.trim()}"`}
                </span>
                <button type="button" onClick={clearFilters} className="pg-link py-0! cursor-pointer">{lib.clearFilter}</button>
              </p>
            )}

            {pageItems.length === 0 ? (
              <div className="grid justify-items-center gap-3 py-12 text-center">
                <Sticker pose="crying" className="w-24 h-auto" />
                <h3 className="text-[22px]">{lib.emptyTitle}</h3>
                <p className="text-(--color-text-secondary)">{lib.emptyHint}</p>
                <button type="button" onClick={clearFilters} className="pg-btn mt-1">{lib.clearFilters}</button>
              </div>
            ) : view === 'grid' ? (
              <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-7 lg:gap-x-7 lg:gap-y-9">
                {pageItems.map(word => {
                  const status = statusOf(word, progressMap);
                  return (
                    <li key={word.id} className="min-w-0 grid content-start gap-2" data-status={status}>
                      <span lang="ja" className="nb-word">
                        <span className="nb-word-glyph" style={{ '--chars': [...word.japanese].length } as CSSProperties}>{word.japanese}</span>
                        {word.kana !== word.japanese && <span className="text-[15px] lg:text-lg">{word.kana}</span>}
                      </span>
                      <span className="flex items-start justify-between gap-1">
                        <span className="min-w-0 pt-1">
                          <strong className="block text-[17px] leading-snug">{meaningIn(word, locale)}</strong>
                          <span className="block text-[15px] leading-snug text-(--color-text-secondary)">{labelOf(word.category)} · {lib.status[status]}</span>
                        </span>
                        <span className="flex items-center shrink-0">
                          {status === 'mastered' && <Stamp className="w-8 h-auto" tilt={-8} />}
                          <button type="button" onClick={() => speak({ say: word.kana, written: word.japanese }, 0.85)} aria-label={t.wordList.listen(word.kana)} className="pg-key">
                            <MaterialIcon name="volume_up" size={23} />
                          </button>
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <ul className="pg-ruled">
                {pageItems.map(word => (
                  <WordListCard key={word.id} word={word} mastery={masteryOf(word, progressMap)} categoryLabel={labelOf(word.category)} />
                ))}
              </ul>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <nav className="flex justify-center items-center flex-wrap gap-1.5" aria-label={lib.pagesLabel}>
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={safePage === 1}
                  className="pg-btn pg-btn-small w-11 px-0!"
                  aria-label={lib.previousPage}
                >
                  <MaterialIcon name="chevron_left" size={20} />
                </button>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPage(i + 1)}
                    aria-current={safePage === i + 1 ? 'page' : undefined}
                    className={`pg-btn pg-btn-small w-11 px-0! ${safePage === i + 1 ? 'pg-btn-primary' : ''}`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={safePage === totalPages}
                  className="pg-btn pg-btn-small w-11 px-0!"
                  aria-label={lib.nextPage}
                >
                  <MaterialIcon name="chevron_right" size={20} />
                </button>
              </nav>
            )}
          </section>

        </Notebook>
      </Surface>

      <Surface on="wall" labelledBy="jlpt-lists"><JlptListLinks /></Surface>

      <Surface on="wood" last>
        {locale === 'pt-BR' && <Sheet className="k-guide"><HubGuide guide={HUB_GUIDES.vocabulary} /></Sheet>}
        <EndOfPageAd />
      </Surface>
    </div>
  );
}
