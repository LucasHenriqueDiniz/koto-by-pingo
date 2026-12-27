/**
 * The open data Pingo Japonês uses, for /creditos. Names, authors and licences are proper nouns and stay
 * the same in every language; what each one is used for lives in the jlpt.credits strings.
 * Keep this in step with scripts/sources/README.md, data/open/LICENSE.md and, for the voices, scripts/voices/README.md.
 */
export interface CreditedSource {
  id: 'waller' | 'yomitan' | 'jmdict' | 'kanjidic' | 'bluskyo' | 'kanjivg' | 'kokoro' | 'koniwa' | 'librivox' | 'kanjium';
  name: string;
  author: string;
  url: string;
  licence: string;
  licenceUrl: string;
}

const CC_BY_SA_4 = { licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };

/** The pages the EDRDG's sample acknowledgement links (https://www.edrdg.org/edrdg/sample.html). */
export const EDRDG_LINKS = {
  group: 'https://www.edrdg.org/',
  licence: 'https://www.edrdg.org/edrdg/licence.html',
  jmdict: 'https://www.edrdg.org/wiki/index.php/JMdict-EDICT_Dictionary_Project',
  kanjidic: 'https://www.edrdg.org/wiki/index.php/KANJIDIC_Project',
};

export const CREDITED_SOURCES: CreditedSource[] = [
  // Waller's page states "Creative Commons BY" without a version, so the link is to the page itself.
  {
    id: 'waller',
    name: 'JLPT Resources',
    author: 'Jonathan Waller',
    url: 'https://www.tanos.co.uk/jlpt/',
    licence: 'CC BY',
    licenceUrl: 'https://www.tanos.co.uk/jlpt/',
  },
  {
    id: 'yomitan',
    name: 'yomitan-jlpt-vocab',
    author: 'stephenmk',
    url: 'https://github.com/stephenmk/yomitan-jlpt-vocab',
    ...CC_BY_SA_4,
  },
  {
    id: 'jmdict',
    name: 'JMdict',
    author: 'Electronic Dictionary Research and Development Group',
    url: EDRDG_LINKS.jmdict,
    licence: CC_BY_SA_4.licence,
    licenceUrl: EDRDG_LINKS.licence,
  },
  {
    id: 'kanjidic',
    name: 'KANJIDIC2',
    author: 'Electronic Dictionary Research and Development Group',
    url: EDRDG_LINKS.kanjidic,
    licence: CC_BY_SA_4.licence,
    licenceUrl: EDRDG_LINKS.licence,
  },
  {
    id: 'bluskyo',
    name: 'JLPT_Vocabulary',
    author: 'Bluskyo',
    url: 'https://github.com/Bluskyo/JLPT_Vocabulary',
    licence: 'MIT',
    licenceUrl: 'https://opensource.org/license/mit',
  },
  {
    id: 'kanjivg',
    name: 'KanjiVG',
    author: 'Ulrich Apel',
    url: 'https://kanjivg.tagaini.net/',
    licence: 'CC BY-SA 3.0',
    licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  {
    id: 'kokoro',
    name: 'Kokoro-82M',
    author: 'hexgrad',
    url: 'https://huggingface.co/hexgrad/Kokoro-82M',
    licence: 'Apache 2.0',
    licenceUrl: 'https://www.apache.org/licenses/LICENSE-2.0',
  },
  {
    id: 'koniwa',
    name: 'Koniwa (tnc)',
    author: 'TV Nishinippon (テレビ西日本)',
    url: 'https://github.com/koniwa/koniwa',
    licence: 'CC BY 3.0',
    licenceUrl: 'https://creativecommons.org/licenses/by/3.0/',
  },
  {
    id: 'librivox',
    name: 'Kokoro Speech Dataset',
    author: 'Katsuya Iida, ekzemplaro (LibriVox)',
    url: 'https://github.com/kaiidams/Kokoro-Speech-Dataset',
    licence: 'CC0',
    licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  {
    id: 'kanjium',
    name: 'Kanjium',
    author: 'Uros O.',
    url: 'https://github.com/mifunetoshiro/kanjium',
    ...CC_BY_SA_4,
  },
];

/** The licence of the generated lists in data/open, linked from the credits page. */
export const OPEN_DATA_LICENCE = CC_BY_SA_4;
