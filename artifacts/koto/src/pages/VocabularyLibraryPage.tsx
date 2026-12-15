import { useMemo, useState } from 'react';
import { Link } from 'wouter';
import { vocabulary, categories, categoryLabel } from '../data/vocabulary';
import type { VocabularyWord } from '../types/vocabulary';
import { PageHeader } from '../components/ui/PageHeader';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { WordListCard } from '../components/vocabulary/WordListCard';
import { AdSlot } from '../components/ads/AdSlot';
import { usePageSEO } from '../hooks/usePageSEO';
import { HubGuide } from '../components/content/HubGuide';
import { HUB_GUIDES } from '../data/hubGuides';
import { getWordProgressMap } from '../services/progress/progress.local';
import type { WordProgressRecord } from '../services/progress/progress.types';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { usePlatform } from '../contexts/PlatformContext';
import { meaningIn } from '../strings/locale';
import { JLPT_LISTS } from '../data/jlptLists';
import { LANDING_ASSETS } from '../constants/landingAssets';
import type { Tone } from '../constants/tones';

/** Keyed by the stored category value; the labels live in the vocabulary catalogue. */
const categoryEmoji: Record<string, string> = {
  saudações: '👋',
  números: '🔢',
  família: '👨‍👩‍👧',
  comida: '🍱',
  cores: '🎨',
  tempo: '🕐',
  lugares: '📍',
  verbos: '⚡',
  adjetivos: '✨',
};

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

/** A word's status in a tone: mastered green, learning sky, new plain. */
const STATUS_STYLES: Record<Status, { tone?: Tone }> = {
  mastered: { tone: 'green' },
  learning: { tone: 'sky' },
  new: {},
};

