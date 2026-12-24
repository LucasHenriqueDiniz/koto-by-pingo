import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import type { WritingBoardHandle } from '@/components/notebook/WritingBoard';
import type { StrokeMiss } from '@/components/notebook/strokeMatch';
import { useLocale, useStrings } from '@/contexts/LocaleContext';
import { FIRST_KANA_STROKES } from '@/data/firstKana';
import { loadKana } from '@/data/strokeData';
import { useSpeak } from '@/hooks/useSpeak';
import { useStrokes } from '@/hooks/useStrokes';
import { saveHandwriting } from '@/services/progress/handwriting.local';
import { recordTracingPractice } from '@/services/progress/progress.local';
import { meaningIn } from '@/strings/locale';
import type { KanaItem } from '@/types/kana';
import { flyInk } from './flyInk';

/** How long the finished kana stays on the board before it goes to the notebook. */
const ADMIRE_MS = 750;

/**
 * The game of the front page: a kana on the board, written stroke by stroke, that goes to its square of the notebook
 * and calls for the next one. What is written is kept as practice, the way the lessons keep it.
 */
export function useWriting(items: KanaItem[], first: KanaItem, stage: RefObject<HTMLElement | null>) {
  const strings = useStrings();
  const board = strings.notebook.board;
  const t = strings.landing.stage;
  const { locale } = useLocale();
  const speak = useSpeak();
  const handle = useRef<WritingBoardHandle>(null);
  const [kana, setKana] = useState(first);
  /** Changes at every start: the board begins again even when the kana is the same. */
  const [round, setRound] = useState(0);
  const [finished, setFinished] = useState(false);
  const [said, setSaid] = useState<string>(board.start);
  const [mood, setMood] = useState<'calm' | 'party' | 'oops'>('calm');
  /** Changes when a kana lands on the notebook: what is on the page is read again. */
  const [revision, setRevision] = useState(0);
  const [progress, setProgress] = useState({ done: 0, total: 0 });
  /** Counts the right strokes, for Pingo to nod at each. */
  const [beat, setBeat] = useState(0);
  const loaded = useStrokes(kana.character === 'あ' ? '' : kana.character);
  const glyphs = kana.character === 'あ' ? FIRST_KANA_STROKES : loaded.glyphs;
  const onStage = useRef(true);
  const timer = useRef(0);

  useEffect(() => {
    onStage.current = true;
    return () => {
      onStage.current = false;
      window.clearTimeout(timer.current);
    };
  }, []);

  const at = items.findIndex(item => item.id === kana.id);
  const next = items[at + 1];

  const start = useCallback((item: KanaItem) => {
    setKana(item);
    setRound(n => n + 1);
    setFinished(false);
    setMood('calm');
    setSaid(board.start);
    setProgress({ done: 0, total: 0 });
    speak(item.character, 0.85);
    window.setTimeout(() => handle.current?.focus(), 60);
  }, [board, speak]);

  const handleProgress = (done: number, total: number) => {
    void loadKana();
    setProgress({ done, total });
    setBeat(n => n + 1);
    setMood('calm');
    if (done < total) setSaid(board.next(done + 1));
  };

  const handleMiss = (miss: StrokeMiss) => {
    setMood('oops');
    setSaid(board.misses[miss]);
  };

  const handleFinish = ({ strokes }: { strokes: string[] }) => {
    saveHandwriting(kana.id, strokes);
    recordTracingPractice(kana.id);
    speak(kana.character, 0.85);
    setFinished(true);
    setMood('party');
    const word = kana.examples?.[0];
    setSaid(`${board.done(kana.character, kana.romaji)}${word ? ` ${t.inWord(word.word, meaningIn(word, locale))}` : ''}`);
    timer.current = window.setTimeout(async () => {
      const paper = stage.current?.querySelector('.nb-paper > svg');
      const square = stage.current?.querySelector(`[data-testid="book-${kana.id}"] .nb-square`);
      if (paper && square && [...kana.character].length === 1) await flyInk(strokes, paper, square);
      if (onStage.current) setRevision(n => n + 1);
    }, ADMIRE_MS);
  };

  return { kana, round, next, glyphs, finished, said, mood, beat, revision, progress, handle, start, handleProgress, handleMiss, handleFinish, speak };
}

export type Writing = ReturnType<typeof useWriting>;
