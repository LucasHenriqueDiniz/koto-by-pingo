import type { Strings } from '../strings';

/** The three first words of the landing page: the picture, the kanji, the reading. */
export const LANDING_WORDS: { word: string; kana: string; art: string; romaji: keyof Strings['landing']['vocabPreview'] }[] = [
  { word: '犬', kana: 'いぬ', art: 'word-dog', romaji: 'inu' },
  { word: '猫', kana: 'ねこ', art: 'word-cat', romaji: 'neko' },
  { word: '本', kana: 'ほん', art: 'word-book', romaji: 'hon' },
];
