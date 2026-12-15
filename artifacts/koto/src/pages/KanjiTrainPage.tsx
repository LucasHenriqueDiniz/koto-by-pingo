import { useCallback, useEffect, useState } from 'react';
import { Link } from 'wouter';
import { useKanjiFilters } from '../hooks/useKanjiFilters';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useKanjiModeCopy } from '../components/kanji/KanjiModeSelector';
import { KANJI_MODE_COMPONENTS } from '../components/kanji/modes';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { AdSlot } from '../components/ads/AdSlot';
import { SessionBar } from '../components/practice/SessionBar';
import { PracticeHead, PracticeLayout, PingoTip, SessionCard } from '../components/practice/PracticeLayout';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '../components/ui/sheet';
import { updatePageSEO } from '../utils/seo';
import { useRegisterActiveSession } from '../contexts/ActiveSessionContext';
import { useStrings } from '../contexts/LocaleContext';
import { KANJI_LEVELS_AVAILABLE } from '../data/kanji';
import type { KanjiJlptLevel, KanjiTrainingMode } from '../types/kanji';

export function KanjiTrainPage() {
  useRegisterActiveSession(true, { focus: true });

  const { level, setLevel, onlyWeak, setOnlyWeak, filteredItems } = useKanjiFilters();
  const [trainMode] = useLocalStorage<KanjiTrainingMode>('kanji_train_mode', 'flashcards');
  const [trainerKey, setTrainerKey] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const t = useStrings();
  const train = t.kanji.train;
  const filters = t.kanji.filters;
  const modeCopy = useKanjiModeCopy();

  useEffect(() => {
    updatePageSEO(train.seoTitle, train.seoDescription);
  }, [train.seoTitle, train.seoDescription]);

  const resetTrainer = useCallback(() => setTrainerKey(k => k + 1), []);

  const handleLevelChange = useCallback((value: KanjiJlptLevel) => {
    setLevel(value);
    resetTrainer();
  }, [setLevel, resetTrainer]);

  const handleOnlyWeakChange = useCallback((value: boolean) => {
    setOnlyWeak(value);
    resetTrainer();
  }, [setOnlyWeak, resetTrainer]);

  const ModeComponent = KANJI_MODE_COMPONENTS[trainMode];

  const modeLabel = modeCopy(trainMode).label;
  const openSettings = () => setShowFilters(true);

  return (
    <div>
      <SessionBar
        exit={{ href: '/kanji' }}
        title={level}
        action={
          <button type="button" onClick={openSettings} aria-label={train.settings} className="pg-lesson-close" data-testid="kanji-train-configure-phone">
            <MaterialIcon name="tune" size={24} />
          </button>
        }
      />

      <PracticeLayout
        aside={
          <>
            <SessionCard heading={modeLabel} label={level}>
              <Link href="/kanji" className="pg-btn pg-btn-ghost" data-testid="kanji-train-exit">
                <MaterialIcon name="arrow_back" size={18} />
                {train.exit}
              </Link>
              <button type="button" onClick={openSettings} className="pg-btn pg-btn-sky" data-testid="kanji-train-configure">
                <MaterialIcon name="tune" size={18} />
                {train.settings}
              </button>
            </SessionCard>
            <PingoTip>{t.practice.tips.kanji}</PingoTip>
          </>
        }
      >
        <PracticeHead
          crumbs={[
            { label: t.practice.home, href: '/' },
            { label: t.kanji.hub.title, href: '/kanji' },
            { label: modeLabel },
          ]}
          chips={[{ label: level, tone: 'grape' }]}
          title={modeLabel}
        />

        {/* Above the trainer, never beside its buttons (CLAUDE.md §4). */}
        <AdSlot slot="banner" />

        <ModeComponent key={trainerKey} items={filteredItems} />
      </PracticeLayout>

      <Sheet open={showFilters} onOpenChange={setShowFilters}>
        <SheetContent data-testid="kanji-train-filters-drawer">
          <SheetHeader>
            <SheetTitle>{train.drawerTitle}</SheetTitle>
            <SheetDescription>{train.drawerDescription}</SheetDescription>
          </SheetHeader>
          <div className="mt-6 space-y-5">
            <div>
              <p className="text-sm font-medium text-foreground mb-2">{filters.jlptLevel}</p>
              <div className="flex flex-wrap gap-2">
                {KANJI_LEVELS_AVAILABLE.map(l => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => handleLevelChange(l)}
                    aria-pressed={level === l}
                    className="pg-chip cursor-pointer"
                    data-tone={level === l ? 'sky' : undefined}
                    data-testid={`kanji-level-${l}`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm font-medium text-foreground cursor-pointer w-fit">
              <input
                type="checkbox"
                checked={onlyWeak}
                onChange={e => handleOnlyWeakChange(e.target.checked)}
                className="h-4 w-4 rounded border-border accent-[var(--pg-red)]"
                data-testid="kanji-only-weak-checkbox"
              />
              {filters.onlyWeak}
            </label>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
