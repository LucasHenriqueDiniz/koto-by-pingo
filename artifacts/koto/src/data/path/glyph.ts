import type { PathOutlineStep } from '../../types/path';
import { allKana } from '../kana';

/** The steps whose title has no Japanese in it, by a piece of what they teach. */
const GLYPHS: Record<string, string> = {
  'como-se-escreve': '字',
  'primeiras-palavras': 'はい',
  'grupos-de-verbos': 'る',
  'forma-potencial': 'られる',
  'forma-passiva': 'られる',
  'forma-causativa': 'させる',
  'causativa-passiva': 'させられる',
  'keigo-basico': '敬語',
};

const characterOf = new Map(allKana.map(kana => [kana.id, kana.character]));

/**
 * The Japanese a step is about, to draw it on the path: the first kana of a kana step, the expression a lesson
 * teaches ("か" in "Perguntar com か"). A mark of a title (゛) is not one: it says nothing by itself.
 */
export function stepGlyph(step: PathOutlineStep): string {
  if (step.kanaIds?.length) return characterOf.get(step.kanaIds[0]) ?? '';
  return GLYPHS[step.id] ?? step.title['pt-BR'].match(/[\u3041-\u3096\u30a1-\u30fc\u4e00-\u9fff]+/)?.[0] ?? '';
}
