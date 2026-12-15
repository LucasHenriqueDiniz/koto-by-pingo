import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { useSpeak } from '../../hooks/useSpeak';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import type { LessonBlock, PathExample } from '../../types/path';

/** Japanese examples are spaced by phrase at level 1; speech reads them without the spaces. */
function speakable(text: string): string {
  return text.replace(/\s+/g, '');
}

function ExampleRow({ example }: { example: PathExample }) {
  const speak = useSpeak();
  const { locale } = useLocale();
  const t = useStrings().path.step;
  return (
    <li className="flex items-start gap-3 py-3">
      <button
        type="button"
        onClick={() => speak(speakable(example.reading ?? example.japanese), 0.85)}
        className="mt-0.5 flex-shrink-0 w-10 h-10 rounded-full border-2 border-pg-sky-line bg-pg-sky-wash flex items-center justify-center text-pg-sky-ink hover:brightness-95 transition"
        aria-label={t.listen(example.japanese)}
        data-testid="lesson-example-listen"
      >
        <MaterialIcon name="volume_up" size={20} />
      </button>
      <div className="min-w-0">
        <p lang="ja" className="font-japanese text-xl text-foreground leading-snug">{example.japanese}</p>
        {example.reading && <p lang="ja" className="font-japanese text-sm text-(--color-text-secondary)">{example.reading}</p>}
        <p className="text-[13px] font-bold font-mono text-(--color-text-secondary)">{example.romaji}</p>
        <p className="text-[15px] font-semibold text-foreground">{example.translation[locale]}</p>
      </div>
    </li>
  );
}

/** Renders a lesson's blocks: paragraphs, examples with audio, tables and tips. */
export function LessonBlocks({ blocks }: { blocks: LessonBlock[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, i) => {
        switch (block.kind) {
          case 'paragraph':
            return (
              <p key={i} className="text-base font-medium text-foreground leading-relaxed">
                {block.text}
              </p>
            );
          case 'examples':
            return (
              <ul key={i} className="pg-card px-4 divide-y-2 divide-[var(--pg-line)]">
                {block.items.map(example => (
                  <ExampleRow key={example.japanese} example={example} />
                ))}
              </ul>
            );
          case 'table':
            return (
              <div key={i} className="overflow-x-auto pg-card">
                <table className="w-full text-[15px]">
                  <thead className="bg-[var(--pg-ice)]">
                    <tr>
                      {block.head.map(cell => (
                        <th key={cell} className="text-left font-extrabold px-4 py-2.5 whitespace-nowrap">
                          {cell}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y-2 divide-[var(--pg-line)]">
                    {block.rows.map((row, r) => (
                      <tr key={r}>
                        {row.map((cell, c) => (
                          <td key={c} className="px-4 py-2.5 align-top font-medium">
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
              <div key={i} className="grid gap-1 rounded-[22px] border-2 border-pg-beak-line bg-pg-beak-wash px-5 py-4">
                <p className="flex items-center gap-1.5 text-[13px] font-black uppercase tracking-[0.08em] text-pg-beak-ink">
                  <MaterialIcon name="lightbulb" size={18} />
                  {block.title}
                </p>
                <p className="text-[15px] font-semibold text-foreground leading-relaxed">{block.text}</p>
              </div>
            );
        }
      })}
    </div>
  );
}
