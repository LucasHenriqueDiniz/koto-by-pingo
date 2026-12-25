import type { CSSProperties } from 'react';
import { Japanese } from '@/components/ui/Japanese';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { Sticker } from '../practice/Sticker';
import { VoiceButton } from '../voice/VoiceButton';
import { useSpeak } from '../../hooks/useSpeak';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import type { LessonBlock, PathExample } from '../../types/path';
import { Sheet } from '../kit';
import { LessonCheck } from './LessonCheck';
import { SentenceWalk } from './SentenceWalk';
import { speakable } from './speakable';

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

/** The end of `word` that is not in `other`: what changes from たべる to たべない. */
function Changed({ word, other }: { word: string; other: string }) {
  let same = 0;
  while (same < word.length && word[same] === other[same]) same++;
  return <span lang="ja">{word.slice(0, same)}{same < word.length && <mark>{word.slice(same)}</mark>}</span>;
}

function NumberKey({ label, japanese, romaji, written = japanese, odd }: { label: string; japanese: string; romaji: string; written?: string; odd?: boolean }) {
  const speak = useSpeak();
  const t = useStrings().path.step;
  return (
    <li>
      <button type="button" onClick={() => speak({ say: japanese, written }, 0.85)} aria-label={`${label}: ${t.listen(japanese)}`} data-odd={odd || undefined}>
        <b>{label}</b>
        <span lang="ja">{japanese}</span>
        <small>{romaji}</small>
      </button>
    </li>
  );
}

const SOUNDS = new Set<LessonBlock['kind']>(['examples', 'walk', 'numbers']);

/** A whole lesson: a sheet for the opening and one for each part, numbered. */
export function LessonSheets({ blocks }: { blocks: LessonBlock[] }) {
  const t = useStrings().path.lesson;
  const sheets: { title?: string; blocks: LessonBlock[] }[] = [{ blocks: [] }];
  for (const block of blocks) {
    if (block.kind === 'part') sheets.push({ title: block.title, blocks: [] });
    else sheets[sheets.length - 1].blocks.push(block);
  }
  const parts = sheets.length - 1;
  const firstToHear = sheets.findIndex(sheet => sheet.blocks.some(block => SOUNDS.has(block.kind)));
  return sheets.map((sheet, i) => (
    <Sheet key={i} tape={i === 0 ? 'red' : undefined} as={sheet.title ? 'section' : 'div'} className="grid grid-cols-[minmax(0,1fr)] gap-4">
      {sheet.title && (
        <header className="grid gap-1.5 justify-items-start">
          <span className="pl-part">{t.part(i, parts)}</span>
          <h2 className="pg-section-title">{sheet.title}</h2>
        </header>
      )}
      <LessonBlocks blocks={sheet.blocks} voice={i === firstToHear} />
    </Sheet>
  ));
}

interface LessonBlocksProps {
  /** Whether the choice of voice stands over the first thing to hear. */
  voice?: boolean;
  blocks: LessonBlock[];
  /** From 1024px the tips stand at the side of the text instead of under it. */
  wide?: boolean;
}

/** Renders a lesson's blocks: paragraphs, examples with audio, tables and tips. */
export function LessonBlocks({ blocks, wide = false, voice = true }: LessonBlocksProps) {
  const t = useStrings().path.lesson;
  const isTip = (block: LessonBlock) => block.kind === 'tip';
  if (wide && blocks.some(isTip) && !blocks.every(isTip)) {
    return (
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-2 lg:gap-14 lg:items-center">
        <LessonBlocks blocks={blocks.filter(block => !isTip(block))} />
        <LessonBlocks blocks={blocks.filter(isTip)} />
      </div>
    );
  }
  const firstToHear = voice ? blocks.findIndex(block => SOUNDS.has(block.kind)) : -1;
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
          case 'walk':
            return (
              <div key={i} className="grid grid-cols-[minmax(0,1fr)]">
                {i === firstToHear && <VoiceButton className="justify-self-end mb-2" />}
                <SentenceWalk sentence={block.sentence} stops={block.stops} />
              </div>
            );
          case 'numbers':
            return (
              <div key={i} className="grid grid-cols-[minmax(0,1fr)]">
                {i === firstToHear && <VoiceButton className="justify-self-end mb-2" />}
                <ul className="pl-numbers">{block.items.map(item => <NumberKey key={item.label} {...item} />)}</ul>
              </div>
            );
          case 'change':
            return (
              <ul key={i} className="pl-change">
                {block.items.map(({ from, to, note }) => (
                  <li key={to + from} style={{ '--letters': Math.max(from.length, to.length) } as CSSProperties}>
                    <Changed word={from} other={to} />
                    <span aria-hidden="true">→</span>
                    <Changed word={to} other={from} />
                    <small>{note}</small>
                  </li>
                ))}
              </ul>
            );
          case 'mistake':
            return (
              <div key={i} className="pl-mistake">
                <p className="font-bold">{t.mistake}</p>
                <p>{block.text}</p>
              </div>
            );
          case 'check':
            return <LessonCheck key={i} question={block.question} />;
          // `LessonSheets` turns it into a sheet.
          case 'part':
            return null;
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
