import { useRef, useState, type CSSProperties } from 'react';
import { Link } from 'wouter';
import { STICKERS } from '@/constants/stickers';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { WritingBoard, type WritingBoardHandle } from '@/components/notebook/WritingBoard';
import { useStrings } from '@/contexts/LocaleContext';
import { FIRST_KANA_STROKES } from '@/data/firstKana';
import { useSpeak } from '@/hooks/useSpeak';
import { saveHandwriting } from '@/services/progress/handwriting.local';
import { recordTracingPractice } from '@/services/progress/progress.local';

const FIRST_LESSON = '/trilha/nivel-0/hiragana-1';

/** The sounds on offer, each with the kana that has it. The right one is あ's. */
const SOUNDS = [
  { romaji: 'i', kana: 'い' },
  { romaji: 'a', kana: 'あ' },
  { romaji: 'o', kana: 'お' },
  { romaji: 'u', kana: 'う' },
];

type Phase = 'ask' | 'right' | 'write' | 'wrote';

/**
 * The landing's invitation: あ written stroke by stroke, Pingo beside it and one question, "what sound does it
 * make?". Whoever answers is asked to write it on the same square, and leaves for the first lesson having read
 * and written a kana. Nothing here counts as progress; the handwriting is kept for the notebook.
 */
