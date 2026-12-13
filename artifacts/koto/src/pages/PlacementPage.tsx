import { useState, type ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import { PageHeader } from '../components/ui/PageHeader';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { usePageSEO } from '../hooks/usePageSEO';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { useRegisterActiveSession } from '../contexts/ActiveSessionContext';
import { PATH_LEVELS, stepHref } from '../data/path';
import { blockPassed, buildPlacementBlocks, stepsBefore, type PlacementBlock } from '../data/path/placement';
import { markPathTestedOut } from '../services/progress/progress.local';
import type { PathLevel } from '../types/path';

interface BlockScore {
  right: number;
  total: number;
}

type Phase =
  | { kind: 'intro' }
  | { kind: 'block'; blocks: PlacementBlock[]; scores: BlockScore[]; index: number }
  | { kind: 'between'; blocks: PlacementBlock[]; scores: BlockScore[] }
  | { kind: 'result'; blocks: PlacementBlock[]; scores: BlockScore[]; start: PathLevel | undefined };

/** The levels the test can place you at, with how many questions each block asks: the intro's numbers come from here. */
function blockSizes(): { blocks: number; questions: number } {
  const blocks = buildPlacementBlocks();
  return { blocks: blocks.length, questions: blocks.reduce((sum, block) => sum + block.questions.length, 0) };
}

/** One block: a question at a time, no feedback, with "I don't know" next to the options. */
function BlockRun({
  block,
  number,
  total,
  onDone,
}: {
  block: PlacementBlock;
  number: number;
  total: number;
  onDone: (right: number) => void;
}) {
  const t = useStrings().path.placement;
  const { locale } = useLocale();
  const [index, setIndex] = useState(0);
  const [right, setRight] = useState(0);
  const question = block.questions[index];

  useRegisterActiveSession(true);

  const answer = (choice: number | null) => {
    const nextRight = right + (choice === question.answer ? 1 : 0);
    if (index + 1 < block.questions.length) {
      setRight(nextRight);
      setIndex(index + 1);
    } else {
      onDone(nextRight);
    }
  };

  return (
    <section className="bg-card border border-card-border rounded-2xl p-6 space-y-4" data-testid="placement-block">
      <div className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">{t.block(number, total, block.level.title[locale])}</p>
        <p className="text-xs font-semibold text-[--color-text-secondary]">{t.question(index + 1, block.questions.length)}</p>
      </div>
      <p className="text-base font-semibold text-foreground">{question.prompt ? question.prompt[locale] : t.kanaPrompt}</p>
      {question.japanese && (
        <p lang="ja" className={`font-japanese text-foreground ${question.prompt ? 'text-2xl' : 'text-6xl text-center py-2'}`}>
          {question.japanese}
        </p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {question.options.map((option, i) => (
          <button
            key={`${question.id}-${i}`}
            type="button"
            onClick={() => answer(i)}
            className="border-2 border-border bg-background hover:bg-muted rounded-xl px-4 py-3 text-left text-sm font-semibold transition-all font-japanese"
            data-testid={`placement-option-${i}`}
          >
            {option[locale]}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => answer(null)}
        className="text-sm font-semibold text-[--color-text-secondary] hover:text-foreground underline"
        data-testid="placement-dont-know"
      >
        {t.dontKnow}
      </button>
    </section>
  );
}

/** /trilha/nivelamento — find where to start the path, then mark the earlier steps as already known. */
export function PlacementPage() {
  const strings = useStrings().path;
  const t = strings.placement;
  const { locale } = useLocale();
  const [, navigate] = useLocation();
  const [phase, setPhase] = useState<Phase>({ kind: 'intro' });
  const [sizes] = useState(blockSizes);

  usePageSEO(t.seoTitle, t.seoDescription);

  const start = () => setPhase({ kind: 'block', blocks: buildPlacementBlocks(), scores: [], index: 0 });

  const finishBlock = (blocks: PlacementBlock[], scores: BlockScore[], right: number) => {
    const index = scores.length;
    const all = [...scores, { right, total: blocks[index].questions.length }];
    if (!blockPassed(right, blocks[index].questions.length)) {
      setPhase({ kind: 'result', blocks, scores: all, start: blocks[index].level });
    } else if (index + 1 === blocks.length) {
      setPhase({ kind: 'result', blocks, scores: all, start: undefined });
    } else {
      setPhase({ kind: 'between', blocks, scores: all });
    }
  };

  const confirm = (startLevel: PathLevel | undefined) => {
    markPathTestedOut(stepsBefore(startLevel?.id));
    const first = startLevel?.steps[0];
    navigate(startLevel && first ? stepHref(startLevel.id, first.id) : '/trilha');
  };

  let body: ReactNode;
  if (phase.kind === 'block') {
    const block = phase.blocks[phase.index];
    body = (
      <BlockRun
        key={phase.index}
        block={block}
        number={phase.index + 1}
        total={phase.blocks.length}
        onDone={right => finishBlock(phase.blocks, phase.scores, right)}
      />
    );
  } else if (phase.kind === 'between') {
    const last = phase.scores[phase.scores.length - 1];
    const next = phase.blocks[phase.scores.length];
    body = (
      <section className="bg-card border border-card-border rounded-2xl p-6 space-y-4 text-center" data-testid="placement-between">
        <MaterialIcon name="check_circle" filled size={36} className="text-[#00846d]" />
        <p className="text-base font-semibold text-foreground">{t.blockDone(last.right, last.total)}</p>
        <p className="text-sm text-[--color-text-secondary]">{t.nextBlock(next.level.title[locale])}</p>
        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => setPhase({ kind: 'block', blocks: phase.blocks, scores: phase.scores, index: phase.scores.length })}
            className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-opacity"
            data-testid="placement-continue"
            autoFocus
          >
            {t.continue}
          </button>
          <button
            type="button"
            onClick={() => setPhase({ kind: 'result', blocks: phase.blocks, scores: phase.scores, start: next.level })}
            className="text-sm font-semibold text-[--color-text-secondary] hover:text-foreground underline"
            data-testid="placement-stop"
          >
            {t.stopHere(next.level.title[locale])}
          </button>
        </div>
      </section>
    );
  } else if (phase.kind === 'result') {
    const startLevel = phase.start;
    const atZero = startLevel?.id === PATH_LEVELS[0].id;
    body = (
      <section className="bg-card border border-card-border rounded-2xl p-6 space-y-5" data-testid="placement-result">
        <div className="space-y-2">
          <h2 className="font-heading text-xl font-bold text-foreground">
            {startLevel ? t.resultTitle(startLevel.title[locale]) : t.resultAllTitle}
          </h2>
          <p className="text-sm text-[--color-text-secondary] leading-relaxed">
            {!startLevel ? t.resultAllText : atZero ? t.resultZeroText : t.resultText}
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[--color-text-secondary]">{t.scoresHeading}</p>
          <ul className="space-y-1">
            {phase.blocks.map((block, i) => {
              const score = phase.scores[i];
              const passed = score && blockPassed(score.right, score.total);
              return (
                <li key={block.level.id} className="flex items-center justify-between gap-3 text-sm">
                  <span className="flex items-center gap-2 text-foreground">
                    <MaterialIcon
                      name={!score ? 'radio_button_unchecked' : passed ? 'check_circle' : 'cancel'}
                      filled={!!score}
                      size={18}
                      className={!score ? 'text-[--color-text-secondary]' : passed ? 'text-[#2F9E44]' : 'text-[#E5484D]'}
                    />
                    {block.level.title[locale]}
                  </span>
                  <span className="text-[--color-text-secondary]">{score ? t.score(score.right, score.total) : t.notTaken}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => confirm(startLevel)}
            className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-opacity"
            data-testid="placement-confirm"
          >
            {!startLevel ? t.confirmAll : atZero ? t.startZero : t.confirm}
          </button>
          {!atZero && (
            <Link
              href="/trilha"
              className="px-6 py-3 rounded-full border border-border bg-background font-bold text-sm text-foreground text-center hover:border-primary hover:text-primary transition-colors"
              data-testid="placement-back"
            >
              {t.backWithout}
            </Link>
          )}
        </div>
        <button
          type="button"
          onClick={start}
          className="text-sm font-semibold text-[--color-text-secondary] hover:text-foreground underline"
          data-testid="placement-retake"
        >
          {t.retake}
        </button>
      </section>
    );
  } else {
    body = (
      <section className="bg-card border border-card-border rounded-2xl p-6 space-y-4" data-testid="placement-intro">
        <p className="text-sm text-foreground leading-relaxed">{t.intro}</p>
        <ol className="space-y-1 text-sm text-foreground list-decimal list-inside">
          {PATH_LEVELS.filter(level => level.steps.length > 0).map(level => (
            <li key={level.id}>{level.title[locale]}</li>
          ))}
        </ol>
        <p className="text-sm text-[--color-text-secondary]">{t.length(sizes.blocks, sizes.questions)}</p>
        <p className="text-sm text-[--color-text-secondary]">{t.honest}</p>
        <button
          type="button"
          onClick={start}
          className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-opacity"
          data-testid="placement-start"
        >
          {t.start}
        </button>
      </section>
    );
  }

  return (
    <div>
      <PageHeader title={t.title} description={t.description} />
      <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        {body}
        <Link href="/trilha" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
          <MaterialIcon name="arrow_back" size={16} />
          {strings.step.backToPath}
        </Link>
      </div>
    </div>
  );
}
