import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { MaterialIcon } from '../ui/MaterialIcon';
import { VoiceButton } from '../voice/VoiceButton';
import { WritingBoard, type WritingBoardHandle } from './WritingBoard';
import { StrokeOrder } from './StrokeOrder';
import type { StrokeMiss } from './strokeMatch';
import { KANA_MNEMONICS } from '../../data/path/mnemonics';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import { useSpeak } from '../../hooks/useSpeak';
import { useStrokes } from '../../hooks/useStrokes';
import { meaningIn } from '../../strings/locale';
import { getMasteredKana, recordKanaAttempt, recordTracingPractice } from '../../services/progress/progress.local';
import { recordStudy } from '../../services/progress/progress.storage';
import { saveHandwriting } from '../../services/progress/handwriting.local';
import type { KanaItem } from '../../types/kana';

interface KanaStudyProps {
  kana: KanaItem;
  /** The kana after this one, for the button under the board; none on the last. */
  next?: KanaItem;
  onNext?: (kana: KanaItem) => void;
  /** Called when a kana was written, so the page reads the progress again. */
  onWritten?: () => void;
  /** Under the buttons' place when there is no next kana: where the lesson goes on. */
  after?: ReactNode;
}

type Said = { text: string; tone?: 'right' | 'wrong' };

/**
 * One kana on the notebook's board: written over the model, then from memory, with its sound, its mnemonic and a
 * word that has it. Over the model it counts as study and as a tracing; from memory it is an answer like any
 * other, right when it came out without help.
 */
export function KanaStudy({ kana, next, onNext, onWritten, after }: KanaStudyProps) {
  const t = useStrings().notebook.board;
  const path = useStrings().path.step;
  const { locale } = useLocale();
  const speak = useSpeak();
  const { glyphs } = useStrokes(kana.character);
  const total = glyphs.flat().length;

  const board = useRef<WritingBoardHandle>(null);
  const [fromMemory, setFromMemory] = useState(false);
  const [done, setDone] = useState(0);
  const [mastered, setMastered] = useState(false);
  const [said, setSaid] = useState<Said>({ text: t.start });
  const [speaking, setSpeaking] = useState(false);
  /** A new board for each kana and each go at it. */
  const [round, setRound] = useState(0);

  const written = total > 0 && done >= total;
  const example = kana.examples?.[0];
  const mnemonic = locale === 'pt-BR' ? KANA_MNEMONICS[kana.id] : undefined;

  const open = useCallback((memory: boolean) => {
    setFromMemory(memory);
    setDone(0);
    setMastered(false);
    setSaid({ text: memory ? t.startFromMemory(kana.character) : t.start });
    setRound(n => n + 1);
  }, [kana.character, t]);

  useEffect(() => open(false), [kana.id, open]);

  const say = (text: string) => speak(text, 0.85, { onStart: () => setSpeaking(true), onEnd: () => setSpeaking(false) });

  const handleProgress = (strokes: number, all: number) => {
    setDone(strokes);
    if (strokes < all) setSaid({ text: fromMemory ? t.nextFromMemory : t.next(strokes + 1), tone: 'right' });
  };

  const handleMiss = (miss: StrokeMiss) => {
    const text = fromMemory && miss === 'wrongStart' ? t.misses.wrongStartFromMemory
      : fromMemory && miss === 'offPath' ? t.misses.offPathFromMemory
      : t.misses[miss];
    setSaid({ text, tone: 'wrong' });
  };

  const handleFinish = ({ strokes, helped }: { strokes: string[]; helped: boolean }) => {
    const knewIt = getMasteredKana([kana.id]).length > 0;
    recordTracingPractice(kana.id);
    if (fromMemory) recordKanaAttempt(kana.id, !helped, { mode: 'tracing', group: kana.group });
    else recordStudy(1);
    if ([...kana.character].length === 1) saveHandwriting(kana.id, strokes);
    const knowsIt = getMasteredKana([kana.id]).length > 0;
    setMastered(knowsIt);
    setSaid({
      text: knowsIt && !knewIt ? t.mastered(kana.character)
        : !fromMemory ? t.done(kana.character, kana.romaji)
        : helped ? t.doneWithHelp : t.doneFromMemory,
      tone: 'right',
    });
    say(kana.character);
    onWritten?.();
  };

  return (
    <div className="nb-study">
      <p className={`nb-said ${mastered ? 'pr-20' : ''}`} role="status" data-tone={said.tone}>{said.text}</p>

      <div className="nb-board" data-testid={`kana-board-${kana.id}`}>
        <WritingBoard
          key={`${kana.id}-${round}`}
          ref={board}
          text={kana.character}
          glyphs={glyphs}
          fromMemory={fromMemory}
          mark="circle"
          stamped={mastered}
          label={(stroke, all) => (all > 0 && stroke >= all ? t.labelDone(kana.character) : t.label(kana.character, stroke + 1, all))}
          onProgress={handleProgress}
          onMiss={handleMiss}
          onFinish={handleFinish}
        />
        <div className="nb-tray">
          <button type="button" onClick={() => say(kana.character)} aria-label={path.listen(kana.character)} data-speaking={speaking || undefined}>
            {kana.romaji}
            <MaterialIcon name="volume_up" size={20} />
          </button>
          <span>{total === 0 ? '' : written ? t.strokes(total) : t.stroke(done + 1, total)}</span>
          <button type="button" onClick={() => board.current?.showStroke()} disabled={written || total === 0} aria-label={t.show} title={t.show} data-testid="board-show">
            <MaterialIcon name="play_arrow" size={24} />
          </button>
          <button type="button" onClick={() => open(fromMemory)} disabled={total === 0} aria-label={t.clear} title={t.clear} data-testid="board-clear">
            <MaterialIcon name="ink_eraser" size={22} />
          </button>
        </div>
      </div>

      <div className="nb-notes">
        {mnemonic && <p className="nb-mnemonic">{mnemonic}</p>}
        <StrokeOrder glyphs={glyphs} className="max-lg:hidden" />
        {example && (
          <button type="button" className="nb-example" onClick={() => say(example.word)} aria-label={path.listen(example.word)}>
            <span lang="ja" className="font-japanese" style={{ '--chars': [...example.word].length } as CSSProperties}>{example.word}</span>
            <span>
              <strong>{meaningIn(example, locale)}</strong>
              {example.reading}
            </span>
            <MaterialIcon name="volume_up" size={22} className="text-pg-red-ink" />
          </button>
        )}
        <VoiceButton className="justify-self-start" />
        <div className="nb-actions">
          {next && onNext && (
            <button type="button" onClick={() => onNext(next)} className={`pg-btn ${written ? 'pg-btn-primary' : ''}`} data-testid="board-next">
              {written ? t.writeNext(next.character) : t.skipTo(next.character)}
              <MaterialIcon name="arrow_forward" size={20} />
            </button>
          )}
          {!next && after}
          {written && (
            <button type="button" onClick={() => open(true)} className="pg-btn" data-testid="board-memory">
              {fromMemory ? t.fromMemoryAgain : t.fromMemory}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

