export interface KanaWord {
  id: string;
  word: string;
  romaji: string;
  meaningPt: string;
  meaningEn: string;
  /** KanaItem (hiragana) ids that spell the word, in order. */
  kanaIds: string[];
}

export const kanaWords: KanaWord[] = [
  { id: 'w-neko', word: 'ねこ', romaji: 'neko', meaningPt: 'gato', meaningEn: 'cat', kanaIds: ['h-ne', 'h-ko'] },
  { id: 'w-inu', word: 'いぬ', romaji: 'inu', meaningPt: 'cachorro', meaningEn: 'dog', kanaIds: ['h-i', 'h-nu'] },
  { id: 'w-sushi', word: 'すし', romaji: 'sushi', meaningPt: 'sushi', meaningEn: 'sushi', kanaIds: ['h-su', 'h-shi'] },
  { id: 'w-yama', word: 'やま', romaji: 'yama', meaningPt: 'montanha', meaningEn: 'mountain', kanaIds: ['h-ya', 'h-ma'] },
  { id: 'w-umi', word: 'うみ', romaji: 'umi', meaningPt: 'mar', meaningEn: 'sea', kanaIds: ['h-u', 'h-mi'] },
  { id: 'w-hon', word: 'ほん', romaji: 'hon', meaningPt: 'livro', meaningEn: 'book', kanaIds: ['h-ho', 'h-n'] },
  { id: 'w-mizu', word: 'みず', romaji: 'mizu', meaningPt: 'água', meaningEn: 'water', kanaIds: ['h-mi', 'h-zu'] },
  { id: 'w-sakana', word: 'さかな', romaji: 'sakana', meaningPt: 'peixe', meaningEn: 'fish', kanaIds: ['h-sa', 'h-ka', 'h-na'] },
  { id: 'w-sakura', word: 'さくら', romaji: 'sakura', meaningPt: 'cerejeira', meaningEn: 'cherry blossom', kanaIds: ['h-sa', 'h-ku', 'h-ra'] },
  { id: 'w-kuruma', word: 'くるま', romaji: 'kuruma', meaningPt: 'carro', meaningEn: 'car', kanaIds: ['h-ku', 'h-ru', 'h-ma'] },
  { id: 'w-tamago', word: 'たまご', romaji: 'tamago', meaningPt: 'ovo', meaningEn: 'egg', kanaIds: ['h-ta', 'h-ma', 'h-go'] },
  { id: 'w-tokei', word: 'とけい', romaji: 'tokei', meaningPt: 'relógio', meaningEn: 'clock', kanaIds: ['h-to', 'h-ke', 'h-i'] },
  { id: 'w-denwa', word: 'でんわ', romaji: 'denwa', meaningPt: 'telefone', meaningEn: 'telephone', kanaIds: ['h-de', 'h-n', 'h-wa'] },
  { id: 'w-tomodachi', word: 'ともだち', romaji: 'tomodachi', meaningPt: 'amigo(a)', meaningEn: 'friend', kanaIds: ['h-to', 'h-mo', 'h-da', 'h-chi'] },
];
