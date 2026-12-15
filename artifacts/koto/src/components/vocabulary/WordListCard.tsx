import type { VocabularyWord } from '../../types/vocabulary';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { usePlatform } from '../../contexts/PlatformContext';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import { meaningIn } from '../../strings/locale';

interface WordListCardProps {
  word: VocabularyWord;
  /** Mastery level 0–5 (derived from real progress). */
  mastery: number;
  categoryLabel: string;
}

export function WordListCard({ word, mastery, categoryLabel }: WordListCardProps) {
  const { speech } = usePlatform();
  const t = useStrings().vocabulary.wordList;
  const { locale } = useLocale();
  const handleSpeak = () => speech.speak(word.kana, 0.85);

  return (
    <div className="pg-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-center gap-4 min-w-0">
        <div className="min-w-16 h-16 px-2 rounded-[16px] border-2 border-pg-line bg-pg-ice flex items-center justify-center flex-shrink-0">
          <span className="text-2xl font-bold text-foreground font-japanese">{word.japanese}</span>
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-0.5 flex-wrap">
            <span className="text-[15px] font-bold text-pg-sky-ink font-japanese">{word.kana}</span>
            <span className="text-(--color-text-secondary) opacity-40">•</span>
            <span className="text-[14px] font-semibold text-(--color-text-secondary)">{word.romaji}</span>
          </div>
          <h4 className="text-[18px] font-black text-foreground truncate">{meaningIn(word, locale)}</h4>
          <div className="flex gap-2 mt-2 flex-wrap">
            <span className="pg-chip text-[11px] px-2 py-0.5" data-tone="green">{categoryLabel}</span>
            <span className="pg-chip text-[11px] px-2 py-0.5">{word.level}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 flex-shrink-0">
        <div className="flex flex-col items-end">
          <span className="pg-label text-[11px] mb-1">{t.mastery}</span>
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className={`size-2.5 rounded-full ${i < mastery ? 'bg-pg-sky' : 'bg-pg-line'}`} />
            ))}
          </div>
        </div>
        <button
          onClick={handleSpeak}
          aria-label={t.listen(word.kana)}
          className="size-11 rounded-full border-2 border-pg-sky-line bg-pg-sky-wash flex items-center justify-center text-pg-sky-ink hover:bg-pg-sky hover:text-white transition-colors"
        >
          <MaterialIcon name="volume_up" size={22} />
        </button>
      </div>
    </div>
  );
}
