/** A piece of Japanese to read aloud. */
export interface Spoken {
  /** In kana, or as written when there is nothing else to tell: what the device's voice reads. */
  say: string;
  /** As written, when `say` is only its reading. It tells 雨 from 飴, which are both あめ and do not sound the same. */
  written?: string;
  /** False when no voice of the site has read it yet, so the device's voice does. */
  recorded?: false;
}

/** A kana card sounds the same in both scripts, so ア takes the recording of あ. */
const toHiragana = (text: string) =>
  /^[ァ-ヶ][ァィゥェォャュョヮ]?$/.test(text) ? text.replace(/./g, kana => String.fromCharCode(kana.charCodeAt(0) - 0x60)) : text;

/**
 * The name of a recording, the same in every voice: a hash of the text (cyrb53). scripts/voices/texts.mjs names the files
 * with this very function, so changing it means recording, or renaming, everything again.
 */
export function voiceFile({ say, written = say }: Spoken): string {
  const text = [toHiragana(written), toHiragana(say)].map(part => part.normalize('NFC').replace(/\s+/g, '')).join('|');
  let high = 0xdeadbeef;
  let low = 0x41c6ce57;
  for (const char of text) {
    const code = char.codePointAt(0)!;
    high = Math.imul(high ^ code, 2654435761);
    low = Math.imul(low ^ code, 1597334677);
  }
  high = Math.imul(high ^ (high >>> 16), 2246822507) ^ Math.imul(low ^ (low >>> 13), 3266489909);
  low = Math.imul(low ^ (low >>> 16), 2246822507) ^ Math.imul(high ^ (high >>> 13), 3266489909);
  return (4294967296 * (2097151 & low) + (high >>> 0)).toString(36);
}
