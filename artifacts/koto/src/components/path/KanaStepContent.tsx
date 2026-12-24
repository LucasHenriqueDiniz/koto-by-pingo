import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Head, Sheet, Surface } from '@/components/kit';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { KanaStrokeViewer } from '../kana/KanaStrokeViewer';
import { KANA_MODE_COMPONENTS } from '../kana/modes';
import { KanaStudy } from '../notebook/KanaStudy';
import { KanaLegend, KanaTable } from '../notebook/KanaTable';
import { MnemonicList } from '../notebook/MnemonicList';
import { ReadingSheet } from '../notebook/ReadingSheet';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { LessonBlocks } from './LessonBlocks';
import { allKana } from '../../data/kana';
import { KANA_MNEMONICS } from '../../data/path/mnemonics';
import { useStrings } from '../../contexts/LocaleContext';
import { useRegisterActiveSession } from '../../contexts/ActiveSessionContext';
import { useKanaMarks } from '../../hooks/useKanaMarks';
import type { KanaItem, KanaTrainingMode } from '../../types/kana';
import type { KanaStep } from '../../types/path';
import { wantsStillness } from '../../utils/motion';

const PRACTICE_MODES = ['multiple_choice', 'typing', 'listening'] as const satisfies readonly KanaTrainingMode[];
export type PracticeMode = (typeof PRACTICE_MODES)[number];

/** How often the mastered count refreshes while practising: the modes write attempts straight to storage. */
const REFRESH_MS = 2000;
/** Up to this many kana the table fits at the side of the board; more than that, it goes under it. */
const SIDE_TABLE_MAX = 10;

const glide = (): ScrollBehavior => (wantsStillness() ? 'instant' : 'smooth');

interface KanaStepContentProps {
  step: KanaStep;
  /** Held by the page, so the chosen mode outlives the step. */
  mode: PracticeMode;
  onModeChange: (mode: PracticeMode) => void;
  /** Called while practising, so the page can re-read the step's status. */
  onProgress: () => void;
  /** Counts the progress reads of the page, so the squares follow it. */
  revision: number;
}

/**
 * A kana step as a page of the notebook: the board to write each kana, the table of the step's kana, the rule of
 * the row, the reading sheet, the practice on just these kana, and every mnemonic to read again.
 */
