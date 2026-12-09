import type { Guide } from '../../types/guides';
import { hiraganaPronunciaGuide } from './hiragana-pronuncia';
import { katakanaPortuguesGuide } from './katakana-portugues';
import { jlptN5Guide } from './jlpt-n5';

/** Every guide, in the order the /guias index lists them. Each slug also needs a sitemap entry. */
export const guides: Guide[] = [hiraganaPronunciaGuide, katakanaPortuguesGuide, jlptN5Guide];

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides.find(guide => guide.slug === slug);
}

const MONTHS_PT = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
];

/**
 * "2026-12-09" -> "9 de dezembro de 2026". Read from the string rather than through Date, which
 * parses an ISO date as UTC midnight and shows the day before in Brazil.
 */
export function formatGuideDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  return `${day} de ${MONTHS_PT[month - 1]} de ${year}`;
}
