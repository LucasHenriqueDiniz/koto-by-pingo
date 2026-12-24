import { useRef } from 'react';
import { usePassiveLoop } from '../../hooks/usePassiveLoop';
import { Pose } from '../ui/Pose';

/** What stands at the right of a page's header: each one a small thing being done, over and over. All decoration. */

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
