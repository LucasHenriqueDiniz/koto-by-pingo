import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import { PageTop, Sheet, Surface } from '../components/kit';
import { Japanese } from '../components/ui/Japanese';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { usePageSEO } from '../hooks/usePageSEO';
import { useTopOf } from '../hooks/useTopOf';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { useRegisterActiveSession } from '../contexts/ActiveSessionContext';
import { PATH_LEVELS, stepHref } from '../data/path';
import { blockPassed, buildPlacementBlocks, stepsBefore, type PlacementBlock } from '../data/path/placement';
import { markPathTestedOut } from '../services/progress/progress.local';
import type { PathLevel } from '../types/path';
import { SessionBar } from '../components/practice/SessionBar';
import { PracticeHead, PracticeLayout, PingoTip, SessionCard } from '../components/practice/PracticeLayout';
import { Ask } from '../components/practice/Ask';
import { ChoiceList } from '../components/practice/ChoiceList';
import { AnswerBar } from '../components/practice/AnswerBar';
import { Sticker } from '../components/practice/Sticker';
import { holdSecondTap, isSecondTap } from '../utils/taps';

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
  // An answer goes straight to the next question, and the block starts under the finger that tapped for it.
  const shownAt = useRef(performance.now());
  const question = block.questions[index];
  const blockLabel = t.block(number, total, block.level.title[locale]);

  useRegisterActiveSession(true, { focus: true });
  useTopOf(index);
  // Counted from when the question is drawn, which on a slow phone is long after the tap.
  useEffect(() => {
    shownAt.current = performance.now();
  }, [index]);

  const answer = (choice: number | null) => {
    if (isSecondTap(shownAt.current)) return;
    shownAt.current = performance.now();
    const nextRight = right + (choice === question.answer ? 1 : 0);
    if (index + 1 < block.questions.length) {
      setRight(nextRight);
      setIndex(index + 1);
    } else {
      onDone(nextRight);
    }
  };

  const progress = { current: index, total: block.questions.length };

  const choices = (legend: string, compact = false) => (
    <ChoiceList
      // Not the statement's key: they are siblings, and with the same one React leaves old questions on the page.
      key={`options-${question.id}`}
      legend={legend}
      choices={question.options.map((option, i) => ({
        id: String(i),
        label: option[locale],
        'data-testid': `placement-option-${i}`,
      }))}
      selectedId={null}
      onPick={id => answer(Number(id))}
      bodyClassName="font-japanese"
      compact={compact}
    />
  );

  return (
    // The last answer of a block opens another screen under the finger.
    <div className="k-page k-session" data-testid="placement-block" onClickCapture={event => holdSecondTap(event.nativeEvent)}>
      <SessionBar exit={{ href: '/trilha' }} progress={progress} />
      <PracticeLayout
        paper
        aside={
          <>
            <SessionCard heading={t.title} label={t.question(index + 1, block.questions.length)} progress={progress}>
              <Link href="/trilha" className="pg-btn">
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
          title={t.title}
          topic={blockLabel}
          notes={[t.question(index + 1, block.questions.length)]}
        />

        {question.prompt ? (
          <>
            <div key={question.id} className="pg-statement grid gap-2">
              <p className="font-bold">{question.prompt[locale]}</p>
              {question.japanese && <p lang="ja" className="font-japanese text-3xl max-lg:[@media(max-height:800px)]:text-[22px] max-lg:[@media(max-height:800px)]:leading-[1.4]"><Japanese text={question.japanese} /></p>}
            </div>
            {choices(strings.path.quiz.pick)}
          </>
        ) : (
          <Ask text={question.japanese ?? ''} answer={null} outcome={null}>
            {choices(t.kanaPrompt, true)}
          </Ask>
        )}

        {/* No verdict here: the test only looks for where to start. */}
        <AnswerBar outcome={null} hint={practice.pickHint}>
          <button type="button" onClick={() => answer(null)} className="pg-btn" data-testid="placement-dont-know">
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
  useTopOf(phase.kind);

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
      <section className="grid gap-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-9 items-center" data-testid="placement-between">
        <Sticker pose="celebrate" className="w-36 lg:w-48 h-auto max-sm:mx-auto" />
        <div className="grid gap-4 justify-items-start">
          <div>
            <p className="pg-h2">{t.blockDone(last.right, last.total)}</p>
            <p className="pg-lead mt-1">{t.nextBlock(next.level.title[locale])}</p>
          </div>
          <button
            type="button"
            onClick={() => setPhase({ kind: 'block', blocks: phase.blocks, scores: phase.scores, index: phase.scores.length })}
            className="pg-btn pg-btn-primary pg-btn-xl"
            data-testid="placement-continue"
            autoFocus
          >
            {t.continue}
          </button>
          <button
            type="button"
            onClick={() => setPhase({ kind: 'result', blocks: phase.blocks, scores: phase.scores, start: next.level })}
            className="pg-link cursor-pointer text-left"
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
      <section className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-start" data-testid="placement-result">
        <div className="grid gap-5 justify-items-start">
          <h2 className="pg-h2">{startLevel ? t.resultTitle(startLevel.title[locale]) : t.resultAllTitle}</h2>
          <p className="leading-relaxed">{!startLevel ? t.resultAllText : atZero ? t.resultZeroText : t.resultText}</p>
          <div className="flex flex-col sm:flex-row gap-3 w-full">
            <button type="button" onClick={() => confirm(startLevel)} className="pg-btn pg-btn-primary" data-testid="placement-confirm">
              {!startLevel ? t.confirmAll : atZero ? t.startZero : t.confirm}
            </button>
            {!atZero && <Link href="/trilha" className="pg-btn" data-testid="placement-back">{t.backWithout}</Link>}
          </div>
          <button type="button" onClick={start} className="pg-link cursor-pointer" data-testid="placement-retake">{t.retake}</button>
        </div>

        <div className="grid gap-3">
          <h3 className="text-lg">{t.scoresHeading}</h3>
          <ul className="pg-ruled">
            {phase.blocks.map((block, i) => {
              const score = phase.scores[i];
              const passed = score && blockPassed(score.right, score.total);
              return (
                <li key={block.level.id} className="flex items-center justify-between gap-3 py-3">
                  <span className="flex items-center gap-3 font-bold">
                    <MaterialIcon
                      name={!score ? 'radio_button_unchecked' : passed ? 'check_circle' : 'cancel'}
                      filled={!!score}
                      size={22}
                      className={!score ? 'text-(--color-text-secondary)' : passed ? 'text-pg-green' : 'text-pg-red'}
                    />
                    {block.level.title[locale]}
                  </span>
                  <span className="text-(--color-text-secondary) whitespace-nowrap">{score ? t.score(score.right, score.total) : t.notTaken}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    );
  } else {
    body = (
      <section className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-start" data-testid="placement-intro">
        <div className="grid gap-4 justify-items-start">
          {/* The button before the explanation: on a phone it has to be on the first screen. */}
          <p className="font-bold">{t.length(sizes.blocks, sizes.questions)}</p>
          <p>{t.honest}</p>
          <button type="button" onClick={start} className="pg-btn pg-btn-primary pg-btn-xl" data-testid="placement-start">
            {t.start}
            <MaterialIcon name="arrow_forward" size={22} />
          </button>
          <p className="text-(--color-text-secondary) leading-relaxed mt-2">{t.intro}</p>
        </div>
        <ol className="pg-ruled">
          {PATH_LEVELS.filter(level => level.steps.length > 0).map(level => (
            <li key={level.id} className="flex items-baseline gap-5 py-2.5">
              <span className="font-hand text-[26px] leading-none text-pg-red-ink w-11 shrink-0" aria-hidden="true">{level.badge}</span>
              <strong className="leading-snug">{level.title[locale]}</strong>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  // A block is a question page of its own; the other phases sit under the page's header.
  if (phase.kind === 'block') return body;

  return (
    <div className="k-page">
      <PageTop title={t.title} lead={t.description} crumbs={[{ label: strings.page.title, href: '/trilha' }, { label: t.title }]} pose="writing" />
      <Surface on="wood" last>
        <Sheet>{body}</Sheet>
        <Link href="/trilha" className="pg-btn">{strings.step.backToPath}</Link>
      </Surface>
    </div>
  );
}
