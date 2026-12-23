import { useRef } from 'react';
import { KANA_WORD_STROKES, KANJI_WORD_STROKES } from '../../data/headerStrokes';
import { usePassiveLoop } from '../../hooks/usePassiveLoop';
import { Pose } from '../ui/Pose';
import { SelfWriting } from './SelfWriting';

/** What stands at the right of a page's header: each one a small thing being done, over and over. All decoration. */

/** かな or 漢字 writing itself in two squares, and Pingo beside them. On a phone there is room for Pingo alone. */
export function WritingScene({ word }: { word: 'kana' | 'kanji' }) {
  return (
    <div className="flex items-end">
      <SelfWriting
        text={word === 'kana' ? 'かな' : '漢字'}
        glyphs={word === 'kana' ? KANA_WORD_STROKES : KANJI_WORD_STROKES}
        className="hidden lg:block w-[330px] mb-7"
      />
      <Pose pose={word === 'kana' ? 'happy' : 'writing'} className="w-20 sm:w-28 lg:w-[142px] lg:-ml-7" />
    </div>
  );
}

const BOARD_WORDS = ['ねこ', 'みず', 'はな', 'ほん', 'そら', 'いぬ'];

interface BoardSceneProps {
  words?: readonly string[];
  /** The width: everything on the board is measured from it. */
  className?: string;
}

/** Pingo at the board, a word at a time. */
export function BoardScene({ words = BOARD_WORDS, className = 'w-28 sm:w-44 lg:w-[290px]' }: BoardSceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const turn = usePassiveLoop(ref, { period: 3600, turns: 18 });
  const word = words[turn % words.length];
  return (
    <div ref={ref} className={`relative [container-type:inline-size] ${className}`} aria-hidden="true">
      <Pose pose="showing" className="w-full" />
      <span key={turn} lang="ja" className="nb-chalk absolute left-[57%] top-[21%] w-[36%] h-[45%] grid place-items-center font-japanese text-[15cqw] leading-none text-[#17171b]">{word}</span>
    </div>
  );
}

/** The option marked in each line of the answer sheet. */
const MARKS = [2, 0, 3, 1, 1, 2];

/** The answer sheet of an exam being filled in, and Pingo wishing luck. */
export function AnswerSheetScene() {
  const ref = useRef<HTMLDivElement>(null);
  const turn = usePassiveLoop(ref, { period: 1300, turns: (MARKS.length + 3) * 3 - 1 });
  /** Two beats with the sheet complete before a new one. */
  const filled = Math.min((turn % (MARKS.length + 3)) + 1, MARKS.length);
  return (
    <div ref={ref} className="flex items-end" aria-hidden="true">
      <svg viewBox="0 0 150 188" className="hidden lg:block w-[172px] mb-7 -rotate-3">
        <rect x="1" y="1" width="148" height="186" rx="8" fill="var(--pg-surface)" stroke="var(--pg-line-2)" strokeWidth="1.6" />
        <path d="M14 34H136" stroke="var(--pg-red)" strokeWidth="1.6" />
        <text x="14" y="26" fontSize="17" fontWeight="600" fill="currentColor" fontFamily="var(--app-font-hand)">N5</text>
        {MARKS.map((mark, row) => {
          const y = 54 + row * 22;
          return (
            <g key={row}>
              <text x="15" y={y + 4.5} fontSize="12.5" fill="hsl(var(--text-secondary))" fontFamily="var(--app-font-hand)">{row + 1}</text>
              {[0, 1, 2, 3].map(option => {
                const x = 44 + option * 27;
                const marked = option === mark && row < filled;
                return (
                  <g key={option}>
                    <ellipse cx={x} cy={y} rx="9" ry="6.4" fill="none" stroke="var(--pg-line-2)" strokeWidth="1.4" />
                    <ellipse cx={x} cy={y} rx="9" ry="6.4" fill="currentColor" className="nb-filled" data-on={marked || undefined} />
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
      <Pose pose="happy" className="w-20 sm:w-28 lg:w-[150px] lg:-ml-3" />
    </div>
  );
}

const LOOSE_KANA = ['あ', 'ね', 'き', 'ふ', 'す', 'も', 'ゆ', 'の'];

/** Kana that leave Pingo's notebook and float away, one at a time. */
export function LooseKana({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const turn = usePassiveLoop(ref, { period: 2400, turns: 24 });
  return (
    <span ref={ref} className={`absolute block size-10 ${className}`} aria-hidden="true">
      {turn > 0 && [turn, turn - 1].filter(n => n > 0).map(n => (
        <span key={n} lang="ja" className="nb-loose" data-way={n % 2 ? 'left' : 'right'}>{LOOSE_KANA[n % LOOSE_KANA.length]}</span>
      ))}
    </span>
  );
}
