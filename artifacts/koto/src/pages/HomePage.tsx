import { useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { MaterialIcon, type MaterialIconName } from '@/components/ui/MaterialIcon';
import { updatePageSEO } from '../utils/seo';
import { getKanaStats, getKanaAccuracy, getWeeklyActivity } from '../services/progress/progress.local';
import { getWordOfDay } from '../utils/dailyWord';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { meaningIn } from '../strings/locale';
import type { Strings } from '../strings';
import type { KanaTrainingMode } from '../types/kana';

/** A kana training mode that has a quick-start button, and so a label in the catalogue. */
type QuickModeId = Extract<KanaTrainingMode, keyof Strings['app']['home']['quickModes']>;

interface QuickMode {
  mode: QuickModeId;
  icon: MaterialIconName;
}

const QUICK_MODES: QuickMode[] = [
  { mode: 'flashcards', icon: 'style' },
  { mode: 'multiple_choice', icon: 'quiz' },
  { mode: 'listening', icon: 'hearing' },
  { mode: 'tracing', icon: 'stylus' },
];

export function HomePage() {
  const [, navigate] = useLocation();
  const [, setKanaMode] = useLocalStorage<KanaTrainingMode>('kana_train_mode', 'typing');
  const home = useStrings().app.home;
  const { locale } = useLocale();

  useEffect(() => {
    updatePageSEO(home.seoTitle, home.seoDescription);
  }, [home]);

  const stats = getKanaStats();
  const accuracy = getKanaAccuracy();
  const masteryPct = stats.total > 0 ? Math.round((stats.mastered / stats.total) * 100) : 0;
  const weekly = getWeeklyActivity();
  const todayCount = weekly[weekly.length - 1]?.count ?? 0;
  const wordOfDay = getWordOfDay();

  const startQuick = (mode: KanaTrainingMode) => {
    setKanaMode(mode);
    navigate('/kana/treinar');
  };

  return (
    <div className="max-w-6xl mx-auto px-5 lg:px-10 py-8 space-y-7">
      {/* Greeting */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex items-center justify-between flex-wrap gap-4"
      >
        <div>
          <h1 className="font-heading text-2xl md:text-3xl font-extrabold text-foreground mb-2">{home.greeting}</h1>
        </div>
        <Link
          href="/kana"
          className="flex items-center gap-2 px-5 py-3 rounded-full bg-card border border-border text-foreground font-semibold text-sm hover:border-primary hover:text-primary transition-colors"
        >
          {`${home.practiceKana} `}<MaterialIcon name="arrow_forward" size={18} />
        </Link>
      </motion.div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-5 items-start">
        {/* Left column */}
        <div className="flex flex-col gap-5">
          {/* Pick up where you left off (real kana progress) */}
          <div className="relative overflow-hidden bg-primary rounded-2xl p-7 text-primary-foreground flex items-center gap-6">
            <div className="absolute -right-5 -bottom-8 font-japanese font-bold text-[160px] leading-none opacity-10 pointer-events-none select-none">さ</div>
            <div className="flex-1 relative z-10 min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-widest opacity-70 mb-2">{home.resumeEyebrow}</div>
              <div className="font-heading text-xl font-extrabold mb-1">{home.resumeTitle}</div>
              <div className="font-japanese text-lg tracking-widest opacity-85 mb-4">あ か さ た な</div>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-1 bg-white/25 rounded-full overflow-hidden">
                  <div className="h-full bg-white rounded-full" style={{ width: `${masteryPct}%` }} />
                </div>
                <span className="text-xs opacity-80">{masteryPct}%</span>
              </div>
            </div>
            <Link
              href="/kana/treinar"
              className="relative z-10 flex items-center gap-1.5 bg-white/20 border border-white/30 px-5 py-3 rounded-full font-bold text-sm whitespace-nowrap hover:bg-white/30 transition-colors flex-shrink-0"
            >
              {`${home.resume} `}<MaterialIcon name="arrow_forward" size={18} />
            </Link>
          </div>

          {/* Quick access */}
          <div>
            <div className="text-xs font-bold text-[--color-text-secondary] uppercase tracking-wider mb-3.5">{home.quickAccess}</div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {QUICK_MODES.map(q => (
                <button
                  key={q.mode}
                  onClick={() => startQuick(q.mode)}
                  className="bg-card border border-border rounded-2xl p-5 flex flex-col items-center gap-2.5 hover:border-primary hover:bg-accent hover:-translate-y-0.5 transition-all"
                  data-testid={`quick-${q.mode}`}
                >
                  <div className="w-11 h-11 bg-accent rounded-xl flex items-center justify-center text-primary">
                    <MaterialIcon name={q.icon} filled size={24} />
                  </div>
                  <span className="text-sm font-bold text-foreground">{home.quickModes[q.mode]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Mini stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-card border border-border rounded-xl p-4">
              <div className="text-[11px] text-[--color-text-secondary] font-semibold uppercase tracking-wider mb-1.5">{home.masteredKana}</div>
              <div className="font-heading text-xl font-extrabold text-foreground">
                {stats.mastered}<span className="text-sm text-muted-foreground/50">/{stats.total}</span>
              </div>
            </div>
            <div className="bg-card border border-border rounded-xl p-4">
              <div className="text-[11px] text-[--color-text-secondary] font-semibold uppercase tracking-wider mb-1.5">{home.accuracy}</div>
              <div className="font-heading text-xl font-extrabold text-[hsl(var(--tertiary))]">{accuracy}%</div>
            </div>
            <div className="bg-card border border-border rounded-xl p-4">
              <div className="text-[11px] text-[--color-text-secondary] font-semibold uppercase tracking-wider mb-1.5">{home.today}</div>
              <div className="font-heading text-xl font-extrabold text-foreground">{todayCount}</div>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-4">
          {/* Word of the day */}
          <div className="bg-foreground rounded-2xl overflow-hidden relative">
            <div className="p-5 pb-0 relative">
              <div className="text-[10px] font-bold tracking-widest uppercase text-background/50 mb-3">{home.wordOfDay}</div>
              <div className="font-japanese text-[110px] font-extrabold text-background leading-none mb-2">{wordOfDay.japanese}</div>
              <div className="absolute right-3 top-7 font-japanese text-[180px] font-extrabold text-background opacity-[0.04] leading-none pointer-events-none">{wordOfDay.japanese}</div>
            </div>
            <div className="bg-primary px-5 py-4 flex items-center gap-3">
              <span className="text-2xl">✨</span>
              <div>
                <div className="font-heading text-sm font-extrabold text-primary-foreground uppercase tracking-wide">{meaningIn(wordOfDay, locale)} · {wordOfDay.kana}</div>
                <div className="text-[11px] text-primary-foreground/70 mt-0.5">{wordOfDay.romaji}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
