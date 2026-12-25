import { Japanese } from '@/components/ui/Japanese';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { Sticker } from '../practice/Sticker';
import { VoiceButton } from '../voice/VoiceButton';
import { useSpeak } from '../../hooks/useSpeak';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import type { LessonBlock, PathExample } from '../../types/path';

/** Japanese examples are spaced by phrase at level 1; speech reads them without the spaces. */
const speakable = ({ japanese, reading = japanese }: PathExample) => ({ say: reading.replace(/\s+/g, ''), written: japanese.replace(/\s+/g, '') });

function ExampleRow({ example }: { example: PathExample }) {
  const speak = useSpeak();
  const { locale } = useLocale();
  const t = useStrings().path.step;
  return (
    <li>
      <button
        type="button"
        onClick={() => speak(speakable(example), 0.85)}
        className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 w-full py-3 text-left cursor-pointer"
        aria-label={t.listen(example.japanese)}
        data-testid="lesson-example-listen"
      >
        <span className="min-w-0 grid gap-0.5">
          {example.reading && <span lang="ja" className="text-[15px] leading-tight text-(--color-text-secondary)"><Japanese text={example.reading} /></span>}
          <span lang="ja" className="text-[22px] sm:text-[24px] lg:text-[28px] leading-snug"><Japanese text={example.japanese} /></span>
          <span className="text-[15.5px] text-(--color-text-secondary)">{example.romaji}</span>
          <strong className="leading-snug">{example.translation[locale]}</strong>
        </span>
        <span className="pg-key group-hover:bg-pg-ice"><MaterialIcon name="volume_up" size={24} /></span>
      </button>
    </li>
  );
}

interface LessonBlocksProps {
  blocks: LessonBlock[];
  /** From 1024px the tips stand at the side of the text instead of under it. */
  wide?: boolean;
}

/** Renders a lesson's blocks: paragraphs, examples with audio, tables and tips. */
export function LessonBlocks({ blocks, wide = false }: LessonBlocksProps) {
  const isTip = (block: LessonBlock) => block.kind === 'tip';
  if (wide && blocks.some(isTip) && !blocks.every(isTip)) {
    return (
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-2 lg:gap-14 lg:items-center">
        <LessonBlocks blocks={blocks.filter(block => !isTip(block))} />
        <LessonBlocks blocks={blocks.filter(isTip)} />
      </div>
    );
  }
  const firstToHear = blocks.findIndex(block => block.kind === 'examples');
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
      {blocks.map((block, i) => {
        switch (block.kind) {
          case 'paragraph':
            return (
              <p key={i} className="text-[17px] leading-[1.7] text-pretty">
                {block.text}
              </p>
            );
          case 'examples':
            return (
              <div key={i} className="grid grid-cols-[minmax(0,1fr)]">
                {i === firstToHear && <VoiceButton className="justify-self-end mb-1" />}
                <ul className="pg-ruled">
                  {block.items.map(example => (
                    <ExampleRow key={example.japanese} example={example} />
                  ))}
                </ul>
              </div>
            );
          case 'table':
            return (
              <div key={i} className="overflow-x-auto border border-pg-line-2">
                <table className="w-full">
                  <thead>
                    <tr>
                      {block.head.map(cell => (
                        <th key={cell} className="text-left font-hand text-[17px] text-pg-red-ink px-3.5 py-2 whitespace-nowrap border-l first:border-l-0 border-pg-line-2">
                          {cell}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="[&>tr]:border-t [&>tr]:border-pg-line-2">
                    {block.rows.map((row, r) => (
                      <tr key={r}>
                        {row.map((cell, c) => (
                          <td key={c} className="px-3.5 py-2.5 align-top border-l first:border-l-0 border-pg-line-2">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case 'tip':
            return (
              <div key={i} className="pg-tip">
                <Sticker pose="happy" />
                <div>
                  <p className="pg-tip-title">{block.title}</p>
                  <p className="pg-tip-text">{block.text}</p>
                </div>
              </div>
            );
        }
      })}
    </div>
  );
}
