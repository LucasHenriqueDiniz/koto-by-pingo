import { useEffect, useMemo, useState, useCallback } from 'react';
import { MaterialIcon, type MaterialIconName } from '../components/ui/MaterialIcon';
import { vocabulary, categories, categoryLabel } from '../data/vocabulary';
import type { VocabularyTrainingMode, VocabularyWord } from '../types/vocabulary';
import { FlashcardMode } from '../components/vocabulary/FlashcardMode';
import { WordSelectionMode } from '../components/vocabulary/WordSelectionMode';
import { MatchingPairsMode } from '../components/vocabulary/MatchingPairsMode';
import { TranslationQuizMode } from '../components/vocabulary/TranslationQuizMode';
import { PageHeader } from '../components/ui/PageHeader';
import { AdSlot } from '../components/ads/AdSlot';
import { SessionBar } from '../components/practice/SessionBar';
import { PracticeHead, PracticeLayout, PingoTip, SessionCard } from '../components/practice/PracticeLayout';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '../components/ui/sheet';
import { updatePageSEO } from '../utils/seo';
import { shuffle } from '../utils/scoring';
import {
  getWeakWords,
  getNeverSeenWords,
  getMasteredWords,
  getVocabStats,
} from '../services/progress/progress.local';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useRegisterActiveSession } from '../contexts/ActiveSessionContext';
import { useStrings } from '../contexts/LocaleContext';

type FilterType = 'todos' | 'neverSeen' | 'weak' | 'mastered';

/** The copy for each mode lives in the vocabulary catalogue, under train.modes[value]. */
interface ModeMeta {
  value: VocabularyTrainingMode;
  icon: MaterialIconName;
}

const MODE_CARDS: ModeMeta[] = [
  { value: 'flashcards', icon: 'style' },
  { value: 'translation_quiz', icon: 'quiz' },
  { value: 'matching_pairs', icon: 'join_inner' },
  { value: 'word_selection', icon: 'spellcheck' },
];

function getFilteredWords(filter: FilterType, category: string): VocabularyWord[] {
  const weakIds = new Set(getWeakWords(100));
  const neverIds = new Set(getNeverSeenWords());
  const masteredIds = new Set(getMasteredWords());

  let base = [...vocabulary];
  if (category !== 'todos') base = base.filter(w => w.category === category);
  if (filter === 'weak') base = base.filter(w => weakIds.has(w.id));
  else if (filter === 'neverSeen') base = base.filter(w => neverIds.has(w.id));
  else if (filter === 'mastered') base = base.filter(w => masteredIds.has(w.id));

  if (base.length < 4 && filter !== 'todos') {
    return shuffle([...vocabulary]).slice(0, Math.max(base.length, 8));
  }
  return base.length > 0 ? base : vocabulary;
}

