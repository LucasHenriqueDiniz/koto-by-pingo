/**
 * Text as the search boxes compare it: lower case and without accents, so "agua" finds "água". The marks
 * of kana are put back together at the end, because か and が are different letters.
 */
export function searchKey(text: string): string {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC');
}
