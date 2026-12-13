import type { jlpt as source } from '../pt-BR/jlpt';

export const jlpt: typeof source = {
  list: {
    seoTitle: (level: string) => `JLPT ${level} vocabulary and kanji list`,
    seoDescription: (level: string, words: number, kanji: number) =>
      `The ${words} words and ${kanji} kanji on the JLPT ${level} list, with readings, romaji and meanings.`,
    title: (level: string) => `JLPT ${level} list`,
    description: (words: number, kanji: number) => `${words} words and ${kanji} kanji`,
    notFoundTitle: 'List not found',
    notFoundBody: 'There is no list for that level yet. For now there are lists for N5 and N4.',
    intro:
      "The JLPT has published no official vocabulary list since 2010. The most used one is Jonathan Waller's, the same list jisho.org shows: a well-accepted estimate of what each level covers, not an official list. The Portuguese meanings were written for Koto.",
    howToUse:
      'Use the list to check what you are missing, not to memorise top to bottom: words are much easier once you meet them in sentences.',
    creditsLink: 'Sources and licences',
    dataCredit:
      'Dictionary data: JMdict and KANJIDIC2, from the Electronic Dictionary Research and Development Group (EDRDG), under the CC BY-SA 4.0 licence.',
    dataCreditLink: 'Credits and licences',
    loading: 'Loading the list…',
    loadError: 'Could not load the list. Check your connection and try again.',
    retry: 'Try again',
    tabs: {
      words: (count: number) => `Words (${count})`,
      kanji: (count: number) => `Kanji (${count})`,
    },
    searchPlaceholder: 'Search in Japanese, romaji or English',
    clearSearch: 'Clear search',
    resultCount: (shown: number, total: number) => (shown === total ? `${total} items` : `${shown} of ${total}`),
    empty: 'Nothing matches that search.',
    listen: (word: string) => `Listen to ${word}`,
    onyomi: 'On',
    kunyomi: 'Kun',
    strokes: (count: number) => (count === 1 ? '1 stroke' : `${count} strokes`),
    wordsWithKanji: 'Words with this kanji',
    otherLevels: 'Other levels',
    levelLink: (level: string, words: number, kanji: number) => `JLPT ${level}: ${words} words, ${kanji} kanji`,
    practiceVocabulary: 'Practise vocabulary',
    practiceKanji: 'Practise kanji',
  },
  library: {
    title: 'Full JLPT lists',
    body: 'Every word and kanji of each level, with readings and meanings.',
  },
  credits: {
    seoTitle: 'Credits and licences',
    seoDescription: 'The open dictionaries and lists Koto uses, with their authors and licences.',
    title: 'Credits and licences',
    intro:
      'Part of what Koto teaches comes from open dictionaries and lists, made by people who chose to share their work. This page says what came from where, and under which licence.',
    sourcesTitle: 'Open data Koto uses',
    usedFor: 'Used for',
    licence: 'Licence',
    sources: {
      waller: 'Which words and kanji belong to each JLPT level.',
      yomitan: 'Linking each word on the list to JMdict and picking the spelling in use today.',
      jmdict: "Each word's dictionary entry number and its possible spellings.",
      kanjidic: 'On and kun readings, stroke counts and English meanings of each kanji.',
      bluskyo: 'The JLPT kanji lists as spreadsheets.',
      kanjivg: 'The stroke order shown in the kana and kanji exercises.',
    },
    edrdg: {
      before: 'This site uses the ',
      between: ' and ',
      afterFiles: ' dictionary files. These files are the property of the ',
      afterGroup: ', and are used in conformance with the ',
      licence: 'Group’s licence',
      end: '.',
    },
    oursTitle: 'What Koto wrote',
    oursBody:
      'The Portuguese meanings on the JLPT lists were written for Koto and, like the data they sit with, are under the CC BY-SA 4.0 licence: anyone may copy and adapt them, as long as they give credit and share under the same licence. Koto’s lessons, mnemonics, exercises and guides are Koto’s own.',
    listsLink: 'See the JLPT lists',
  },
};
