interface KanaCharacterCardProps {
  character: string;
  romaji?: string;
  showRomaji?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<'xs' | 'sm' | 'md' | 'lg', string> = {
  xs: 'w-20 h-20 text-3xl',
  sm: 'w-24 h-24 sm:w-28 sm:h-28 text-5xl',
  md: 'w-36 h-36 text-6xl',
  lg: 'w-44 h-44 text-7xl',
};

export function KanaCharacterCard({ character, romaji, showRomaji, size = 'lg', className = '' }: KanaCharacterCardProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-[20px] border-2 border-pg-line-2 bg-(--pg-surface) shadow-[0_3px_0_var(--pg-line-2)] ${SIZE_CLASSES[size]} ${className}`}
      data-testid="kana-character-card"
    >
      <span
        className="font-medium select-none font-japanese"
        data-testid="kana-character"
      >
        {character}
      </span>
      {showRomaji && romaji && (
        <span className="text-sm font-black uppercase tracking-wide text-(--color-text-secondary) mt-1" data-testid="kana-romaji-hint">
          {romaji}
        </span>
      )}
    </div>
  );
}
