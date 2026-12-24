import { useCallback, useEffect, useState } from 'react';
import { Link } from 'wouter';
import { useKanjiFilters } from '../hooks/useKanjiFilters';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { KANJI_MODES, KANJI_MODE_ICONS, useKanjiModeCopy } from '../components/kanji/KanjiModeSelector';
import { KANJI_MODE_COMPONENTS } from '../components/kanji/modes';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { AdSlot } from '../components/ads/AdSlot';
import { ModeSwitch } from '../components/practice/ModeSwitch';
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
  const [trainMode, setTrainMode] = useLocalStorage<KanjiTrainingMode>('kanji_train_mode', 'flashcards');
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

  const handleModeChange = useCallback((mode: KanjiTrainingMode) => {
    setTrainMode(mode);
    resetTrainer();
  }, [setTrainMode, resetTrainer]);

  const ModeComponent = KANJI_MODE_COMPONENTS[trainMode];

  const modeLabel = modeCopy(trainMode).label;
  const openSettings = () => setShowFilters(true);

  return (
    <div className="k-page k-session">
      <SessionBar
        exit={{ href: '/kanji' }}
        title={`${t.kanji.hub.title} ${level}`}
        action={
          <button type="button" onClick={openSettings} aria-label={train.settings} className="pg-lesson-close" data-testid="kanji-train-configure-phone">
            <MaterialIcon name="tune" size={24} />
          </button>
        }
      />

      <PracticeLayout
        paper
        aside={
          <>
            <SessionCard heading={`${t.kanji.hub.title} ${level}`}>
              <Link href="/kanji" className="pg-btn" data-testid="kanji-train-exit">
                <MaterialIcon name="arrow_back" size={18} />
                {train.exit}
              </Link>
              <button type="button" onClick={openSettings} className="pg-btn" data-testid="kanji-train-configure">
                <MaterialIcon name="tune" size={18} />
                {train.settings}
              </button>
            </SessionCard>
            <ModeSwitch
              modes={KANJI_MODES.map(mode => ({ id: mode, icon: KANJI_MODE_ICONS[mode], title: modeCopy(mode).label }))}
              current={trainMode}
              onPick={handleModeChange}
            />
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
              <p className="pg-label mb-2">{filters.jlptLevel}</p>
              <div className="flex flex-wrap gap-2">
                {KANJI_LEVELS_AVAILABLE.map(l => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => handleLevelChange(l)}
                    aria-pressed={level === l}
                    className="pg-chip"
                    data-testid={`kanji-level-${l}`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-center gap-3 min-h-11 font-bold cursor-pointer w-fit">
              <input
                type="checkbox"
                checked={onlyWeak}
                onChange={e => handleOnlyWeakChange(e.target.checked)}
                className="size-6 accent-(--pg-red)"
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
