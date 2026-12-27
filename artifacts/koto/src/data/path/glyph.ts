import type { PathOutlineStep } from '../../types/path';
import { allKana } from '../kana';

/** The steps whose title has no Japanese in it, or starts with a word too long for the square: a piece of what they teach. */
const GLYPHS: Record<string, string> = {
  'como-se-escreve': '字',
  'primeiras-palavras': 'はい',
  'frase-antes-do-nome': 'かったほん',
  'revisao-nivel-1': '復習',
  'revisao-n5': '復習',
  'revisao-n4': '復習',
  'to-omoimasu': 'かも',
  'nao-faca-tenho-que': 'ないで',
  'pode-nao-pode': 'てもいい',
  'forma-te': 'て',
  'grupos-de-verbos': 'る',
  'forma-potencial': 'られる',
  'forma-passiva': 'られる',
  'forma-causativa': 'させる',
  'causativa-passiva': 'させられる',
  'keigo-basico': '敬語',
  'keigo-modestia': '申す',
  'ni-itatte': 'にいたる',
  'ni-chigainai': 'おそれがある',
  'ni-kakawarazu': 'をとわず',
  'to-ie-domo': 'とはいえ',
  'kiwamari-nai': 'のきわみ',
  'ni-hikikae': 'にもまして',
  'yogi-naku': 'をもって',
};

/** Four characters or more go in two lines of the square, and the space says where: a word is never cut in the middle. */
const IN_TWO_LINES = new Map(
  ['かった ほん', 'ても いい', 'させ られる', 'て います', 'ま しょう', 'て あげる', 'て しまう', 'ように なる', 'ことに する', 'おかげ で', 'に ついて', 'て ほしい', 'かわり に', 'わけが ない', 'おそれ がある', 'だけで なく', 'に とって', 'に しては', 'を とわず', 'に つれて', 'に おいて', 'が さいご', 'までも ない', 'とは いえ', 'てやま ない', 'の きわみ', 'と あって', 'にも まして', 'きらい がある', 'を もって', 'しまつ だ', 'を よそに', 'に いたる', 'に たえる'].map(lines => [lines.replace(' ', ''), lines.split(' ')]),
);

const characterOf = new Map(allKana.map(kana => [kana.id, kana.character]));

/**
 * The Japanese a step is about, to draw it on the path: the first kana of a kana step, the expression a lesson
 * teaches ("か" in "Perguntar com か"). A mark of a title (゛) is not one: it says nothing by itself.
 */
export function stepGlyph(step: PathOutlineStep): string {
  if (step.kanaIds?.length) return characterOf.get(step.kanaIds[0]) ?? '';
  return GLYPHS[step.id] ?? step.title['pt-BR'].match(/[\u3041-\u3096\u30a1-\u30fc\u4e00-\u9fff]+/)?.[0] ?? '';
}

/** The same, as the lines it is written in. */
export function stepGlyphLines(step: PathOutlineStep): string[] {
  const glyph = stepGlyph(step);
  return IN_TWO_LINES.get(glyph) ?? [glyph];
}