export function KanaStepContent({ step, mode, onModeChange, onProgress, revision }: KanaStepContentProps) {
  const strings = useStrings();
  const t = strings.path.step;
  const nb = strings.notebook;
  const items = useMemo(() => {
    const byId = new Map(allKana.map(k => [k.id, k]));
    return step.kanaIds.map(id => byId.get(id)).filter((k): k is KanaItem => !!k);
  }, [step]);
  const withMnemonic = items.filter(item => KANA_MNEMONICS[item.id]);
  const marks = useKanaMarks(items, revision);

  // The landing's invitation and the home link to one kana of the step: …/hiragana-1#h-i.
  const [current, setCurrent] = useState(() => {
    const asked = typeof window === 'undefined' ? '' : window.location.hash.slice(1);
    return items.find(item => item.id === asked) ?? items.find(item => marks[item.id].state !== 'mastered') ?? items[0];
  });
  const [strokeItem, setStrokeItem] = useState<KanaItem | null>(null);
  const [practising, setPractising] = useState(false);
  const studyRef = useRef<HTMLDivElement>(null);
  const readRef = useRef<HTMLElement>(null);

  useRegisterActiveSession(practising);

  useEffect(() => {
    if (!practising) return;
    const timer = window.setInterval(onProgress, REFRESH_MS);
    return () => {
      window.clearInterval(timer);
      onProgress();
    };
  }, [practising, onProgress]);

  /** Opens a kana on the board, and brings the board into view when the learner picked it from further down. */
  const openKana = useCallback((kana: KanaItem) => {
    setCurrent(kana);
    const box = studyRef.current?.getBoundingClientRect();
    if (box && (box.top < 0 || box.top > window.innerHeight * 0.5)) {
      studyRef.current?.scrollIntoView({ behavior: glide(), block: 'start' });
    }
  }, []);

  const position = items.indexOf(current);
  const next = items.slice(position + 1).find(item => marks[item.id].state !== 'mastered') ?? items[position + 1];
  const beside = items.length <= SIDE_TABLE_MAX;
  const masteredCount = items.filter(item => marks[item.id].state === 'mastered').length;
  const count = nb.table.count(masteredCount, items.length);
  const ModeComponent = KANA_MODE_COMPONENTS[mode];

  return (
    <>
      <Surface on="wood">
        <div className={`k-notebook sc-paper grid gap-9 ${beside ? 'lg:grid-cols-[166px_minmax(0,1fr)] lg:gap-x-12' : 'lg:gap-12'}`}>
          <div ref={studyRef} className={`scroll-mt-[calc(var(--app-header-h)+8px)] min-w-0 ${beside ? 'lg:col-start-2' : ''}`}>
            <KanaStudy
              kana={current}
              next={next}
              onNext={openKana}
              onWritten={onProgress}
              after={
                <button type="button" className="pg-btn pg-btn-primary" onClick={() => readRef.current?.scrollIntoView({ behavior: glide() })}>
                  {nb.sheet.title}
                  <MaterialIcon name="arrow_forward" size={20} />
                </button>
              }
            />
          </div>

          <section aria-labelledby="path-kana-heading" className={`grid gap-3 content-start ${beside ? 'lg:row-start-1 lg:col-start-1' : ''}`}>
            <div className={`flex flex-wrap items-baseline justify-between gap-x-4 ${beside ? 'lg:min-h-9 lg:items-end' : ''}`}>
              <h2 id="path-kana-heading" className={`pg-section-title ${beside ? 'lg:text-[17px]! lg:tracking-normal' : ''}`}>{t.characters}</h2>
              <p className="text-(--color-text-secondary)" aria-label={nb.table.countLabel(masteredCount, items.length)}>
                <strong className="font-hand text-2xl text-pg-red-ink">{count.mastered}</strong>{count.rest}
              </p>
            </div>
            <KanaTable
              items={items}
              marks={marks}
              currentId={current.id}
              onPick={openKana}
              layout={beside ? 'side' : 'flow'}
              label={t.characters}
            />
            <KanaLegend sample={items[0]} />
          </section>
        </div>
      </Surface>

      <Surface on="floor">
        <Sheet tape="blue"><LessonBlocks blocks={step.intro} wide /></Sheet>

        <Sheet as="section" ref={readRef} tape="gold" className="grid gap-5 scroll-mt-[calc(var(--app-header-h)+16px)]" aria-labelledby="path-read-heading">
          <div className="grid gap-1.5">
            <h2 id="path-read-heading" className="pg-section-title">{nb.sheet.title}</h2>
            <p className="max-w-[58ch] text-(--color-text-secondary)">{nb.sheet.intro}</p>
          </div>
          <ReadingSheet items={items} onMarked={onProgress} />
        </Sheet>
      </Surface>

      <Surface on="cloth" labelledBy="path-practice-heading">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-14 lg:items-end">
          <Head id="path-practice-heading" title={t.practiceHeading}>{t.practiceIntro}</Head>

          <div className="grid gap-4">
            <div className="flex flex-wrap gap-2" role="tablist">
              {PRACTICE_MODES.map(m => (
                <button
                  key={m}
                  type="button"
                  role="tab"
                  aria-selected={mode === m}
                  onClick={() => onModeChange(m)}
                  className="pg-chip"
                  data-testid={`path-mode-${m}`}
                >
                  {t.modes[m]}
                </button>
              ))}
            </div>
            {!practising && (
              <button type="button" onClick={() => setPractising(true)} className="pg-btn pg-btn-primary justify-self-start lg:min-w-56" data-testid="path-practice-start">
                {t.startPractice}
              </button>
            )}
          </div>
        </div>

        {practising && (
          <Sheet className="grid gap-4 max-w-3xl lg:mx-auto">
            <ModeComponent key={mode} items={items} />
            <button type="button" onClick={() => setPractising(false)} className="pg-btn justify-self-start" data-testid="path-practice-stop">
              {t.stopPractice}
            </button>
          </Sheet>
        )}
      </Surface>

      {withMnemonic.length > 0 && (
        <Surface on="print" labelledBy="path-mnemonics-heading">
          <Head id="path-mnemonics-heading" title={nb.mnemonics.title} />
          <Sheet className="k-mnemonics"><MnemonicList items={withMnemonic} marks={marks} onStrokes={setStrokeItem} onWrite={openKana} /></Sheet>
        </Surface>
      )}

      <Dialog open={!!strokeItem} onOpenChange={open => !open && setStrokeItem(null)}>
        <DialogContent className="k-dialog sc-paper">
          <DialogHeader>
            <DialogTitle>{strokeItem ? t.strokesOf(strokeItem.character) : t.strokes}</DialogTitle>
            <DialogDescription>{t.strokesHint}</DialogDescription>
          </DialogHeader>
          {strokeItem && <KanaStrokeViewer character={strokeItem.character} />}
        </DialogContent>
      </Dialog>
    </>
  );
}
