import { useEffect, useMemo, useState } from 'react';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { KanaStrokeViewer } from '../kana/KanaStrokeViewer';
import { KANA_MODE_COMPONENTS } from '../kana/modes';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { LessonBlocks } from './LessonBlocks';
import { allKana } from '../../data/kana';
import { KANA_MNEMONICS } from '../../data/path/mnemonics';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import { useRegisterActiveSession } from '../../contexts/ActiveSessionContext';
import type { KanaItem, KanaTrainingMode } from '../../types/kana';
import type { KanaStep } from '../../types/path';

const PRACTICE_MODES = ['multiple_choice', 'typing', 'listening'] as const satisfies readonly KanaTrainingMode[];
export type PracticeMode = (typeof PRACTICE_MODES)[number];

/** How often the mastered count refreshes while practising: the modes write attempts straight to storage. */
const REFRESH_MS = 2000;

interface KanaStepContentProps {
  step: KanaStep;
  /** Held by the page, so the chosen mode outlives the step. */
  mode: PracticeMode;
  onModeChange: (mode: PracticeMode) => void;
  /** Called while practising, so the page can re-read the step's status. */
  onProgress: () => void;
}

function KanaCard({ item, onStrokes }: { item: KanaItem; onStrokes: (item: KanaItem) => void }) {
  const t = useStrings().path.step;
  const { locale } = useLocale();
  const mnemonic = KANA_MNEMONICS[item.id];
  const example = item.examples?.[0];
  return (
    <li className="pg-card p-4 flex gap-4" data-testid={`path-kana-${item.id}`}>
      <div className="flex flex-col items-center gap-1 flex-shrink-0 w-16">
        <span lang="ja" className="font-japanese text-5xl leading-none text-foreground">{item.character}</span>
        <span className="font-mono text-sm font-bold text-(--color-text-secondary)">{item.romaji}</span>
      </div>
      <div className="min-w-0 flex-1 space-y-1.5">
        {mnemonic && <p className="text-[15px] font-semibold text-foreground leading-relaxed">{mnemonic}</p>}
        {example && (
          <p className="text-[13px] font-semibold text-(--color-text-secondary)">
            {t.example}: <span className="font-japanese text-sm text-foreground">{example.word}</span> ({example.reading},{' '}
            {locale === 'en' ? example.meaningEn : example.meaningPt})
          </p>
        )}
        <button
          type="button"
          onClick={() => onStrokes(item)}
          className="text-sm font-extrabold text-pg-sky-ink inline-flex items-center gap-1 hover:underline"
        >
          <MaterialIcon name="stylus" size={16} />
          {t.strokes}
        </button>
      </div>
    </li>
  );
}

/** Small tile for kana without a mnemonic (marks and combinations: the introduction teaches the rule). */
function KanaTile({ item, onStrokes }: { item: KanaItem; onStrokes: (item: KanaItem) => void }) {
  const t = useStrings().path.step;
  // Stroke data is per character; a combination such as きゃ is two of them, so it gets no animation.
  if ([...item.character].length > 1) {
    return (
      <li className="pg-card py-3 flex flex-col items-center gap-1" data-testid={`path-kana-${item.id}`}>
        <span lang="ja" className="font-japanese text-3xl leading-none">{item.character}</span>
        <span className="font-mono text-xs font-bold text-(--color-text-secondary)">{item.romaji}</span>
      </li>
    );
  }
  return (
    <li>
      <button
        type="button"
        onClick={() => onStrokes(item)}
        className="pg-card w-full py-3 flex flex-col items-center gap-1 hover:border-pg-sky-line transition-colors"
        aria-label={t.strokesOf(item.character)}
        data-testid={`path-kana-${item.id}`}
      >
        <span lang="ja" className="font-japanese text-3xl leading-none">{item.character}</span>
        <span className="font-mono text-xs font-bold text-(--color-text-secondary)">{item.romaji}</span>
      </button>
    </li>
  );
}

/** A kana step: introduction, the characters with mnemonics and strokes, then practice on just these kana. */
export function KanaStepContent({ step, mode, onModeChange, onProgress }: KanaStepContentProps) {
  const t = useStrings().path.step;
  const items = useMemo(() => {
    const byId = new Map(allKana.map(k => [k.id, k]));
    return step.kanaIds.map(id => byId.get(id)).filter((k): k is KanaItem => !!k);
  }, [step]);
  const withMnemonic = items.filter(item => KANA_MNEMONICS[item.id]);
  const withoutMnemonic = items.filter(item => !KANA_MNEMONICS[item.id]);

  const [strokeItem, setStrokeItem] = useState<KanaItem | null>(null);
  const [practising, setPractising] = useState(false);

  useRegisterActiveSession(practising);

  useEffect(() => {
    if (!practising) return;
    const timer = window.setInterval(onProgress, REFRESH_MS);
    return () => {
      window.clearInterval(timer);
      onProgress();
    };
  }, [practising, onProgress]);

  const ModeComponent = KANA_MODE_COMPONENTS[mode];

  return (
    <div className="space-y-8">
      <LessonBlocks blocks={step.intro} />

      <section className="space-y-3" aria-labelledby="path-kana-heading">
        <h2 id="path-kana-heading" className="pg-panel-title">
          {t.characters}
        </h2>
        {withMnemonic.length > 0 && (
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {withMnemonic.map(item => (
              <KanaCard key={item.id} item={item} onStrokes={setStrokeItem} />
            ))}
          </ul>
        )}
        {withoutMnemonic.length > 0 && (
          <ul className="grid grid-cols-3 sm:grid-cols-5 gap-2">
            {withoutMnemonic.map(item => (
              <KanaTile key={item.id} item={item} onStrokes={setStrokeItem} />
            ))}
          </ul>
        )}
      </section>

      <section className="space-y-4" aria-labelledby="path-practice-heading">
        <h2 id="path-practice-heading" className="pg-panel-title">
          {t.practiceHeading}
        </h2>
        <p className="text-[15px] font-semibold text-(--color-text-secondary) leading-relaxed">{t.practiceIntro}</p>

        <div className="flex flex-wrap gap-2" role="tablist">
          {PRACTICE_MODES.map(m => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={mode === m}
              onClick={() => onModeChange(m)}
              className="pg-chip cursor-pointer"
              data-tone={mode === m ? 'sky' : undefined}
              data-testid={`path-mode-${m}`}
            >
              {t.modes[m]}
            </button>
          ))}
        </div>

        {practising ? (
          <div className="grid gap-4">
            <ModeComponent key={mode} items={items} />
            <button
              type="button"
              onClick={() => setPractising(false)}
              className="pg-btn pg-btn-ghost justify-self-start"
              data-testid="path-practice-stop"
            >
              {t.stopPractice}
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setPractising(true)}
            className="pg-btn pg-btn-primary"
            data-testid="path-practice-start"
          >
            {t.startPractice}
          </button>
        )}
      </section>

      <Dialog open={!!strokeItem} onOpenChange={open => !open && setStrokeItem(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{strokeItem ? t.strokesOf(strokeItem.character) : t.strokes}</DialogTitle>
            <DialogDescription>{t.strokesHint}</DialogDescription>
          </DialogHeader>
          {strokeItem && <KanaStrokeViewer character={strokeItem.character} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}
