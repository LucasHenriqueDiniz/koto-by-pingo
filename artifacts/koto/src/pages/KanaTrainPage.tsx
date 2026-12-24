import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'wouter';
import { useKanaFilters } from '../hooks/useKanaFilters';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { KanaGroupFilter } from '../components/kana/KanaGroupFilter';
import { KANA_MODE_COMPONENTS } from '../components/kana/modes';
import { SettingsToggleRow } from '../components/ui/SettingsToggleRow';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { AdSlot } from '../components/ads/AdSlot';
import { KANA_MODES, KANA_MODE_ICONS } from '../components/kana/KanaModeSelector';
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
import type { KanaGroup, KanaTrainingMode } from '../types/kana';

/** The modes that read the romaji-hint setting. */
const HINT_MODES: KanaTrainingMode[] = ['typing'];

export function KanaTrainPage() {
  useRegisterActiveSession(true, { focus: true });
  const strings = useStrings();
  const t = strings.kana;
  const practice = strings.practice;
  const train = t.train;

  const {
    script, setScript, groupPrefs, setGroupPrefs, onlyWeak, setOnlyWeak, filteredItems,
  } = useKanaFilters();
  const [trainMode, setTrainMode] = useLocalStorage<KanaTrainingMode>('kana_train_mode', 'typing');
  const [showRomajiHint, setShowRomajiHint] = useLocalStorage('kana_romaji_hint', false);
  const [trainerKey, setTrainerKey] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    updatePageSEO(train.seoTitle, train.seoDescription);
  }, [train]);

  const resetTrainer = useCallback(() => setTrainerKey(k => k + 1), []);

  const handleScriptChange = useCallback((value: typeof script) => {
    setScript(value);
    resetTrainer();
  }, [setScript, resetTrainer]);

  const handleGroupPrefsChange = useCallback((prefs: typeof groupPrefs) => {
    setGroupPrefs(prefs);
    resetTrainer();
  }, [setGroupPrefs, resetTrainer]);

  const handleOnlyWeakChange = useCallback((value: boolean) => {
    setOnlyWeak(value);
    resetTrainer();
  }, [setOnlyWeak, resetTrainer]);

  const handleModeChange = useCallback((mode: KanaTrainingMode) => {
    setTrainMode(mode);
    resetTrainer();
  }, [setTrainMode, resetTrainer]);

  const ModeComponent = KANA_MODE_COMPONENTS[trainMode];

  const groupsLabel = useMemo(() => {
    const active = (Object.keys(groupPrefs) as KanaGroup[]).filter(g => groupPrefs[g]);
    if (active.length === 4) return train.allGroups;
    return active.map(g => t.groups[g]).join(', ') || train.noGroups;
  }, [groupPrefs, t, train]);

  const modeLabel = t.modes[trainMode].label;
  const openSettings = () => setShowFilters(true);

  return (
    <div className="k-page k-session">
      <SessionBar
        exit={{ href: '/kana' }}
        title={`${t.scripts[script]} · ${groupsLabel}`}
        action={
          <button type="button" onClick={openSettings} aria-label={train.configure} className="pg-lesson-close" data-testid="kana-train-configure-phone">
            <MaterialIcon name="tune" size={24} />
          </button>
        }
      />

      <PracticeLayout
        paper
        aside={
          <>
            <SessionCard heading={t.scripts[script]} label={groupsLabel}>
              <Link href="/kana" className="pg-btn" data-testid="kana-train-exit">
                <MaterialIcon name="arrow_back" size={18} />
                {train.back}
              </Link>
              <button type="button" onClick={openSettings} className="pg-btn" data-testid="kana-train-configure">
                <MaterialIcon name="tune" size={18} />
                {train.configure}
              </button>
            </SessionCard>
            <ModeSwitch
              modes={KANA_MODES.map(mode => ({ id: mode, icon: KANA_MODE_ICONS[mode], title: t.modes[mode].label }))}
              current={trainMode}
              onPick={handleModeChange}
            />
            <PingoTip>{practice.tips.kana}</PingoTip>
          </>
        }
      >
        <PracticeHead
          crumbs={[
            { label: practice.home, href: '/' },
            { label: t.hub.title, href: '/kana' },
            { label: modeLabel },
          ]}
          title={modeLabel}
        />

        {/* Above the trainer, never beside its buttons (CLAUDE.md §4). */}
        <AdSlot slot="banner" />

        <ModeComponent key={trainerKey} items={filteredItems} showRomajiHint={showRomajiHint} />
      </PracticeLayout>

      {/* Settings drawer */}
      <Sheet open={showFilters} onOpenChange={setShowFilters}>
        <SheetContent data-testid="kana-train-filters-drawer">
          <SheetHeader>
            <SheetTitle>{train.drawerTitle}</SheetTitle>
            <SheetDescription>{train.drawerDescription}</SheetDescription>
          </SheetHeader>
          <div className="mt-6 space-y-5">
            <KanaGroupFilter
              script={script}
              onScriptChange={handleScriptChange}
              groupPrefs={groupPrefs}
              onGroupPrefsChange={handleGroupPrefsChange}
              onlyWeak={onlyWeak}
              onOnlyWeakChange={handleOnlyWeakChange}
            />
            {HINT_MODES.includes(trainMode) && (
              <div className="border-t border-pg-line-2">
                <SettingsToggleRow
                  icon="stylus"
                  label={train.romajiHint}
                  checked={showRomajiHint}
                  onCheckedChange={setShowRomajiHint}
                  data-testid="kana-romaji-hint-toggle"
                />
              </div>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