export function VocabularyPage() {
  const t = useStrings().vocabulary;
  const train = t.train;
  const [mode, setMode] = useLocalStorage<VocabularyTrainingMode>('vocab_mode', 'flashcards');
  const [category, setCategory] = useState('todos');
  const [filter, setFilter] = useState<FilterType>('todos');
  const [showTranslationHint, setShowTranslationHint] = useLocalStorage('vocab_hint', true);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionTotal, setSessionTotal] = useState(0);
  const [renderKey, setRenderKey] = useState(0);
  const [inMode, setInMode] = useState(false);
  const [showConfig, setShowConfig] = useState(false);
  useRegisterActiveSession(inMode, { focus: true });
  const strings = useStrings();
  const practice = strings.practice;

  useEffect(() => {
    updatePageSEO(train.seoTitle, train.seoDescription);
  }, [train]);

  // Kept while the scope stays the same: a new array on every render made the quiz modes reset the
  // question the moment it was answered (their options are rebuilt when `words` changes).
  const words = useMemo(() => getFilteredWords(filter, category), [filter, category]);
  const stats = getVocabStats();

  const startMode = useCallback((m: VocabularyTrainingMode) => {
    setMode(m);
    setSessionCorrect(0);
    setSessionTotal(0);
    setRenderKey(k => k + 1);
    setInMode(true);
  }, [setMode]);

  const handleCategoryChange = useCallback((cat: string) => {
    setCategory(cat);
    setRenderKey(k => k + 1);
  }, []);

  const handleFilterChange = useCallback((f: FilterType) => {
    setFilter(f);
    setRenderKey(k => k + 1);
  }, []);

  const handleAttempt = useCallback((correct: boolean) => {
    setSessionTotal(t => t + 1);
    if (correct) setSessionCorrect(c => c + 1);
  }, []);

  const renderMode = () => {
    const shared = { words, onAttempt: handleAttempt };
    switch (mode) {
      case 'flashcards':
        return <FlashcardMode key={renderKey} {...shared} />;
      case 'word_selection':
        return <WordSelectionMode key={renderKey} {...shared} showTranslationHint={showTranslationHint} />;
      case 'matching_pairs':
        return <MatchingPairsMode key={renderKey} {...shared} />;
      case 'translation_quiz':
        return <TranslationQuizMode key={renderKey} {...shared} />;
    }
  };

  const activeMeta = MODE_CARDS.find(m => m.value === mode);

  const scopeOptions: { value: FilterType; label: string }[] = [
    { value: 'todos', label: train.config.scopeAll(vocabulary.length) },
    { value: 'neverSeen', label: train.config.scopeNew(stats.neverSeen) },
    { value: 'weak', label: train.config.scopeWeak(stats.weak) },
    { value: 'mastered', label: train.config.scopeMastered(stats.mastered) },
  ];

  const configSheet = (
    <Sheet open={showConfig} onOpenChange={setShowConfig}>
      <SheetContent data-testid="vocab-config-drawer">
        <SheetHeader>
          <SheetTitle>{train.config.title}</SheetTitle>
          <SheetDescription>{train.config.description}</SheetDescription>
        </SheetHeader>
        <div className="mt-6 space-y-5">
          <div className="space-y-2">
            <p className="text-sm font-semibold text-foreground">{train.config.scope}</p>
            <div className="flex gap-1.5 flex-wrap">
              {scopeOptions.map(f => (
                <button
                  key={f.value}
                  onClick={() => handleFilterChange(f.value)}
                  aria-pressed={filter === f.value}
                  className="pg-chip cursor-pointer"
                  data-tone={filter === f.value ? 'sky' : undefined}
                  data-testid={`vocab-filter-${f.value}`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-semibold text-foreground">{train.config.category}</p>
            <div className="flex flex-wrap gap-1.5" data-testid="vocab-categories">
              <button
                onClick={() => handleCategoryChange('todos')}
                aria-pressed={category === 'todos'}
                className="pg-chip cursor-pointer"
                data-tone={category === 'todos' ? 'sky' : undefined}
                data-testid="vocab-category-todos"
              >
                {train.config.allCategories}
              </button>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  aria-pressed={category === cat}
                  className="pg-chip cursor-pointer"
                  data-tone={category === cat ? 'sky' : undefined}
                  data-testid={`vocab-category-${cat}`}
                >
                  {categoryLabel(t.categories, cat)}
                </button>
              ))}
            </div>
          </div>
          {inMode && mode === 'word_selection' && (
            <div className="flex items-center justify-between gap-3 text-sm font-bold text-foreground">
              <span id="vocab-hint-label">{train.translationHint}</span>
              <button
                type="button"
                role="switch"
                aria-checked={showTranslationHint}
                aria-labelledby="vocab-hint-label"
                onClick={() => setShowTranslationHint(v => !v)}
                className={`relative inline-flex h-6 w-11 flex-shrink-0 items-center rounded-full transition-colors ${showTranslationHint ? 'bg-[var(--pg-sky)]' : 'bg-[var(--pg-line-2)]'}`}
                data-testid="hint-toggle"
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${showTranslationHint ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );

  const openConfig = () => setShowConfig(true);
  const scoreLabel = sessionTotal > 0 ? train.sessionScore(sessionCorrect, sessionTotal) : train.wordCount(words.length);
  const modeTitle = activeMeta ? train.modes[activeMeta.value].title : '';
  const scopeLabel = category === 'todos' ? train.config.allCategories : categoryLabel(t.categories, category);

  if (inMode) {
    return (
      <div>
        <SessionBar
          exit={{ onClick: () => setInMode(false) }}
          title={scopeLabel}
          subtitle={scoreLabel}
          action={
            <button type="button" onClick={openConfig} aria-label={train.settings} className="pg-lesson-close" data-testid="vocab-configure-phone">
              <MaterialIcon name="tune" size={24} />
            </button>
          }
        />
        <PracticeLayout
          aside={
            <>
              <SessionCard heading={modeTitle} label={scoreLabel}>
                <button type="button" onClick={() => setInMode(false)} className="pg-btn pg-btn-ghost" data-testid="vocab-back-to-modes">
                  <MaterialIcon name="arrow_back" size={18} />
                  {train.exit}
                </button>
                <button type="button" onClick={openConfig} className="pg-btn pg-btn-sky" data-testid="vocab-configure-header">
                  <MaterialIcon name="tune" size={18} />
                  {train.settings}
                </button>
              </SessionCard>
              <PingoTip>{practice.tips.vocabulary}</PingoTip>
            </>
          }
        >
          <PracticeHead
            crumbs={[
              { label: practice.home, href: '/' },
              { label: t.library.title, href: '/vocabulario' },
              { label: modeTitle },
            ]}
            chips={[{ label: scopeLabel, tone: 'green' }, { label: train.wordCount(words.length) }]}
            title={modeTitle}
          />
          {words.length === 0 ? (
            <p className="pg-statement text-center text-(--color-text-secondary)">{train.noWords}</p>
          ) : (
            renderMode()
          )}
        </PracticeLayout>
        {configSheet}
      </div>
    );
  }

  return (
    <div>
      <PageHeader title={train.title} description={train.description}>
        <button
          onClick={() => setShowConfig(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-card text-foreground text-sm font-medium hover:bg-muted transition-colors"
          data-testid="vocab-configure-header"
        >
          <MaterialIcon name="tune" size={18} />
          {train.settings}
        </button>
      </PageHeader>

      <div className="max-w-6xl mx-auto px-5 lg:px-10 py-8 space-y-7">
        <AdSlot slot="banner" />

        {/* Training modes — Kana-style cards */}
        <section>
          <h2 className="font-heading text-xl font-bold text-foreground mb-4">{train.modesTitle}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MODE_CARDS.map(mc => (
              <button
                key={mc.value}
                onClick={() => startMode(mc.value)}
                className="text-left bg-card border border-border rounded-2xl p-5 flex flex-col gap-3.5 hover:border-primary hover:shadow-sm hover:-translate-y-0.5 transition-all"
                data-testid={`vocab-mode-${mc.value}`}
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-accent flex items-center justify-center text-primary flex-shrink-0">
                    <MaterialIcon name={mc.icon} filled size={22} />
                  </div>
                  <span className="text-[11px] font-bold text-(--color-text-secondary) bg-background border border-border px-2 py-0.5 rounded-full">{train.modes[mc.value].tag}</span>
                </div>
                <div>
                  <h3 className="font-heading text-base font-bold text-foreground mb-0.5">{train.modes[mc.value].title}</h3>
                  <p className="text-xs text-(--color-text-secondary) leading-relaxed">{train.modes[mc.value].desc}</p>
                </div>
                <div className="flex items-center gap-1 text-primary text-sm font-bold">
                  {train.practice}<MaterialIcon name="arrow_forward" size={16} />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Stats row (real) */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div className="bg-card border border-border rounded-2xl p-5 flex items-center gap-4">
            <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center text-primary flex-shrink-0">
              <MaterialIcon name="menu_book" filled size={22} />
            </div>
            <div>
              <div className="font-heading text-2xl font-extrabold text-foreground">{words.length}</div>
              <div className="text-xs text-(--color-text-secondary) font-semibold mt-0.5">{train.stats.available}</div>
            </div>
          </div>
          <div className="bg-card border border-border rounded-2xl p-5 flex items-center gap-4">
            <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center text-primary flex-shrink-0">
              <MaterialIcon name="bolt" filled size={22} />
            </div>
            <div>
              <div className="font-heading text-2xl font-extrabold text-foreground">{stats.weak}</div>
              <div className="text-xs text-(--color-text-secondary) font-semibold mt-0.5">{train.stats.weak}</div>
            </div>
          </div>
          <div className="bg-card border border-border rounded-2xl p-5 flex items-center gap-4">
            <div className="w-10 h-10 bg-[hsl(var(--tertiary))]/15 rounded-xl flex items-center justify-center text-[hsl(var(--tertiary))] flex-shrink-0">
              <MaterialIcon name="check_circle" filled size={22} />
            </div>
            <div>
              <div className="font-heading text-2xl font-extrabold text-[hsl(var(--tertiary))]">{stats.mastered}</div>
              <div className="text-xs text-(--color-text-secondary) font-semibold mt-0.5">{train.stats.mastered}</div>
            </div>
          </div>
        </section>
      </div>

      {configSheet}
    </div>
  );
}
