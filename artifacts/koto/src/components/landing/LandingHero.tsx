import { useRef, useState } from 'react';
import { Link } from 'wouter';
import { KanaBoard, KanaBook, SceneIdeas, Stage } from '@/components/scene/Stage';
import { useSceneIdea } from '@/components/scene/useSceneIdea';
import { useWriting } from '@/components/scene/useWriting';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { useStrings } from '@/contexts/LocaleContext';
import { allKana } from '@/data/kana';
import { useKanaMarks } from '@/hooks/useKanaMarks';

const FIRST_LESSON = '/trilha/nivel-0/hiragana-1';
const HIRAGANA = allKana.filter(kana => kana.script === 'hiragana' && kana.group === 'basic');

/**
 * The front page is already the game: あ on the board, Pingo waiting beside it, and the notebook where it lands
 * when it is written, with the next one calling. Whoever comes back goes on from the first kana still in pencil.
 */
export function LandingHero() {
  const strings = useStrings();
  const copy = strings.landing.hero;
  const t = strings.landing.stage;
  const idea = useSceneIdea();
  const stage = useRef<HTMLElement>(null);
  const marksAtStart = useKanaMarks(HIRAGANA);
  const [first] = useState(() => HIRAGANA.find(kana => !marksAtStart[kana.id].hand) ?? HIRAGANA[0]);
  const writing = useWriting(HIRAGANA, first, stage);
  const marks = useKanaMarks(HIRAGANA, writing.revision);
  const { kana, next } = writing;
  const rowIsDone = writing.finished && next?.row !== kana.row;

  return (
    <>
      <Stage
        ref={stage}
        idea={idea}
        title={copy.title}
        mood={writing.mood}
        said={writing.said}
        pingoAlt={t.pingoAlt}
        board={
          <KanaBoard
            writing={writing}
            after={rowIsDone && (
              <>
                <Link href={FIRST_LESSON} className="pg-btn pg-btn-primary" data-testid="stage-lesson">{t.toLesson}</Link>
                {next && (
                  <button type="button" className="pg-btn" onClick={() => writing.start(next)} aria-label={t.next(next.character)} data-testid="stage-next">
                    <span lang="ja" className="font-japanese text-[22px]">{next.character}</span>
                    <MaterialIcon name="arrow_forward" size={20} />
                  </button>
                )}
              </>
            )}
          />
        }
        book={
          <KanaBook items={HIRAGANA} marks={marks} writing={writing} title={t.hiragana} count={t.written(HIRAGANA.filter(({ id }) => marks[id].hand).length, HIRAGANA.length)}>
            <div className="st-book-foot">
              <Link href="/trilha" className="pg-btn pg-btn-primary" data-testid="landing-start">
                {copy.start}
                <MaterialIcon name="arrow_forward" size={22} />
              </Link>
              <a href="#how-works" className="pg-link">{copy.seeHowItWorks}</a>
              <ul>{[copy.badges.free, copy.badges.noSignUp, copy.badges.webApp].map(badge => <li key={badge}>{badge}</li>)}</ul>
            </div>
          </KanaBook>
        }
      />
      <SceneIdeas idea={idea} path="/" />
    </>
  );
}
