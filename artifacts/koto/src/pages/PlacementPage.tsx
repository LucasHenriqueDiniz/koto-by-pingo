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
import { SessionBar } from '../components/practice/SessionBar';
import { PracticeHead, PracticeLayout, PingoTip, SessionCard } from '../components/practice/PracticeLayout';
import { ChoiceList } from '../components/practice/ChoiceList';
import { AnswerBar } from '../components/practice/AnswerBar';
import { Sticker } from '../components/practice/Sticker';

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

/** One block: a question at a time, no feedback, with "I don't know" in the bar under the options. */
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
  const strings = useStrings();
  const t = strings.path.placement;
  const practice = strings.practice;
  const { locale } = useLocale();
  const [index, setIndex] = useState(0);
  const [right, setRight] = useState(0);
  const question = block.questions[index];
  const blockLabel = t.block(number, total, block.level.title[locale]);

  useRegisterActiveSession(true, { focus: true });

  const answer = (choice: number | null) => {
    const nextRight = right + (choice === question.answer ? 1 : 0);
    if (index + 1 < block.questions.length) {
      setRight(nextRight);
      setIndex(index + 1);
    } else {
      onDone(nextRight);
    }
  };

  const progress = { current: index, total: block.questions.length };

  return (
    <div data-testid="placement-block">
      <SessionBar exit={{ href: '/trilha' }} progress={progress} />
      <PracticeLayout
        aside={
          <>
            <SessionCard heading={t.title} label={t.question(index + 1, block.questions.length)} progress={progress}>
              <Link href="/trilha" className="pg-btn pg-btn-ghost">
                <MaterialIcon name="arrow_back" size={18} />
                {strings.path.step.backToPath}
              </Link>
            </SessionCard>
            <PingoTip>{practice.tips.placement}</PingoTip>
          </>
        }
      >
        <PracticeHead
          crumbs={[
            { label: practice.home, href: '/' },
            { label: strings.path.page.title, href: '/trilha' },
            { label: t.title },
          ]}
          chips={[{ label: blockLabel, tone: 'red' }]}
          title={t.title}
          topic={t.question(index + 1, block.questions.length)}
        />

        <div className={`pg-statement grid gap-2 ${question.prompt ? '' : 'justify-items-center text-center'}`}>
          <p className="text-lg font-extrabold">{question.prompt ? question.prompt[locale] : t.kanaPrompt}</p>
          {question.japanese && (
            <p key={question.id} lang="ja" className={`font-japanese ${question.prompt ? 'text-3xl' : 'text-7xl py-2'}`}>
              {question.japanese}
            </p>
          )}
        </div>

        <ChoiceList
          key={question.id}
          legend={blockLabel}
          choices={question.options.map((option, i) => ({
            id: String(i),
            label: option[locale],
            'data-testid': `placement-option-${i}`,
          }))}
          selectedId={null}
          onPick={id => answer(Number(id))}
          bodyClassName="font-japanese"
        />

        {/* No verdict here: the test only looks for where to start. */}
        <AnswerBar outcome={null} hint={practice.pickHint}>
          <button type="button" onClick={() => answer(null)} className="pg-btn pg-btn-ghost" data-testid="placement-dont-know">
            {t.dontKnow}
          </button>
        </AnswerBar>
      </PracticeLayout>
    </div>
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
      <section className="pg-panel justify-items-center text-center" data-testid="placement-between">
        <Sticker pose="celebrate" className="w-24 h-auto" />
        <p className="text-xl font-black">{t.blockDone(last.right, last.total)}</p>
        <p className="text-[15px] font-semibold text-(--color-text-secondary)">{t.nextBlock(next.level.title[locale])}</p>
        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => setPhase({ kind: 'block', blocks: phase.blocks, scores: phase.scores, index: phase.scores.length })}
            className="pg-btn pg-btn-primary"
            data-testid="placement-continue"
            autoFocus
          >
            {t.continue}
          </button>
          <button
            type="button"
            onClick={() => setPhase({ kind: 'result', blocks: phase.blocks, scores: phase.scores, start: next.level })}
            className="pg-btn pg-btn-ghost pg-btn-small"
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
      <section className="pg-panel" data-testid="placement-result">
        <div className="grid gap-2">
          <h2 className="pg-panel-title">
            {startLevel ? t.resultTitle(startLevel.title[locale]) : t.resultAllTitle}
          </h2>
          <p className="text-[15px] font-semibold text-(--color-text-secondary) leading-relaxed">
            {!startLevel ? t.resultAllText : atZero ? t.resultZeroText : t.resultText}
          </p>
        </div>

        <div className="grid gap-2">
          <p className="pg-explain-title text-(--color-text-secondary)">{t.scoresHeading}</p>
          <ul className="pg-card divide-y divide-[var(--pg-line-2)] px-4">
            {phase.blocks.map((block, i) => {
              const score = phase.scores[i];
              const passed = score && blockPassed(score.right, score.total);
              return (
                <li key={block.level.id} className="flex items-center justify-between gap-3 py-3 text-[15px] font-bold">
                  <span className="flex items-center gap-2 text-foreground">
                    <MaterialIcon
                      name={!score ? 'radio_button_unchecked' : passed ? 'check_circle' : 'cancel'}
                      filled={!!score}
                      size={18}
                      className={!score ? 'text-(--color-text-secondary)' : passed ? 'text-[var(--pg-green)]' : 'text-[var(--pg-red)]'}
                    />
                    {block.level.title[locale]}
                  </span>
                  <span className="text-(--color-text-secondary) whitespace-nowrap">{score ? t.score(score.right, score.total) : t.notTaken}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => confirm(startLevel)}
            className="pg-btn pg-btn-primary"
            data-testid="placement-confirm"
          >
            {!startLevel ? t.confirmAll : atZero ? t.startZero : t.confirm}
          </button>
          {!atZero && (
            <Link
              href="/trilha"
              className="pg-btn pg-btn-ghost"
              data-testid="placement-back"
            >
              {t.backWithout}
            </Link>
          )}
        </div>
        <button
          type="button"
          onClick={start}
          className="pg-btn pg-btn-ghost pg-btn-small justify-self-start"
          data-testid="placement-retake"
        >
          {t.retake}
        </button>
      </section>
    );
  } else {
    body = (
      <section className="pg-panel" data-testid="placement-intro">
        <p className="text-[15px] font-semibold leading-relaxed">{t.intro}</p>
        <ol className="grid gap-1 text-[15px] font-bold list-decimal list-inside">
          {PATH_LEVELS.filter(level => level.steps.length > 0).map(level => (
            <li key={level.id}>{level.title[locale]}</li>
          ))}
        </ol>
        <p className="text-[15px] font-semibold text-(--color-text-secondary)">{t.length(sizes.blocks, sizes.questions)}</p>
        <p className="text-[15px] font-semibold text-(--color-text-secondary)">{t.honest}</p>
        <button
          type="button"
          onClick={start}
          className="pg-btn pg-btn-primary justify-self-start"
          data-testid="placement-start"
        >
          {t.start}
        </button>
      </section>
    );
  }

  // A block is a question page of its own; the other phases sit under the page's header.
  if (phase.kind === 'block') return body;

  return (
    <div>
      <PageHeader title={t.title} description={t.description} />
      <div className="max-w-3xl mx-auto px-[var(--pg-gutter)] py-8 grid gap-6">
        {body}
        <Link href="/trilha" className="inline-flex items-center gap-1 text-sm font-extrabold text-pg-sky-ink hover:underline w-fit">
          <MaterialIcon name="arrow_back" size={16} />
          {strings.step.backToPath}
        </Link>
      </div>
    </div>
  );
}
