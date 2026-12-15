import { Card, CardContent } from '@/components/ui/card';
import { useStrings } from '@/contexts/LocaleContext';
import type { Strings } from '@/strings';

export interface VocabItem {
  character: string;
  romaji: string;
  meaning: string;
}

export interface VocabCardPreviewProps {
  items?: VocabItem[];
}

/** The words shown when no items are passed; each meaning comes from the catalogue, by romaji. */
const defaultWords: { character: string; romaji: keyof Strings['landing']['vocabPreview'] }[] = [
  { character: '犬', romaji: 'inu' },
  { character: '猫', romaji: 'neko' },
  { character: '本', romaji: 'hon' },
];

export function VocabCardPreview({ items }: VocabCardPreviewProps) {
  const meanings = useStrings().landing.vocabPreview;
  const shown: VocabItem[] =
    items ?? defaultWords.map((word) => ({ ...word, meaning: meanings[word.romaji] }));
  return (
    <div className="flex gap-4 overflow-x-auto pb-2">
      {shown.map((item, index) => (
        <Card key={index} className="flex-shrink-0 w-28 border-2">
          <CardContent className="p-4 text-center space-y-2">
            <div className="text-3xl font-bold text-primary font-japanese">
              {item.character}
            </div>
            <p className="text-xs text-[hsl(var(--text-secondary))] font-semibold">{item.romaji}</p>
            <p className="text-xs font-medium text-foreground">{item.meaning}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
