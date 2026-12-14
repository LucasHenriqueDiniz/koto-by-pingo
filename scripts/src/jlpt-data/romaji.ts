/**
 * Kana to romaji for the JLPT word lists: Hepburn, with long vowels spelled out
 * (おかあさん okaasan, がっこう gakkou, コーヒー koohii), so the romaji says which kana to type.
 *
 * - っ doubles the next consonant (きって kitte, まっちゃ matcha).
 * - ん is "n", and "n'" before a vowel or y (きんえん kin'en).
 * - は and へ are read as particles only in the few fixed words where they are one
 *   (こんにちは konnichiwa); the word lists hold no sentences, so no other case arises.
 */

const BASE: Record<string, string> = {
  あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o',
  か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko',
  が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go',
  さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so',
  ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo',
  た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to',
  だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
  な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no',
  は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho',
  ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo',
  ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po',
  ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo',
  や: 'ya', ゆ: 'yu', よ: 'yo',
  ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro',
  わ: 'wa', ゐ: 'i', ゑ: 'e', を: 'o', ん: 'n',
  ゔ: 'vu',
  ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o',
};

/** Two-kana sounds: a kana ending in -i followed by a small ゃゅょ, plus the katakana-only ones. */
const PAIRS: Record<string, string> = {
  きゃ: 'kya', きゅ: 'kyu', きょ: 'kyo', ぎゃ: 'gya', ぎゅ: 'gyu', ぎょ: 'gyo',
  しゃ: 'sha', しゅ: 'shu', しょ: 'sho', じゃ: 'ja', じゅ: 'ju', じょ: 'jo',
  ちゃ: 'cha', ちゅ: 'chu', ちょ: 'cho', ぢゃ: 'ja', ぢゅ: 'ju', ぢょ: 'jo',
  にゃ: 'nya', にゅ: 'nyu', にょ: 'nyo', ひゃ: 'hya', ひゅ: 'hyu', ひょ: 'hyo',
  びゃ: 'bya', びゅ: 'byu', びょ: 'byo', ぴゃ: 'pya', ぴゅ: 'pyu', ぴょ: 'pyo',
  みゃ: 'mya', みゅ: 'myu', みょ: 'myo', りゃ: 'rya', りゅ: 'ryu', りょ: 'ryo',
  // Combinations used only for foreign words (written in katakana, converted to hiragana first).
  しぇ: 'she', じぇ: 'je', ちぇ: 'che',
  てぃ: 'ti', でぃ: 'di', とぅ: 'tu', どぅ: 'du', てゅ: 'tyu', でゅ: 'dyu',
  ふぁ: 'fa', ふぃ: 'fi', ふぇ: 'fe', ふぉ: 'fo', ふゅ: 'fyu',
  うぃ: 'wi', うぇ: 'we', うぉ: 'wo',
  ゔぁ: 'va', ゔぃ: 'vi', ゔぇ: 've', ゔぉ: 'vo',
  つぁ: 'tsa', つぃ: 'tsi', つぇ: 'tse', つぉ: 'tso',
};

/** Whole words read with a particle-style は or へ. */
const WHOLE_WORDS: Record<string, string> = {
  こんにちは: 'konnichiwa',
  こんばんは: 'konbanwa',
  では: 'dewa',
  それでは: 'soredewa',
};

const KATAKANA_START = 0x30a1;
const KATAKANA_END = 0x30f6;
const KANA_OFFSET = 0x60;

function toHiragana(text: string): string {
  let out = '';
  for (const char of text) {
    const code = char.codePointAt(0)!;
    out += code >= KATAKANA_START && code <= KATAKANA_END ? String.fromCodePoint(code - KANA_OFFSET) : char;
  }
  return out;
}

const VOWELS = new Set(['a', 'i', 'u', 'e', 'o']);

export function kanaToRomaji(kana: string): string {
  const hira = toHiragana(kana.normalize('NFC'));
  const whole = WHOLE_WORDS[hira];
  if (whole) return whole;

  const chars = [...hira];
  let out = '';
  let doubleNext = false;

  for (let i = 0; i < chars.length; i++) {
    const char = chars[i];
    const pair = chars[i] + (chars[i + 1] ?? '');

    if (char === 'っ') {
      doubleNext = true;
      continue;
    }

    if (char === 'ー') {
      const last = out.at(-1);
      if (!last || !VOWELS.has(last)) throw new Error(`Long-vowel mark without a vowel before it in "${kana}"`);
      out += last;
      continue;
    }

    let syllable: string | undefined;
    if (PAIRS[pair]) {
      syllable = PAIRS[pair];
      i++;
    } else {
      syllable = BASE[char];
    }
    if (!syllable) throw new Error(`No romaji for "${char}" in "${kana}"`);

    if (char === 'ん') {
      const next = chars[i + 1];
      const nextRomaji = next ? (BASE[next] ?? '') : '';
      out += /^[aiueoy]/.test(nextRomaji) ? "n'" : 'n';
      continue;
    }

    if (doubleNext) {
      out += syllable.startsWith('ch') ? 't' : syllable[0];
      doubleNext = false;
    }
    out += syllable;
  }

  // A final っ is a glottal stop, as in the interjection あっ ("ah!"); Hepburn has no letter for it.
  return out;
}
