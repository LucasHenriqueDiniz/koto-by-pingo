import { useMemo, useRef, useState } from 'react';
import { Link } from 'wouter';
import { PLACES } from '@/components/path/places';
import { Lantern } from '@/components/path/Lantern';
import { StepGlyph } from '@/components/path/StepGlyph';
import { StepTitle } from '@/components/path/StepTitle';
import { Art } from '@/components/scene/Art';
import { KanaBoard, KanaBook, Stage } from '@/components/scene/Stage';
import { useWriting } from '@/components/scene/useWriting';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { useLocale, useStrings } from '@/contexts/LocaleContext';
import { allKana } from '@/data/kana';
import { outlineHref } from '@/data/path/outline';
import { useKanaMarks } from '@/hooks/useKanaMarks';
import type { KanaItem } from '@/types/kana';
import type { PathOutlineLevel, PathOutlineStep } from '@/types/path';

export interface OutlineEntry {
  level: PathOutlineLevel;
  step: PathOutlineStep;
}

interface ResumeStageProps {
  entry: OutlineEntry;
  /** The steps after this one. */
  ahead: OutlineEntry[];
  /** Steps of the level already done. */
  levelDone: number;
  /** No step of the path is done yet. */
  untouched: boolean;
}

const kanaById = new Map(allKana.map(kana => [kana.id, kana]));
const HIRAGANA = allKana.filter(kana => kana.script === 'hiragana' && kana.group === 'basic');

/**
 * The first screen of whoever comes back: the same scene, with what they stopped at on the board. Who has not started,
 * as on the app's first day, gets the front page's game instead of a lesson's sign.
 */
export function ResumeStage(props: ResumeStageProps) {
  const kana = props.untouched ? HIRAGANA : props.entry.step.kanaIds?.map(id => kanaById.get(id)!);
  return kana?.length ? <KanaResume key={props.entry.step.id} {...props} kana={kana} /> : <LessonResume {...props} />;
}

/** A kana step: the notebook of its script, with the next kana of the step on the board. */
function KanaResume({ entry, levelDone, untouched, kana: ofStep }: ResumeStageProps & { kana: KanaItem[] }) {
  const strings = useStrings();
  const t = strings.landing.stage;
  const stage = useRef<HTMLElement>(null);
  const { script, group } = ofStep[0];
  // A step of marks or combinations has a page of its own; the others share the chart.
  const page = useMemo(() => (group === 'basic' ? allKana.filter(item => item.script === script && item.group === 'basic') : ofStep), [script, group, ofStep]);
  const marksAtStart = useKanaMarks(page);
  const [first] = useState(() => {
    const pending = ofStep.filter(item => marksAtStart[item.id].state !== 'mastered');
    return pending.find(item => !marksAtStart[item.id].hand) ?? pending[0] ?? ofStep[0];
  });
  const writing = useWriting(page, first, stage);
  const marks = useKanaMarks(page, writing.revision);

  return (
    <Stage
      ref={stage}
      title={strings.app.home.greeting}
      writing={writing}
      said={writing.said}
      pingoAlt={t.pingoAlt}
      board={<KanaBoard writing={writing} />}
      book={
        <KanaBook
          items={page}
          marks={marks}
          writing={writing}
          title={script === 'hiragana' ? t.hiragana : t.katakana}
          count={untouched ? t.written(page.filter(({ id }) => marks[id].hand).length, page.length) : t.mastered(page.filter(({ id }) => marks[id].state === 'mastered').length, page.length)}
        >
          <ResumeFoot entry={entry} levelDone={levelDone} untouched={untouched} />
        </KanaBook>
      }
    />
  );
}

/** A lesson: what it teaches on the board, and the road ahead in the notebook. */
function LessonResume({ entry, ahead, levelDone, untouched }: ResumeStageProps) {
  const strings = useStrings();
  const home = strings.app.home;
  const { locale } = useLocale();
  const { level, step } = entry;
  const { art } = PLACES[level.id];
  return (
    <Stage
      title={home.greeting}
      said={home.lead}
      pingoAlt=""
      board={
        <>
          <Link href={outlineHref(level.id, step.id)} className="nb-paper st-lesson" aria-hidden="true" tabIndex={-1}><StepGlyph step={step} /></Link>
          <div className="nb-tray st-tray-note"><span>{strings.path.kinds[step.kind]} {level.badge}.{level.steps.indexOf(step) + 1}</span></div>
        </>
      }
      book={
        <>
          <Art name={`place-${art}`} className="st-postcard" />
          <ResumeFoot entry={entry} levelDone={levelDone} untouched={untouched} />
          {ahead.length > 0 && (
            <div className="st-ahead">
              <h3>{home.upNext}</h3>
              <ol>
                {ahead.map(({ level: ofLevel, step: later }) => (
                  <li key={later.id}>
                    <Link href={outlineHref(ofLevel.id, later.id)}>
                      <Lantern place={PLACES[ofLevel.id].art} on={false}><StepGlyph step={later} /></Lantern>
                      <span><StepTitle text={later.title[locale]} /></span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </>
      }
    />
  );
}

/** Where the learner stopped, and the way back in. */
function ResumeFoot({ entry: { level, step }, levelDone, untouched }: Pick<ResumeStageProps, 'entry' | 'levelDone' | 'untouched'>) {
  const strings = useStrings();
  const home = strings.app.home;
  const { locale } = useLocale();
  return (
    <div className="st-resume">
      <div>
        <h2 id="home-resume">{untouched ? home.startEyebrow : home.resumeEyebrow}</h2>
        <p><strong>{level.badge}.{level.steps.indexOf(step) + 1} <StepTitle text={step.title[locale]} /></strong></p>
        {/* Not on day one: it would be empty, and the first title takes the two lines the notebook has room for. */}
        {!untouched && <div className="st-meter" role="presentation"><span style={{ width: `${Math.round((levelDone / level.steps.length) * 100)}%` }} /></div>}
        <p className="st-resume-of">{home.levelOf(level.title[locale], strings.path.page.levelProgress(levelDone, level.steps.length))}</p>
      </div>
      <Link href={outlineHref(level.id, step.id)} className="pg-btn pg-btn-primary" data-testid="home-continue">
        {untouched ? strings.landing.hero.start : home.resume}
        <MaterialIcon name="arrow_forward" size={22} />
      </Link>
    </div>
  );
}
