import type { MaterialIconName } from '../components/ui/MaterialIcon';

/** Contexto avaliado contra cada condição de conquista. Ver services/progress/progress.local.ts#getAchievements. */
export interface AchievementContext {
  streakLongest: number;
  masteredKanaIds: Set<string>;
  masteredKatakanaBasicCount: number;
  vocabMastered: number;
  examsCompleted: number;
  studiedAfterHour23: boolean;
}

export interface Achievement {
  id: string;
  label: string;
  description: string;
  icon: MaterialIconName;
  isUnlocked: (ctx: AchievementContext) => boolean;
}

const VOWEL_KANA_IDS = ['h-a', 'h-i', 'h-u', 'h-e', 'h-o'];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'streak-14',
    label: 'Chama Viva',
    description: '14 dias seguidos',
    icon: 'local_fire_department',
    isUnlocked: (ctx) => ctx.streakLongest >= 14,
  },
  {
    id: 'kana-vowels',
    label: 'Primeiros Passos',
    description: 'Vogais dominadas',
    icon: 'bolt',
    isUnlocked: (ctx) => VOWEL_KANA_IDS.every((id) => ctx.masteredKanaIds.has(id)),
  },
  {
    id: 'vocab-20',
    label: 'Vocabularista',
    description: '20 palavras dominadas',
    icon: 'menu_book',
    isUnlocked: (ctx) => ctx.vocabMastered >= 20,
  },
  {
    id: 'first-exam',
    label: '1º Simulado',
    description: 'Simulado completo',
    icon: 'assignment',
    isUnlocked: (ctx) => ctx.examsCompleted >= 1,
  },
  {
    id: 'night-owl',
    label: 'Coruja Noturna',
    description: 'Estudar após 23h',
    icon: 'dark_mode',
    isUnlocked: (ctx) => ctx.studiedAfterHour23,
  },
  {
    id: 'katakana-master',
    label: 'Mestre Katakana',
    description: 'Dominar todos os 46',
    icon: 'workspace_premium',
    isUnlocked: (ctx) => ctx.masteredKatakanaBasicCount >= 46,
  },
];
