import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { usePlatform } from '../../contexts/PlatformContext';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import type { LessonBlock, PathExample } from '../../types/path';

/** Japanese examples are spaced by phrase at level 1; speech reads them without the spaces. */
function speakable(text: string): string {
  return text.replace(/\s+/g, '');
}

function ExampleRow({ example }: { example: PathExample }) {
  const { speech } = usePlatform();
  const { locale } = useLocale();
  const t = useStrings().path.step;
  return (
    <li className="flex items-start gap-3 py-2.5">
      <button
        type="button"
        onClick={() => speech.speak(speakable(example.reading ?? example.japanese), 0.85)}
        className="mt-0.5 flex-shrink-0 w-9 h-9 rounded-full border border-border flex items-center justify-center text-[--color-text-secondary] hover:border-primary hover:text-primary transition-colors"
        aria-label={t.listen(example.japanese)}
      >
        <MaterialIcon name="volume_up" size={18} />
      </button>
      <div className="min-w-0">
        <p className="font-japanese text-lg text-foreground leading-snug">{example.japanese}</p>
        {example.reading && <p className="font-japanese text-sm text-[--color-text-secondary]">{example.reading}</p>}
        <p className="text-xs font-mono text-[--color-text-secondary]">{example.romaji}</p>
        <p className="text-sm text-foreground">{example.translation[locale]}</p>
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
              <p key={i} className="text-[15px] text-foreground leading-relaxed">
                {block.text}
              </p>
            );
          case 'examples':
            return (
              <ul key={i} className="bg-background border border-border rounded-xl px-4 divide-y divide-border">
                {block.items.map(example => (
                  <ExampleRow key={example.japanese} example={example} />
                ))}
              </ul>
            );
          case 'table':
            return (
              <div key={i} className="overflow-x-auto border border-border rounded-xl">
                <table className="w-full text-sm">
                  <thead className="bg-muted">
                    <tr>
                      {block.head.map(cell => (
                        <th key={cell} className="text-left font-semibold px-3 py-2 whitespace-nowrap">
                          {cell}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {block.rows.map((row, r) => (
                      <tr key={r}>
                        {row.map((cell, c) => (
                          <td key={c} className="px-3 py-2 align-top">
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
              <div key={i} className="bg-accent rounded-xl px-4 py-3">
                <p className="text-sm font-bold text-primary">{block.title}</p>
                <p className="text-sm text-foreground leading-relaxed">{block.text}</p>
              </div>
            );
        }
      })}
    </div>
  );
}