export function VocabularyLibraryPage() {
  const strings = useStrings();
  const t = strings.vocabulary;
  const jlptStrings = strings.jlpt;
  const lib = t.library;
  const { locale } = useLocale();
  const { speech } = usePlatform();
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
    const q = query.trim().toLowerCase();
    return levelWords.filter(w => {
      if (category !== 'todas' && w.category !== category) return false;
      if (!q) return true;
      return (
        w.japanese.toLowerCase().includes(q) ||
        w.kana.toLowerCase().includes(q) ||
        w.romaji.toLowerCase().includes(q) ||
        meaningIn(w, locale).toLowerCase().includes(q)
      );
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
    <div>
      <PageHeader
        title={lib.title}
        description={lib.description}
        crumbs={[{ label: strings.common.nav.home, href: '/' }, { label: lib.title }]}
        art={LANDING_ASSETS.showing}
      >
        <Link href="/vocabulario/treinar" className="pg-btn pg-btn-primary" data-testid="vocab-train-cta">
          <MaterialIcon name="sports_esports" filled size={20} />
          {lib.practiceCta}
        </Link>
      </PageHeader>

      <div className="max-w-6xl mx-auto px-5 lg:px-10 pg-page">
        {/* The word bank of the level: its numbers and the search. */}
        <section className="pg-panel" aria-labelledby="vocab-bank">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
            <div className="min-w-0">
              <h2 id="vocab-bank" className="pg-panel-title">
                <MaterialIcon name="menu_book" filled size={26} className="text-pg-beak" />
                {lib.wordBank}
              </h2>
              <p className="text-[14px] font-semibold text-(--color-text-secondary) mt-1">
                {levelWords.length}{lib.wordCountSuffix(levelWords.length)}{masteredCount}{lib.masteredCountSuffix(masteredCount)}
              </p>
            </div>
            <div className="flex gap-2" role="group" aria-label={lib.levelLabel}>
              {levels.map(lv => {
                const count = vocabulary.filter(w => w.level === lv).length;
                return (
                  <button
                    key={lv}
                    type="button"
                    onClick={() => { setLevel(lv); resetPage(); }}
                    aria-pressed={level === lv}
                    className="pg-chip"
                    data-testid={`vocab-level-${lv}`}
                  >
                    {lv} <span className="opacity-70 font-bold">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div className="pg-tile" data-tone="green">
              <strong>{masteredCount}</strong>
              <span>{lib.stats.mastered}</span>
            </div>
            <div className="pg-tile" data-tone="sky">
              <strong>{learningCount}</strong>
              <span>{lib.stats.learning}</span>
            </div>
            <div className="pg-tile">
              <strong>{newCount}</strong>
              <span>{lib.stats.new}</span>
            </div>
          </div>

          <label className="pg-field mb-1">
            <MaterialIcon name="search" size={22} className="text-(--color-text-secondary) flex-shrink-0" />
            <input
              value={query}
              onChange={e => { setQuery(e.target.value); resetPage(); }}
              className="flex-1 min-w-0 border-none py-2 text-[16px] font-semibold bg-transparent text-foreground placeholder:text-(--color-text-secondary) outline-none"
              placeholder={lib.searchPlaceholder}
              aria-label={lib.searchPlaceholder}
              type="search"
              data-testid="vocab-search"
            />
            {query && (
              <button
                type="button"
                onClick={() => { setQuery(''); resetPage(); }}
                className="pg-btn pg-btn-small pg-btn-ghost px-3"
                aria-label={lib.clearFilter}
              >
                <MaterialIcon name="close" size={18} />
              </button>
            )}
          </label>
        </section>

        {/* The full generated JLPT lists, one page per level */}
        <section className="pg-card p-5 grid gap-3" data-testid="vocab-jlpt-lists">
          <div>
            <h2 className="text-[18px] font-black text-foreground">{jlptStrings.library.title}</h2>
            <p className="text-[14px] font-semibold text-(--color-text-secondary)">{jlptStrings.library.body}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {JLPT_LISTS.map(list => (
              <Link
                key={list.level}
                href={`/vocabulario/jlpt/${list.level}`}
                className="pg-chip hover:border-pg-sky-line"
                data-testid={`vocab-jlpt-list-${list.level}`}
              >
                <MaterialIcon name="list_alt" size={16} />
                {jlptStrings.list.levelLink(list.level.toUpperCase(), list.words, list.kanji)}
              </Link>
            ))}
          </div>
        </section>

        {/* Categories and the view */}
        <div className="flex items-start justify-between gap-3.5">
          <div className="flex items-center gap-2 flex-wrap" role="group" aria-label={lib.categoryLabel}>
            <button
              type="button"
              onClick={() => { setCategory('todas'); resetPage(); }}
              aria-pressed={category === 'todas'}
              className="pg-chip"
            >
              {lib.allCategories}
            </button>
            {categories.map(cat => {
              const emoji = categoryEmoji[cat] ?? '';
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => { setCategory(cat); resetPage(); }}
                  aria-pressed={category === cat}
                  className="pg-chip"
                >
                  {emoji && <span aria-hidden="true">{emoji}</span>}
                  {labelOf(cat)}
                </button>
              );
            })}
          </div>

          <div className="flex gap-1.5 flex-shrink-0" role="group" aria-label={lib.viewLabel}>
            <button
              type="button"
              onClick={() => { setView('grid'); resetPage(); }}
              aria-pressed={view === 'grid'}
              className="pg-chip size-10 justify-center p-0"
              aria-label={lib.gridView}
            >
              <MaterialIcon name="grid_view" size={20} />
            </button>
            <button
              type="button"
              onClick={() => { setView('list'); resetPage(); }}
              aria-pressed={view === 'list'}
              className="pg-chip size-10 justify-center p-0"
              aria-label={lib.listView}
            >
              <MaterialIcon name="view_list" size={20} />
            </button>
          </div>
        </div>

        {/* Filter status strip */}
        {hasActiveFilter && (
          <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-[16px] border-2 border-pg-sky-line bg-pg-sky-wash" data-tone="sky">
            <MaterialIcon name="filter_list" filled size={20} className="text-pg-sky-ink" />
            <span className="text-[14px] font-extrabold text-pg-sky-ink flex-1">
              {lib.filteredCount(filtered.length)}
              {category !== 'todas' && ` · ${labelOf(category)}`}
              {query.trim() && ` · "${query.trim()}"`}
            </span>
            <button type="button" onClick={clearFilters} className="flex items-center gap-1 text-[13px] font-black uppercase tracking-wide text-pg-sky-ink hover:underline">
              <MaterialIcon name="close" size={16} />
              {lib.clearFilter}
            </button>
          </div>
        )}

        {/* Results */}
        {pageItems.length === 0 ? (
          <div className="pg-panel justify-items-center py-12 text-center">
            <MaterialIcon name="search_off" size={56} className="text-pg-line-2" />
            <h3 className="text-[22px] font-black text-foreground">{lib.emptyTitle}</h3>
            <p className="text-[15px] font-semibold text-(--color-text-secondary)">{lib.emptyHint}</p>
            <button type="button" onClick={clearFilters} className="pg-btn pg-btn-sky pg-btn-small mt-1">
              {lib.clearFilters}
            </button>
          </div>
        ) : view === 'grid' ? (
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
            {pageItems.map(word => {
              const status = statusOf(word, progressMap);
              const s = STATUS_STYLES[status];
              const emoji = categoryEmoji[word.category] ?? '';
              return (
                <div key={word.id} className="pg-card overflow-hidden" data-tone={s.tone}>
                  <div className={`h-1.5 ${s.tone ? 'bg-(--tone)' : 'bg-pg-line'}`} />
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="font-japanese text-3xl font-bold text-foreground leading-none">{word.japanese}</span>
                      <span className="pg-chip text-[11px] px-2 py-0.5 whitespace-nowrap flex-shrink-0">{lib.status[status]}</span>
                    </div>
                    <p className="font-japanese text-[13px] font-bold text-pg-sky-ink mb-1.5">{word.kana}</p>
                    <p className="text-[15px] font-extrabold text-foreground leading-snug">{meaningIn(word, locale)}</p>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-[12px] font-bold text-(--color-text-secondary) whitespace-nowrap truncate">
                        {emoji} {labelOf(word.category)}
                      </span>
                      <button
                        onClick={() => speech.speak(word.kana, 0.85)}
                        aria-label={t.wordList.listen(word.kana)}
                        className="size-9 flex-shrink-0 rounded-full border-2 border-pg-sky-line bg-pg-sky-wash flex items-center justify-center text-pg-sky-ink hover:bg-pg-sky hover:text-white transition-colors"
                      >
                        <MaterialIcon name="volume_up" size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </section>
        ) : (
          <section className="grid grid-cols-1 gap-4">
            {pageItems.map(word => (
              <WordListCard
                key={word.id}
                word={word}
                mastery={masteryOf(word, progressMap)}
                categoryLabel={labelOf(word.category)}
              />
            ))}
          </section>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <nav className="flex justify-center items-center flex-wrap gap-1.5" aria-label={lib.pagesLabel}>
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={safePage === 1}
              className="pg-btn pg-btn-small size-11 p-0"
              aria-label={lib.previousPage}
            >
              <MaterialIcon name="chevron_left" size={20} />
            </button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                aria-current={safePage === i + 1 ? 'page' : undefined}
                className={`pg-btn pg-btn-small size-11 p-0 ${safePage === i + 1 ? 'pg-btn-sky' : ''}`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={safePage === totalPages}
              className="pg-btn pg-btn-small size-11 p-0"
              aria-label={lib.nextPage}
            >
              <MaterialIcon name="chevron_right" size={20} />
            </button>
          </nav>
        )}

        <AdSlot slot="banner" />

        <HubGuide guide={HUB_GUIDES.vocabulary} />
      </div>
    </div>
  );
}