export function LandingHero() {
  const strings = useStrings();
  const copy = strings.landing.hero;
  const t = strings.landing.invite;
  const board = strings.notebook.board;
  const speak = useSpeak();
  const [phase, setPhase] = useState<Phase>('ask');
  const [wrong, setWrong] = useState<string[]>([]);
  const [said, setSaid] = useState('');
  /** Replays the drawing of あ. */
  const [take, setTake] = useState(0);
  const boardRef = useRef<WritingBoardHandle>(null);
  const strokes = FIRST_KANA_STROKES[0];

  const pick = (romaji: string, kana: string) => {
    speak(kana, 0.85);
    if (kana === 'あ') {
      setSaid(t.right);
      setPhase('right');
      return;
    }
    setWrong(prev => [...prev, romaji]);
    setSaid(t.wrong(romaji, kana));
  };

  const startWriting = () => {
    setPhase('write');
    setSaid(board.start);
    window.setTimeout(() => boardRef.current?.showStroke(), 350);
  };

  const handleFinish = ({ strokes: own }: { strokes: string[] }) => {
    saveHandwriting('h-a', own);
    recordTracingPractice('h-a');
    setPhase('wrote');
    setSaid(t.wrote);
    speak('あ', 0.85);
  };

  const writing = phase === 'write' || phase === 'wrote';

  return (
    <section className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 pt-4 lg:pt-10 grid gap-x-16 gap-y-4 lg:gap-y-5 lg:grid-cols-[minmax(0,1.32fr)_minmax(0,1fr)] lg:grid-rows-[auto_auto_auto_1fr]">
      <h1 className="text-[27px] sm:text-4xl lg:text-[46px] leading-[1.14] tracking-[-0.03em] text-balance lg:col-start-2 lg:row-start-1 lg:pt-6">
        {copy.title}
      </h1>

      {/* あ and Pingo, who stands on the line of the page. */}
      <div className="lg:col-start-1 lg:row-start-1 lg:row-span-4 lg:self-center grid grid-cols-[minmax(0,1fr)_auto] items-end">
        <div className="relative w-full max-lg:max-w-[min(100%,34svh)] min-w-[200px]">
          {writing ? (
            <WritingBoard
              ref={boardRef}
              text="あ"
              glyphs={FIRST_KANA_STROKES}
              mark="flower"
              label={(done, total) => (done >= total ? board.labelDone('あ') : board.label('あ', done + 1, total))}
              onProgress={(done, total) => { if (done < total) setSaid(board.next(done + 1)); }}
              onMiss={miss => setSaid(board.misses[miss])}
              onFinish={handleFinish}
            />
          ) : (
            <div className="nb-paper">
              <svg viewBox="0 0 109 109" role="img" aria-label="あ">
                <path className="nb-cross" d="M54.5 0V109M0 54.5H109" />
                <g className="nb-model">{strokes.map(d => <path key={d} d={d} />)}</g>
                <g className="nb-ink nb-draw" key={take}>
                  {strokes.map((d, i) => <path key={d} d={d} pathLength={1} style={{ '--n': i } as CSSProperties} />)}
                </g>
                {phase === 'right' && (
                  <path className="nb-pen" pathLength={1} d="M66 6C34 0 6 24 5 55c-1 29 21 49 50 49 28 0 49-21 49-50C104 27 84 7 55 7" />
                )}
              </svg>
              <button type="button" className="pg-key absolute right-1 top-1" onClick={() => setTake(n => n + 1)} aria-label={t.replay} title={t.replay}>
                <MaterialIcon name="replay" size={22} />
              </button>
            </div>
          )}
        </div>
        <img
          src={STICKERS.celebrate.src}
          alt={copy.imageAlt}
          width={STICKERS.celebrate.width}
          height={STICKERS.celebrate.height}
          fetchPriority="high"
          className="w-[126px] sm:w-40 lg:w-[210px] -ml-12 sm:-ml-14 lg:-ml-[70px] -mr-1 -mb-1 relative pointer-events-none select-none"
        />
      </div>

      <p className="pg-lead lg:col-start-2 lg:row-start-2 max-lg:hidden">{copy.subtitle}</p>

      <div className="lg:col-start-2 lg:row-start-3 grid gap-3 lg:pt-3">
        <div className="min-h-[58px] lg:min-h-[64px] flex flex-col justify-end">
          {phase === 'ask' && <h2 id="invite-question" className="text-[21px] lg:text-2xl leading-tight">{t.question}</h2>}
          <p role="status" className={`leading-snug ${phase === 'ask' ? 'text-pg-red-ink font-bold' : 'text-[19px] font-bold'}`}>{said}</p>
        </div>

        {phase === 'ask' && (
          <div className="grid grid-cols-4 gap-2.5" role="group" aria-labelledby="invite-question">
            {SOUNDS.map(({ romaji, kana }) => (
              <button
                key={romaji}
                type="button"
                className="pg-btn pg-btn-xl px-0! font-hand text-[25px]!"
                disabled={wrong.includes(romaji)}
                onClick={() => pick(romaji, kana)}
                data-testid={`invite-${romaji}`}
              >
                {romaji}
              </button>
            ))}
          </div>
        )}

        {phase === 'right' && (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <button type="button" className="pg-btn pg-btn-primary pg-btn-xl max-sm:w-full" onClick={startWriting} autoFocus data-testid="invite-write">
              <MaterialIcon name="edit" size={22} />
              {t.write}
            </button>
            <Link href={FIRST_LESSON} className="pg-link">{t.toLesson}</Link>
          </div>
        )}

        {phase === 'write' && (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 min-h-[62px]">
            <button type="button" className="pg-btn" onClick={() => boardRef.current?.showStroke()}>
              <MaterialIcon name="play_arrow" size={22} />
              {board.show}
            </button>
            <Link href={FIRST_LESSON} className="pg-link">{t.toLesson}</Link>
          </div>
        )}

        {phase === 'wrote' && (
          <Link href={`${FIRST_LESSON}#h-i`} className="pg-btn pg-btn-primary pg-btn-xl sm:justify-self-start" data-testid="invite-go-on">
            {t.goOn}
            <MaterialIcon name="arrow_forward" size={22} />
          </Link>
        )}
      </div>

      <div className="lg:col-start-2 grid gap-1.5">
        <p className="text-(--color-text-secondary) leading-relaxed lg:hidden">{copy.subtitle}</p>
        {/* For whoever would rather go straight in. */}
        <div className="flex flex-wrap items-center gap-x-6">
          <Link href="/trilha" className="pg-link" data-testid="landing-start">
            {copy.start}
            <MaterialIcon name="arrow_forward" size={19} />
          </Link>
          <a href="#how-works" className="pg-link">{copy.seeHowItWorks}</a>
          <ul className="flex flex-wrap gap-x-4 text-[15.5px] text-(--color-text-secondary)">
            {[copy.badges.free, copy.badges.noSignUp, copy.badges.webApp].map(badge => <li key={badge}>{badge}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
