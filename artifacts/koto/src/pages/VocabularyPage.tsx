import { useEffect, useMemo, useState, useCallback } from 'react';
import { MaterialIcon, type MaterialIconName } from '../components/ui/MaterialIcon';
import { vocabulary, categories, categoryLabel } from '../data/vocabulary';
import type { VocabularyTrainingMode } from '../types/vocabulary';
import { FlashcardMode } from '../components/vocabulary/FlashcardMode';
import { WordSelectionMode } from '../components/vocabulary/WordSelectionMode';
import { MatchingPairsMode } from '../components/vocabulary/MatchingPairsMode';
import { TranslationQuizMode } from '../components/vocabulary/TranslationQuizMode';
import { PageHeader } from '../components/ui/PageHeader';
import { EndOfPageAd } from '../components/ads/AdSlot';
import { JlptListLinks } from '../components/content/JlptListLinks';
import { BoardScene } from '../components/notebook/HeaderScenes';
import { ModeList } from '../components/practice/ModeList';
import { Figures } from '../components/ui/Figures';
import { Switch } from '../components/ui/switch';
import { ModeSwitch } from '../components/practice/ModeSwitch';
import { SessionBar } from '../components/practice/SessionBar';
import { PracticeHead, PracticeLayout, PingoTip, SessionCard } from '../components/practice/PracticeLayout';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '../components/ui/sheet';
import { updatePageSEO } from '../utils/seo';
import { wordsInScope, type WordScope } from '../utils/words';
import { getVocabStats } from '../services/progress/progress.local';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useRegisterActiveSession } from '../contexts/ActiveSessionContext';
import { useStrings } from '../contexts/LocaleContext';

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

export function VocabularyPage() {
  const t = useStrings().vocabulary;
  const train = t.train;
  const [mode, setMode] = useLocalStorage<VocabularyTrainingMode>('vocab_mode', 'flashcards');
  const [category, setCategory] = useState('todos');
  const [filter, setFilter] = useState<WordScope>('todos');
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

  // Read when the scope changes and when a drill starts or ends, not on every answer: a word that stops
  // being difficult stays in the drill that is running and is gone from the next one.
  const words = useMemo(() => wordsInScope(filter, category), [filter, category, renderKey, inMode]);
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

  const handleFilterChange = useCallback((f: WordScope) => {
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
  // One pair alone cannot be matched wrong, so its answer would mean nothing.
  const isTooFew = words.length < (mode === 'matching_pairs' ? 2 : 1);

  const scopeOptions: { value: WordScope; label: string }[] = [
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
            <p className="pg-label">{train.config.scope}</p>
            <div className="flex gap-2 flex-wrap">
              {scopeOptions.map(f => (
                <button
                  key={f.value}
                  onClick={() => handleFilterChange(f.value)}
                  aria-pressed={filter === f.value}
                  className="pg-chip"
                  data-testid={`vocab-filter-${f.value}`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <p className="pg-label">{train.config.category}</p>
            <div className="flex flex-wrap gap-2" data-testid="vocab-categories">
              <button
                onClick={() => handleCategoryChange('todos')}
                aria-pressed={category === 'todos'}
                className="pg-chip"
                data-testid="vocab-category-todos"
              >
                {train.config.allCategories}
              </button>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  aria-pressed={category === cat}
                  className="pg-chip"
                  data-testid={`vocab-category-${cat}`}
                >
                  {categoryLabel(t.categories, cat)}
                </button>
              ))}
            </div>
          </div>
          {inMode && mode === 'word_selection' && (
            <div className="flex items-center justify-between gap-3 font-bold">
              <span id="vocab-hint-label">{train.translationHint}</span>
              <Switch checked={showTranslationHint} onCheckedChange={setShowTranslationHint} aria-labelledby="vocab-hint-label" data-testid="hint-toggle" />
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
          title={modeTitle}
          subtitle={`${scopeLabel} · ${scoreLabel}`}
          action={
            <button type="button" onClick={openConfig} aria-label={train.settings} className="pg-lesson-close" data-testid="vocab-configure-phone">
              <MaterialIcon name="tune" size={24} />
            </button>
          }
        />
        <PracticeLayout
          aside={
            <>
              <SessionCard heading={scopeLabel} label={scoreLabel}>
                <button type="button" onClick={() => setInMode(false)} className="pg-btn" data-testid="vocab-back-to-modes">
                  <MaterialIcon name="arrow_back" size={18} />
                  {train.exit}
                </button>
                <button type="button" onClick={openConfig} className="pg-btn" data-testid="vocab-configure-header">
                  <MaterialIcon name="tune" size={18} />
                  {train.settings}
                </button>
              </SessionCard>
              <ModeSwitch
                modes={MODE_CARDS.map(({ value, icon }) => ({ id: value, icon, title: train.modes[value].title }))}
                current={mode}
                onPick={startMode}
              />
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
            topic={train.wordCount(words.length)}
            title={modeTitle}
          />
          {isTooFew ? (
            <div className="pg-statement grid justify-items-start gap-4" data-testid="vocab-no-words">
              <p className="text-(--color-text-secondary)">{words.length === 0 ? train.noWords : train.onlyOneWord}</p>
              <button type="button" onClick={openConfig} className="pg-btn pg-btn-primary" data-testid="vocab-no-words-configure">
                <MaterialIcon name="tune" size={18} />
                {train.settings}
              </button>
            </div>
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
      <PageHeader
        title={train.title}
        description={train.description}
        crumbs={[
          { label: strings.common.nav.home, href: '/' },
          { label: strings.common.nav.vocabulary, href: '/vocabulario' },
          { label: strings.common.nav.vocabularyTraining },
        ]}
        scene={<BoardScene />}
      >
        <button
          type="button"
          onClick={() => setShowConfig(true)}
          className="pg-btn"
          data-testid="vocab-configure-header"
        >
          <MaterialIcon name="tune" size={20} />
          {train.settings}
        </button>
      </PageHeader>

      <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 pg-page">
        <Figures
          items={[
            { value: words.length, label: train.stats.available },
            { value: stats.weak, label: train.stats.weak },
            { value: stats.mastered, label: train.stats.mastered },
          ]}
        />

        <section aria-labelledby="vocab-modes" className="grid gap-4">
          <h2 id="vocab-modes" className="pg-section-title">{train.modesTitle}</h2>
          <ModeList
            modes={MODE_CARDS.map(({ value, icon }) => ({ id: value, icon, title: train.modes[value].title, description: train.modes[value].desc }))}
            onStart={startMode}
            testIdPrefix="vocab-mode"
          />
        </section>

        <JlptListLinks />
        <EndOfPageAd />
      </div>

      {configSheet}
    </div>
  );
}
