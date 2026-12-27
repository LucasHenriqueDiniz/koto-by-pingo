import type { Spoken } from '../services/voice/voiceFile';
import type { JlptKanji } from '../types/jlpt';

/**
 * What is said of a kanji: the word it writes by itself (食 is くう, written 食う), or its on reading when it writes none.
 * KANJIDIC2 marks where the kun reading ends with brackets, and gives 粉 the reading デシメートル before こな.
 */
export function kanjiSpoken({ character, kunyomi, onyomi }: JlptKanji): Spoken {
  const reading = kunyomi.find(kun => /^-?[ぁ-ゖ]/.test(kun))?.replace(/-/g, '');
  if (!reading) return { say: onyomi[0] ?? character };
  const [stem, ending = ''] = reading.replace(/[)）]/g, '').split(/[（(.]/);
  return { say: stem + ending, written: character + ending };
}
