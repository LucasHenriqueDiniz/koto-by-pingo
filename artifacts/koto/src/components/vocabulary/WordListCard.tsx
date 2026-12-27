import type { VocabularyWord } from '../../types/vocabulary';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { useSpeak } from '../../hooks/useSpeak';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import { meaningIn } from '../../strings/locale';

interface WordListCardProps {
  word: VocabularyWord;
  /** Mastery level 0–5 (derived from real progress). */
  mastery: number;
  categoryLabel: string;
}

/** A word on a ruled line: how it is written and read, what it means, and how well it is known, in five little squares. */
export function WordListCard({ word, mastery, categoryLabel }: WordListCardProps) {
  const speak = useSpeak();
  const t = useStrings().vocabulary.wordList;
  const { locale } = useLocale();

  return (
    <li className="grid grid-cols-[44px_minmax(0,1fr)_auto] sm:grid-cols-[44px_minmax(0,1.1fr)_minmax(0,1.2fr)_minmax(0,1fr)_auto] items-center gap-x-4 py-2.5">
      <button type="button" onClick={() => speak({ say: word.kana, written: word.japanese }, 0.85)} aria-label={t.listen(word.kana)} className="pg-key">
        <MaterialIcon name="volume_up" size={23} />
      </button>
      <p className="min-w-0">
        <span lang="ja" className="font-japanese text-[27px] leading-tight">{word.japanese}</span>
        <span className="block text-[15px] text-(--color-text-secondary)"><span lang="ja" className="font-japanese">{word.kana}</span> · {word.romaji}</span>
      </p>
      <p className="font-bold leading-snug max-sm:col-start-2 max-sm:row-start-2">{meaningIn(word, locale)}</p>
      <p className="text-[15px] text-(--color-text-secondary) max-sm:col-start-2 max-sm:row-start-3">{categoryLabel} · {word.level}</p>
      <div className="grid gap-1 justify-items-end max-sm:col-start-3 max-sm:row-start-1">
        <span className="text-[15px] text-(--color-text-secondary)">{t.mastery}</span>
        <span className="flex">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className={`size-3.5 -ml-px border border-pg-line-2 ${i < mastery ? 'bg-foreground' : ''}`} />
          ))}
        </span>
      </div>
    </li>
  );
}
