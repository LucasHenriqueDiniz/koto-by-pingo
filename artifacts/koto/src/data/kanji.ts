import type { KanjiItem } from '../types/kanji';

/**
 * N5 seed (~100 kanji). `exampleWordIds` points at data/vocabulary.ts when the word
 * already exists there (kanji ↔ vocabulary cross-link); otherwise `examples` is used inline.
 */
export const kanji: KanjiItem[] = [
  // ---------- Numbers ----------
  { id: 'kj-001', character: '一', onyomi: ['イチ'], kunyomi: ['ひと'], meaningPt: 'um', meaningEn: 'one', jlptLevel: 'N5', strokeCount: 1, exampleWordIds: ['v-006'] },
  { id: 'kj-002', character: '二', onyomi: ['ニ'], kunyomi: ['ふた'], meaningPt: 'dois', meaningEn: 'two', jlptLevel: 'N5', strokeCount: 2, exampleWordIds: ['v-007'] },
  { id: 'kj-003', character: '三', onyomi: ['サン'], kunyomi: ['みっ'], meaningPt: 'três', meaningEn: 'three', jlptLevel: 'N5', strokeCount: 3, exampleWordIds: ['v-008'] },
  { id: 'kj-004', character: '四', onyomi: ['シ'], kunyomi: ['よん', 'よっ'], meaningPt: 'quatro', meaningEn: 'four', jlptLevel: 'N5', strokeCount: 5, exampleWordIds: ['v-009'] },
  { id: 'kj-005', character: '五', onyomi: ['ゴ'], kunyomi: ['いつ'], meaningPt: 'cinco', meaningEn: 'five', jlptLevel: 'N5', strokeCount: 4, exampleWordIds: ['v-010'] },
  { id: 'kj-006', character: '六', onyomi: ['ロク'], kunyomi: ['むっ'], meaningPt: 'seis', meaningEn: 'six', jlptLevel: 'N5', strokeCount: 4, examples: [{ japanese: '六つ', reading: 'むっつ', meaningPt: 'seis (coisas)', meaningEn: 'six (things)' }] },
  { id: 'kj-007', character: '七', onyomi: ['シチ'], kunyomi: ['なな'], meaningPt: 'sete', meaningEn: 'seven', jlptLevel: 'N5', strokeCount: 2, examples: [{ japanese: '七つ', reading: 'ななつ', meaningPt: 'sete (coisas)', meaningEn: 'seven (things)' }] },
  { id: 'kj-008', character: '八', onyomi: ['ハチ'], kunyomi: ['やっ'], meaningPt: 'oito', meaningEn: 'eight', jlptLevel: 'N5', strokeCount: 2, examples: [{ japanese: '八つ', reading: 'やっつ', meaningPt: 'oito (coisas)', meaningEn: 'eight (things)' }] },
  { id: 'kj-009', character: '九', onyomi: ['キュウ'], kunyomi: ['ここの'], meaningPt: 'nove', meaningEn: 'nine', jlptLevel: 'N5', strokeCount: 2, examples: [{ japanese: '九つ', reading: 'ここのつ', meaningPt: 'nove (coisas)', meaningEn: 'nine (things)' }] },
  { id: 'kj-010', character: '十', onyomi: ['ジュウ'], kunyomi: ['とお'], meaningPt: 'dez', meaningEn: 'ten', jlptLevel: 'N5', strokeCount: 2, examples: [{ japanese: '十', reading: 'じゅう', meaningPt: 'dez', meaningEn: 'ten' }] },
  { id: 'kj-011', character: '百', onyomi: ['ヒャク'], kunyomi: [], meaningPt: 'cem', meaningEn: 'hundred', jlptLevel: 'N5', strokeCount: 6, examples: [{ japanese: '百', reading: 'ひゃく', meaningPt: 'cem', meaningEn: 'one hundred' }] },
  { id: 'kj-012', character: '千', onyomi: ['セン'], kunyomi: [], meaningPt: 'mil', meaningEn: 'thousand', jlptLevel: 'N5', strokeCount: 3, examples: [{ japanese: '千', reading: 'せん', meaningPt: 'mil', meaningEn: 'one thousand' }] },
  { id: 'kj-013', character: '万', onyomi: ['マン'], kunyomi: [], meaningPt: 'dez mil', meaningEn: 'ten thousand', jlptLevel: 'N5', strokeCount: 3, examples: [{ japanese: '一万', reading: 'いちまん', meaningPt: 'dez mil', meaningEn: 'ten thousand' }] },
  { id: 'kj-014', character: '円', onyomi: ['エン'], kunyomi: [], meaningPt: 'iene / círculo', meaningEn: 'yen / circle', jlptLevel: 'N5', strokeCount: 4, examples: [{ japanese: '百円', reading: 'ひゃくえん', meaningPt: 'cem ienes', meaningEn: 'one hundred yen' }] },

  // ---------- Family and people ----------
  { id: 'kj-015', character: '人', onyomi: ['ジン', 'ニン'], kunyomi: ['ひと'], meaningPt: 'pessoa', meaningEn: 'person', jlptLevel: 'N5', strokeCount: 2, examples: [{ japanese: '日本人', reading: 'にほんじん', meaningPt: 'japonês (pessoa)', meaningEn: 'Japanese (person)' }] },
  { id: 'kj-016', character: '母', onyomi: ['ボ'], kunyomi: ['はは'], meaningPt: 'mãe', meaningEn: 'mother', jlptLevel: 'N5', strokeCount: 5, exampleWordIds: ['v-011'] },
  { id: 'kj-017', character: '父', onyomi: ['フ'], kunyomi: ['ちち'], meaningPt: 'pai', meaningEn: 'father', jlptLevel: 'N5', strokeCount: 4, exampleWordIds: ['v-012'] },
  { id: 'kj-018', character: '兄', onyomi: ['ケイ'], kunyomi: ['あに'], meaningPt: 'irmão mais velho', meaningEn: 'older brother', jlptLevel: 'N5', strokeCount: 5, exampleWordIds: ['v-013'] },
  { id: 'kj-019', character: '妹', onyomi: ['マイ'], kunyomi: ['いもうと'], meaningPt: 'irmã mais nova', meaningEn: 'younger sister', jlptLevel: 'N5', strokeCount: 8, exampleWordIds: ['v-014'] },
  { id: 'kj-020', character: '女', onyomi: ['ジョ'], kunyomi: ['おんな'], meaningPt: 'mulher', meaningEn: 'woman', jlptLevel: 'N5', strokeCount: 3, examples: [{ japanese: '女の子', reading: 'おんなのこ', meaningPt: 'menina', meaningEn: 'girl' }] },
  { id: 'kj-021', character: '男', onyomi: ['ダン'], kunyomi: ['おとこ'], meaningPt: 'homem', meaningEn: 'man', jlptLevel: 'N5', strokeCount: 7, examples: [{ japanese: '男の子', reading: 'おとこのこ', meaningPt: 'menino', meaningEn: 'boy' }] },
  { id: 'kj-022', character: '子', onyomi: ['シ'], kunyomi: ['こ'], meaningPt: 'criança', meaningEn: 'child', jlptLevel: 'N5', strokeCount: 3, examples: [{ japanese: '子供', reading: 'こども', meaningPt: 'criança', meaningEn: 'child' }] },
  { id: 'kj-023', character: '友', onyomi: ['ユウ'], kunyomi: ['とも'], meaningPt: 'amigo', meaningEn: 'friend', jlptLevel: 'N5', strokeCount: 4, examples: [{ japanese: '友達', reading: 'ともだち', meaningPt: 'amigo(a)', meaningEn: 'friend' }] },
  { id: 'kj-024', character: '先', onyomi: ['セン'], kunyomi: [], meaningPt: 'antes / à frente', meaningEn: 'before / ahead', jlptLevel: 'N5', strokeCount: 6, examples: [{ japanese: '先生', reading: 'せんせい', meaningPt: 'professor(a)', meaningEn: 'teacher' }] },
  { id: 'kj-025', character: '生', onyomi: ['セイ'], kunyomi: ['い'], meaningPt: 'nascer / vida', meaningEn: 'birth / life', jlptLevel: 'N5', strokeCount: 5, examples: [{ japanese: '学生', reading: 'がくせい', meaningPt: 'estudante', meaningEn: 'student' }] },

  // ---------- Time ----------
  { id: 'kj-026', character: '今', onyomi: ['コン'], kunyomi: ['いま'], meaningPt: 'agora', meaningEn: 'now', jlptLevel: 'N5', strokeCount: 4, exampleWordIds: ['v-025'] },
  { id: 'kj-027', character: '日', onyomi: ['ニチ'], kunyomi: ['ひ', 'か'], meaningPt: 'dia / sol', meaningEn: 'day / sun', jlptLevel: 'N5', strokeCount: 4, exampleWordIds: ['v-025'] },
  { id: 'kj-028', character: '明', onyomi: ['メイ'], kunyomi: ['あ'], meaningPt: 'claro / amanhã', meaningEn: 'bright / tomorrow', jlptLevel: 'N5', strokeCount: 8, exampleWordIds: ['v-026'] },
  { id: 'kj-029', character: '昨', onyomi: ['サク'], kunyomi: [], meaningPt: 'ontem / passado', meaningEn: 'yesterday / previous', jlptLevel: 'N5', strokeCount: 9, exampleWordIds: ['v-027'] },
  { id: 'kj-030', character: '時', onyomi: ['ジ'], kunyomi: ['とき'], meaningPt: 'hora / tempo', meaningEn: 'hour / time', jlptLevel: 'N5', strokeCount: 10, exampleWordIds: ['v-028'] },
  { id: 'kj-031', character: '間', onyomi: ['カン'], kunyomi: ['あいだ'], meaningPt: 'intervalo / entre', meaningEn: 'interval / between', jlptLevel: 'N5', strokeCount: 12, exampleWordIds: ['v-028'] },
  { id: 'kj-032', character: '年', onyomi: ['ネン'], kunyomi: ['とし'], meaningPt: 'ano', meaningEn: 'year', jlptLevel: 'N5', strokeCount: 6, examples: [{ japanese: '今年', reading: 'ことし', meaningPt: 'este ano', meaningEn: 'this year' }] },
  { id: 'kj-033', character: '月', onyomi: ['ゲツ'], kunyomi: ['つき'], meaningPt: 'mês / lua', meaningEn: 'month / moon', jlptLevel: 'N5', strokeCount: 4, examples: [{ japanese: '一月', reading: 'いちがつ', meaningPt: 'janeiro', meaningEn: 'January' }] },
  { id: 'kj-034', character: '午', onyomi: ['ゴ'], kunyomi: [], meaningPt: 'meio-dia', meaningEn: 'noon', jlptLevel: 'N5', strokeCount: 4, examples: [{ japanese: '午前', reading: 'ごぜん', meaningPt: 'manhã (antes do meio-dia)', meaningEn: 'morning (before noon)' }] },
  { id: 'kj-035', character: '前', onyomi: ['ゼン'], kunyomi: ['まえ'], meaningPt: 'antes / frente', meaningEn: 'before / front', jlptLevel: 'N5', strokeCount: 9, examples: [{ japanese: '午前', reading: 'ごぜん', meaningPt: 'manhã', meaningEn: 'morning' }] },
  { id: 'kj-036', character: '後', onyomi: ['ゴ'], kunyomi: ['あと'], meaningPt: 'depois / atrás', meaningEn: 'after / behind', jlptLevel: 'N5', strokeCount: 9, examples: [{ japanese: '午後', reading: 'ごご', meaningPt: 'tarde (depois do meio-dia)', meaningEn: 'afternoon (after noon)' }] },
  { id: 'kj-037', character: '週', onyomi: ['シュウ'], kunyomi: [], meaningPt: 'semana', meaningEn: 'week', jlptLevel: 'N5', strokeCount: 11, examples: [{ japanese: '毎週', reading: 'まいしゅう', meaningPt: 'toda semana', meaningEn: 'every week' }] },
  { id: 'kj-038', character: '毎', onyomi: ['マイ'], kunyomi: [], meaningPt: 'cada / todo', meaningEn: 'every / each', jlptLevel: 'N5', strokeCount: 6, examples: [{ japanese: '毎日', reading: 'まいにち', meaningPt: 'todos os dias', meaningEn: 'every day' }] },

  // ---------- Nature and weekdays ----------
  { id: 'kj-039', character: '水', onyomi: ['スイ'], kunyomi: ['みず'], meaningPt: 'água', meaningEn: 'water', jlptLevel: 'N5', strokeCount: 4, exampleWordIds: ['v-015'] },
  { id: 'kj-040', character: '火', onyomi: ['カ'], kunyomi: ['ひ'], meaningPt: 'fogo', meaningEn: 'fire', jlptLevel: 'N5', strokeCount: 4, examples: [{ japanese: '火曜日', reading: 'かようび', meaningPt: 'terça-feira', meaningEn: 'Tuesday' }] },
  { id: 'kj-041', character: '木', onyomi: ['モク'], kunyomi: ['き'], meaningPt: 'árvore / madeira', meaningEn: 'tree / wood', jlptLevel: 'N5', strokeCount: 4, examples: [{ japanese: '木曜日', reading: 'もくようび', meaningPt: 'quinta-feira', meaningEn: 'Thursday' }] },
  { id: 'kj-042', character: '金', onyomi: ['キン'], kunyomi: ['かね'], meaningPt: 'dinheiro / ouro', meaningEn: 'money / gold', jlptLevel: 'N5', strokeCount: 8, examples: [{ japanese: '金曜日', reading: 'きんようび', meaningPt: 'sexta-feira', meaningEn: 'Friday' }] },
  { id: 'kj-043', character: '土', onyomi: ['ド'], kunyomi: ['つち'], meaningPt: 'terra / solo', meaningEn: 'earth / soil', jlptLevel: 'N5', strokeCount: 3, examples: [{ japanese: '土曜日', reading: 'どようび', meaningPt: 'sábado', meaningEn: 'Saturday' }] },
  { id: 'kj-044', character: '曜', onyomi: ['ヨウ'], kunyomi: [], meaningPt: 'dia da semana', meaningEn: 'day of the week', jlptLevel: 'N5', strokeCount: 18, examples: [{ japanese: '何曜日', reading: 'なんようび', meaningPt: 'que dia da semana', meaningEn: 'what day of the week' }] },
  { id: 'kj-045', character: '山', onyomi: ['サン'], kunyomi: ['やま'], meaningPt: 'montanha', meaningEn: 'mountain', jlptLevel: 'N5', strokeCount: 3, examples: [{ japanese: '富士山', reading: 'ふじさん', meaningPt: 'monte Fuji', meaningEn: 'Mount Fuji' }] },
  { id: 'kj-046', character: '川', onyomi: ['セン'], kunyomi: ['かわ'], meaningPt: 'rio', meaningEn: 'river', jlptLevel: 'N5', strokeCount: 3, examples: [{ japanese: '川', reading: 'かわ', meaningPt: 'rio', meaningEn: 'river' }] },
  { id: 'kj-047', character: '天', onyomi: ['テン'], kunyomi: [], meaningPt: 'céu', meaningEn: 'sky / heaven', jlptLevel: 'N5', strokeCount: 4, examples: [{ japanese: '天気', reading: 'てんき', meaningPt: 'tempo (clima)', meaningEn: 'weather' }] },
  { id: 'kj-048', character: '気', onyomi: ['キ'], kunyomi: [], meaningPt: 'ar / espírito', meaningEn: 'air / spirit', jlptLevel: 'N5', strokeCount: 6, examples: [{ japanese: '天気', reading: 'てんき', meaningPt: 'tempo (clima)', meaningEn: 'weather' }] },
  { id: 'kj-049', character: '雨', onyomi: ['ウ'], kunyomi: ['あめ'], meaningPt: 'chuva', meaningEn: 'rain', jlptLevel: 'N5', strokeCount: 8, examples: [{ japanese: '雨', reading: 'あめ', meaningPt: 'chuva', meaningEn: 'rain' }] },
  { id: 'kj-050', character: '花', onyomi: ['カ'], kunyomi: ['はな'], meaningPt: 'flor', meaningEn: 'flower', jlptLevel: 'N5', strokeCount: 7, examples: [{ japanese: '花', reading: 'はな', meaningPt: 'flor', meaningEn: 'flower' }] },

  // ---------- Food ----------
  { id: 'kj-051', character: '食', onyomi: ['ショク'], kunyomi: ['た'], meaningPt: 'comer / comida', meaningEn: 'eat / food', jlptLevel: 'N5', strokeCount: 9, exampleWordIds: ['v-016'] },
  { id: 'kj-052', character: '飲', onyomi: ['イン'], kunyomi: ['の'], meaningPt: 'beber', meaningEn: 'drink', jlptLevel: 'N5', strokeCount: 12, exampleWordIds: ['v-017'] },
  { id: 'kj-053', character: '飯', onyomi: ['ハン'], kunyomi: [], meaningPt: 'arroz cozido / refeição', meaningEn: 'cooked rice / meal', jlptLevel: 'N5', strokeCount: 12, exampleWordIds: ['v-018'] },
  { id: 'kj-054', character: '魚', onyomi: ['ギョ'], kunyomi: ['さかな'], meaningPt: 'peixe', meaningEn: 'fish', jlptLevel: 'N5', strokeCount: 11, exampleWordIds: ['v-020'] },
  { id: 'kj-055', character: '肉', onyomi: ['ニク'], kunyomi: [], meaningPt: 'carne', meaningEn: 'meat', jlptLevel: 'N5', strokeCount: 6, examples: [{ japanese: '肉', reading: 'にく', meaningPt: 'carne', meaningEn: 'meat' }] },
  { id: 'kj-056', character: '茶', onyomi: ['チャ'], kunyomi: [], meaningPt: 'chá', meaningEn: 'tea', jlptLevel: 'N5', strokeCount: 9, examples: [{ japanese: 'お茶', reading: 'おちゃ', meaningPt: 'chá', meaningEn: 'tea' }] },

  // ---------- Colors ----------
  { id: 'kj-057', character: '赤', onyomi: ['セキ'], kunyomi: ['あか'], meaningPt: 'vermelho', meaningEn: 'red', jlptLevel: 'N5', strokeCount: 7, exampleWordIds: ['v-021'] },
  { id: 'kj-058', character: '青', onyomi: ['セイ'], kunyomi: ['あお'], meaningPt: 'azul', meaningEn: 'blue', jlptLevel: 'N5', strokeCount: 8, exampleWordIds: ['v-022'] },
  { id: 'kj-059', character: '白', onyomi: ['ハク'], kunyomi: ['しろ'], meaningPt: 'branco', meaningEn: 'white', jlptLevel: 'N5', strokeCount: 5, exampleWordIds: ['v-023'] },
  { id: 'kj-060', character: '黒', onyomi: ['コク'], kunyomi: ['くろ'], meaningPt: 'preto', meaningEn: 'black', jlptLevel: 'N5', strokeCount: 11, exampleWordIds: ['v-024'] },

  // ---------- Places ----------
  { id: 'kj-061', character: '学', onyomi: ['ガク'], kunyomi: [], meaningPt: 'estudo / aprendizado', meaningEn: 'study / learning', jlptLevel: 'N5', strokeCount: 8, exampleWordIds: ['v-029'] },
  { id: 'kj-062', character: '校', onyomi: ['コウ'], kunyomi: [], meaningPt: 'escola', meaningEn: 'school', jlptLevel: 'N5', strokeCount: 10, exampleWordIds: ['v-029'] },
  { id: 'kj-063', character: '家', onyomi: ['カ'], kunyomi: ['いえ'], meaningPt: 'casa', meaningEn: 'house / home', jlptLevel: 'N5', strokeCount: 10, exampleWordIds: ['v-030'] },
  { id: 'kj-064', character: '駅', onyomi: ['エキ'], kunyomi: [], meaningPt: 'estação (trem)', meaningEn: 'station (train)', jlptLevel: 'N5', strokeCount: 14, exampleWordIds: ['v-031'] },
  { id: 'kj-065', character: '本', onyomi: ['ホン'], kunyomi: [], meaningPt: 'livro / origem', meaningEn: 'book / origin', jlptLevel: 'N5', strokeCount: 5, exampleWordIds: ['v-032'] },
  { id: 'kj-066', character: '屋', onyomi: ['オク'], kunyomi: ['や'], meaningPt: 'loja / casa', meaningEn: 'shop / house', jlptLevel: 'N5', strokeCount: 9, exampleWordIds: ['v-032'] },
  { id: 'kj-067', character: '国', onyomi: ['コク'], kunyomi: ['くに'], meaningPt: 'país', meaningEn: 'country', jlptLevel: 'N5', strokeCount: 8, examples: [{ japanese: '外国', reading: 'がいこく', meaningPt: 'país estrangeiro', meaningEn: 'foreign country' }] },
  { id: 'kj-068', character: '外', onyomi: ['ガイ'], kunyomi: ['そと'], meaningPt: 'fora / exterior', meaningEn: 'outside / exterior', jlptLevel: 'N5', strokeCount: 5, examples: [{ japanese: '外国', reading: 'がいこく', meaningPt: 'país estrangeiro', meaningEn: 'foreign country' }] },
  { id: 'kj-069', character: '店', onyomi: ['テン'], kunyomi: ['みせ'], meaningPt: 'loja', meaningEn: 'store', jlptLevel: 'N5', strokeCount: 8, examples: [{ japanese: 'お店', reading: 'おみせ', meaningPt: 'loja', meaningEn: 'store' }] },
  { id: 'kj-070', character: '社', onyomi: ['シャ'], kunyomi: [], meaningPt: 'empresa / santuário', meaningEn: 'company / shrine', jlptLevel: 'N5', strokeCount: 7, examples: [{ japanese: '会社', reading: 'かいしゃ', meaningPt: 'empresa', meaningEn: 'company' }] },
  { id: 'kj-071', character: '会', onyomi: ['カイ'], kunyomi: ['あ'], meaningPt: 'encontrar / reunião', meaningEn: 'meet / meeting', jlptLevel: 'N5', strokeCount: 6, examples: [{ japanese: '会社', reading: 'かいしゃ', meaningPt: 'empresa', meaningEn: 'company' }] },
  { id: 'kj-072', character: '室', onyomi: ['シツ'], kunyomi: [], meaningPt: 'sala', meaningEn: 'room', jlptLevel: 'N5', strokeCount: 9, examples: [{ japanese: '教室', reading: 'きょうしつ', meaningPt: 'sala de aula', meaningEn: 'classroom' }] },
  { id: 'kj-073', character: '教', onyomi: ['キョウ'], kunyomi: ['おし'], meaningPt: 'ensinar', meaningEn: 'teach', jlptLevel: 'N5', strokeCount: 11, examples: [{ japanese: '教室', reading: 'きょうしつ', meaningPt: 'sala de aula', meaningEn: 'classroom' }] },

  // ---------- Verbs ----------
  { id: 'kj-074', character: '行', onyomi: ['コウ'], kunyomi: ['い'], meaningPt: 'ir', meaningEn: 'go', jlptLevel: 'N5', strokeCount: 6, exampleWordIds: ['v-033'] },
  { id: 'kj-075', character: '来', onyomi: ['ライ'], kunyomi: ['く'], meaningPt: 'vir', meaningEn: 'come', jlptLevel: 'N5', strokeCount: 7, exampleWordIds: ['v-034'] },
  { id: 'kj-076', character: '見', onyomi: ['ケン'], kunyomi: ['み'], meaningPt: 'ver', meaningEn: 'see', jlptLevel: 'N5', strokeCount: 7, exampleWordIds: ['v-035'] },
  { id: 'kj-077', character: '聞', onyomi: ['ブン'], kunyomi: ['き'], meaningPt: 'ouvir / perguntar', meaningEn: 'hear / ask', jlptLevel: 'N5', strokeCount: 14, exampleWordIds: ['v-036'] },
  { id: 'kj-078', character: '話', onyomi: ['ワ'], kunyomi: ['はな'], meaningPt: 'falar', meaningEn: 'speak', jlptLevel: 'N5', strokeCount: 13, exampleWordIds: ['v-037'] },
  { id: 'kj-079', character: '読', onyomi: ['ドク'], kunyomi: ['よ'], meaningPt: 'ler', meaningEn: 'read', jlptLevel: 'N5', strokeCount: 14, exampleWordIds: ['v-038'] },
  { id: 'kj-080', character: '書', onyomi: ['ショ'], kunyomi: ['か'], meaningPt: 'escrever', meaningEn: 'write', jlptLevel: 'N5', strokeCount: 10, exampleWordIds: ['v-039'] },
  { id: 'kj-081', character: '分', onyomi: ['ブン'], kunyomi: ['わ'], meaningPt: 'dividir / entender', meaningEn: 'divide / understand', jlptLevel: 'N5', strokeCount: 4, exampleWordIds: ['v-040'] },
  { id: 'kj-082', character: '出', onyomi: ['シュツ'], kunyomi: ['で'], meaningPt: 'sair', meaningEn: 'go out / exit', jlptLevel: 'N5', strokeCount: 5, examples: [{ japanese: '出る', reading: 'でる', meaningPt: 'sair', meaningEn: 'to go out' }] },
  { id: 'kj-083', character: '入', onyomi: ['ニュウ'], kunyomi: ['はい'], meaningPt: 'entrar', meaningEn: 'enter', jlptLevel: 'N5', strokeCount: 2, examples: [{ japanese: '入る', reading: 'はいる', meaningPt: 'entrar', meaningEn: 'to enter' }] },
  { id: 'kj-084', character: '立', onyomi: ['リツ'], kunyomi: ['た'], meaningPt: 'ficar de pé', meaningEn: 'stand', jlptLevel: 'N5', strokeCount: 5, examples: [{ japanese: '立つ', reading: 'たつ', meaningPt: 'levantar / ficar de pé', meaningEn: 'to stand up' }] },
  { id: 'kj-085', character: '休', onyomi: ['キュウ'], kunyomi: ['やす'], meaningPt: 'descansar', meaningEn: 'rest', jlptLevel: 'N5', strokeCount: 6, examples: [{ japanese: '休む', reading: 'やすむ', meaningPt: 'descansar', meaningEn: 'to rest' }] },
  { id: 'kj-086', character: '買', onyomi: ['バイ'], kunyomi: ['か'], meaningPt: 'comprar', meaningEn: 'buy', jlptLevel: 'N5', strokeCount: 12, examples: [{ japanese: '買う', reading: 'かう', meaningPt: 'comprar', meaningEn: 'to buy' }] },
  { id: 'kj-087', character: '言', onyomi: ['ゲン'], kunyomi: ['い'], meaningPt: 'dizer', meaningEn: 'say', jlptLevel: 'N5', strokeCount: 7, examples: [{ japanese: '言う', reading: 'いう', meaningPt: 'dizer', meaningEn: 'to say' }] },

  // ---------- Adjectives and qualities ----------
  { id: 'kj-088', character: '大', onyomi: ['ダイ'], kunyomi: ['おお'], meaningPt: 'grande', meaningEn: 'big', jlptLevel: 'N5', strokeCount: 3, exampleWordIds: ['v-041'] },
  { id: 'kj-089', character: '小', onyomi: ['ショウ'], kunyomi: ['こ'], meaningPt: 'pequeno', meaningEn: 'small', jlptLevel: 'N5', strokeCount: 3, exampleWordIds: ['v-042'] },
  { id: 'kj-090', character: '新', onyomi: ['シン'], kunyomi: ['あたら'], meaningPt: 'novo', meaningEn: 'new', jlptLevel: 'N5', strokeCount: 13, exampleWordIds: ['v-043'] },
  { id: 'kj-091', character: '古', onyomi: ['コ'], kunyomi: ['ふる'], meaningPt: 'velho / antigo', meaningEn: 'old', jlptLevel: 'N5', strokeCount: 5, exampleWordIds: ['v-044'] },
  { id: 'kj-092', character: '良', onyomi: ['リョウ'], kunyomi: ['よ'], meaningPt: 'bom', meaningEn: 'good', jlptLevel: 'N5', strokeCount: 7, exampleWordIds: ['v-045'] },
  { id: 'kj-093', character: '高', onyomi: ['コウ'], kunyomi: ['たか'], meaningPt: 'alto / caro', meaningEn: 'tall / expensive', jlptLevel: 'N5', strokeCount: 10, examples: [{ japanese: '高い', reading: 'たかい', meaningPt: 'alto / caro', meaningEn: 'tall / expensive' }] },
  { id: 'kj-094', character: '安', onyomi: ['アン'], kunyomi: ['やす'], meaningPt: 'barato / seguro', meaningEn: 'cheap / safe', jlptLevel: 'N5', strokeCount: 6, examples: [{ japanese: '安い', reading: 'やすい', meaningPt: 'barato', meaningEn: 'cheap' }] },
  { id: 'kj-095', character: '長', onyomi: ['チョウ'], kunyomi: ['なが'], meaningPt: 'longo / chefe', meaningEn: 'long / chief', jlptLevel: 'N5', strokeCount: 8, examples: [{ japanese: '長い', reading: 'ながい', meaningPt: 'longo', meaningEn: 'long' }] },
  { id: 'kj-096', character: '多', onyomi: ['タ'], kunyomi: ['おお'], meaningPt: 'muito', meaningEn: 'many', jlptLevel: 'N5', strokeCount: 6, examples: [{ japanese: '多い', reading: 'おおい', meaningPt: 'muitos', meaningEn: 'many' }] },
  { id: 'kj-097', character: '少', onyomi: ['ショウ'], kunyomi: ['すこ'], meaningPt: 'pouco', meaningEn: 'few', jlptLevel: 'N5', strokeCount: 4, examples: [{ japanese: '少ない', reading: 'すくない', meaningPt: 'pouco', meaningEn: 'few' }] },

  // ---------- Body, language and miscellaneous ----------
  { id: 'kj-098', character: '体', onyomi: ['タイ'], kunyomi: ['からだ'], meaningPt: 'corpo', meaningEn: 'body', jlptLevel: 'N5', strokeCount: 7, examples: [{ japanese: '体', reading: 'からだ', meaningPt: 'corpo', meaningEn: 'body' }] },
  { id: 'kj-099', character: '語', onyomi: ['ゴ'], kunyomi: [], meaningPt: 'língua / palavra', meaningEn: 'language / word', jlptLevel: 'N5', strokeCount: 14, examples: [{ japanese: '日本語', reading: 'にほんご', meaningPt: 'língua japonesa', meaningEn: 'Japanese (language)' }] },
  { id: 'kj-100', character: '名', onyomi: ['メイ'], kunyomi: ['な'], meaningPt: 'nome', meaningEn: 'name', jlptLevel: 'N5', strokeCount: 6, examples: [{ japanese: '名前', reading: 'なまえ', meaningPt: 'nome', meaningEn: 'name' }] },

  // ---------- N4 (first batch, ~45 kanji) ----------
  // Everyday actions
  { id: 'kj-101', character: '有', onyomi: ['ユウ'], kunyomi: ['あ'], meaningPt: 'ter / existir', meaningEn: 'have / exist', jlptLevel: 'N4', strokeCount: 6, examples: [{ japanese: '有名', reading: 'ゆうめい', meaningPt: 'famoso', meaningEn: 'famous' }] },
  { id: 'kj-102', character: '使', onyomi: ['シ'], kunyomi: ['つか'], meaningPt: 'usar', meaningEn: 'use', jlptLevel: 'N4', strokeCount: 8, examples: [{ japanese: '使う', reading: 'つかう', meaningPt: 'usar', meaningEn: 'to use' }] },
  { id: 'kj-103', character: '働', onyomi: ['ドウ'], kunyomi: ['はたら'], meaningPt: 'trabalhar', meaningEn: 'work', jlptLevel: 'N4', strokeCount: 13, examples: [{ japanese: '働く', reading: 'はたらく', meaningPt: 'trabalhar', meaningEn: 'to work' }] },
  { id: 'kj-104', character: '作', onyomi: ['サク', 'サ'], kunyomi: ['つく'], meaningPt: 'fazer / criar', meaningEn: 'make / create', jlptLevel: 'N4', strokeCount: 7, examples: [{ japanese: '作る', reading: 'つくる', meaningPt: 'fazer / criar', meaningEn: 'to make / to create' }] },
  { id: 'kj-105', character: '始', onyomi: ['シ'], kunyomi: ['はじ'], meaningPt: 'começar', meaningEn: 'begin', jlptLevel: 'N4', strokeCount: 8, examples: [{ japanese: '始める', reading: 'はじめる', meaningPt: 'começar', meaningEn: 'to begin' }] },
  { id: 'kj-106', character: '終', onyomi: ['シュウ'], kunyomi: ['お'], meaningPt: 'terminar', meaningEn: 'end', jlptLevel: 'N4', strokeCount: 11, examples: [{ japanese: '終わる', reading: 'おわる', meaningPt: 'terminar', meaningEn: 'to end' }] },
  { id: 'kj-107', character: '開', onyomi: ['カイ'], kunyomi: ['ひら', 'あ'], meaningPt: 'abrir', meaningEn: 'open', jlptLevel: 'N4', strokeCount: 12, examples: [{ japanese: '開く', reading: 'ひらく', meaningPt: 'abrir', meaningEn: 'to open' }] },
  { id: 'kj-108', character: '閉', onyomi: ['ヘイ'], kunyomi: ['し'], meaningPt: 'fechar', meaningEn: 'close', jlptLevel: 'N4', strokeCount: 11, examples: [{ japanese: '閉める', reading: 'しめる', meaningPt: 'fechar', meaningEn: 'to close' }] },
  { id: 'kj-109', character: '着', onyomi: ['チャク'], kunyomi: ['き', 'つ'], meaningPt: 'vestir / chegar', meaningEn: 'wear / arrive', jlptLevel: 'N4', strokeCount: 12, examples: [{ japanese: '着く', reading: 'つく', meaningPt: 'chegar', meaningEn: 'to arrive' }] },
  { id: 'kj-110', character: '急', onyomi: ['キュウ'], kunyomi: ['いそ'], meaningPt: 'urgente / apressar', meaningEn: 'urgent / hurry', jlptLevel: 'N4', strokeCount: 9, examples: [{ japanese: '急ぐ', reading: 'いそぐ', meaningPt: 'apressar-se', meaningEn: 'to hurry' }] },

  // Transport and movement
  { id: 'kj-111', character: '乗', onyomi: ['ジョウ'], kunyomi: ['の'], meaningPt: 'embarcar', meaningEn: 'board / ride', jlptLevel: 'N4', strokeCount: 9, examples: [{ japanese: '乗る', reading: 'のる', meaningPt: 'embarcar', meaningEn: 'to board / to ride' }] },
  { id: 'kj-112', character: '降', onyomi: ['コウ'], kunyomi: ['お'], meaningPt: 'descer', meaningEn: 'get off / descend', jlptLevel: 'N4', strokeCount: 10, examples: [{ japanese: '降りる', reading: 'おりる', meaningPt: 'descer', meaningEn: 'to get off' }] },
  { id: 'kj-113', character: '歩', onyomi: ['ホ'], kunyomi: ['ある'], meaningPt: 'caminhar', meaningEn: 'walk', jlptLevel: 'N4', strokeCount: 8, examples: [{ japanese: '歩く', reading: 'あるく', meaningPt: 'caminhar', meaningEn: 'to walk' }] },
  { id: 'kj-114', character: '走', onyomi: ['ソウ'], kunyomi: ['はし'], meaningPt: 'correr', meaningEn: 'run', jlptLevel: 'N4', strokeCount: 7, examples: [{ japanese: '走る', reading: 'はしる', meaningPt: 'correr', meaningEn: 'to run' }] },
  { id: 'kj-115', character: '止', onyomi: ['シ'], kunyomi: ['と'], meaningPt: 'parar', meaningEn: 'stop', jlptLevel: 'N4', strokeCount: 4, examples: [{ japanese: '止まる', reading: 'とまる', meaningPt: 'parar', meaningEn: 'to stop' }] },
  { id: 'kj-116', character: '道', onyomi: ['ドウ'], kunyomi: ['みち'], meaningPt: 'caminho / rua', meaningEn: 'road / way', jlptLevel: 'N4', strokeCount: 12, examples: [{ japanese: '道', reading: 'みち', meaningPt: 'caminho', meaningEn: 'road' }] },
  { id: 'kj-117', character: '運', onyomi: ['ウン'], kunyomi: ['はこ'], meaningPt: 'transportar / sorte', meaningEn: 'carry / luck', jlptLevel: 'N4', strokeCount: 12, examples: [{ japanese: '運ぶ', reading: 'はこぶ', meaningPt: 'transportar', meaningEn: 'to carry' }] },
  { id: 'kj-118', character: '転', onyomi: ['テン'], kunyomi: [], meaningPt: 'girar / mudar', meaningEn: 'turn / change', jlptLevel: 'N4', strokeCount: 11, examples: [{ japanese: '運転', reading: 'うんてん', meaningPt: 'dirigir', meaningEn: 'driving' }] },

  // Abstract concepts
  { id: 'kj-119', character: '自', onyomi: ['ジ', 'シ'], kunyomi: [], meaningPt: 'próprio', meaningEn: 'self', jlptLevel: 'N4', strokeCount: 6, examples: [{ japanese: '自分', reading: 'じぶん', meaningPt: 'eu mesmo', meaningEn: 'oneself' }] },
  { id: 'kj-120', character: '由', onyomi: ['ユ', 'ユウ'], kunyomi: [], meaningPt: 'motivo / razão', meaningEn: 'reason / cause', jlptLevel: 'N4', strokeCount: 5, examples: [{ japanese: '自由', reading: 'じゆう', meaningPt: 'liberdade', meaningEn: 'freedom' }] },
  { id: 'kj-121', character: '事', onyomi: ['ジ'], kunyomi: ['こと'], meaningPt: 'coisa / assunto', meaningEn: 'thing / matter', jlptLevel: 'N4', strokeCount: 8, examples: [{ japanese: '仕事', reading: 'しごと', meaningPt: 'trabalho', meaningEn: 'work / job' }] },
  { id: 'kj-122', character: '仕', onyomi: ['シ'], kunyomi: [], meaningPt: 'servir', meaningEn: 'serve', jlptLevel: 'N4', strokeCount: 5, examples: [{ japanese: '仕事', reading: 'しごと', meaningPt: 'trabalho', meaningEn: 'work / job' }] },
  { id: 'kj-123', character: '集', onyomi: ['シュウ'], kunyomi: ['あつ'], meaningPt: 'reunir / juntar', meaningEn: 'gather / collect', jlptLevel: 'N4', strokeCount: 12, examples: [{ japanese: '集まる', reading: 'あつまる', meaningPt: 'reunir-se', meaningEn: 'to gather' }] },
  { id: 'kj-124', character: '習', onyomi: ['シュウ'], kunyomi: ['なら'], meaningPt: 'aprender / praticar', meaningEn: 'learn / practice', jlptLevel: 'N4', strokeCount: 11, examples: [{ japanese: '習う', reading: 'ならう', meaningPt: 'aprender', meaningEn: 'to learn' }] },
  { id: 'kj-125', character: '練', onyomi: ['レン'], kunyomi: [], meaningPt: 'treinar', meaningEn: 'train / drill', jlptLevel: 'N4', strokeCount: 14, examples: [{ japanese: '練習', reading: 'れんしゅう', meaningPt: 'prática', meaningEn: 'practice' }] },
  { id: 'kj-126', character: '質', onyomi: ['シツ'], kunyomi: [], meaningPt: 'qualidade', meaningEn: 'quality', jlptLevel: 'N4', strokeCount: 15, examples: [{ japanese: '質問', reading: 'しつもん', meaningPt: 'pergunta', meaningEn: 'question' }] },
  { id: 'kj-127', character: '問', onyomi: ['モン'], kunyomi: ['と'], meaningPt: 'perguntar', meaningEn: 'ask', jlptLevel: 'N4', strokeCount: 11, examples: [{ japanese: '質問', reading: 'しつもん', meaningPt: 'pergunta', meaningEn: 'question' }] },
  { id: 'kj-128', character: '答', onyomi: ['トウ'], kunyomi: ['こた'], meaningPt: 'responder', meaningEn: 'answer', jlptLevel: 'N4', strokeCount: 12, examples: [{ japanese: '答える', reading: 'こたえる', meaningPt: 'responder', meaningEn: 'to answer' }] },
  { id: 'kj-129', character: '意', onyomi: ['イ'], kunyomi: [], meaningPt: 'intenção / significado', meaningEn: 'intention / meaning', jlptLevel: 'N4', strokeCount: 13, examples: [{ japanese: '意味', reading: 'いみ', meaningPt: 'significado', meaningEn: 'meaning' }] },
  { id: 'kj-130', character: '味', onyomi: ['ミ'], kunyomi: ['あじ'], meaningPt: 'sabor / significado', meaningEn: 'taste / meaning', jlptLevel: 'N4', strokeCount: 8, examples: [{ japanese: '意味', reading: 'いみ', meaningPt: 'significado', meaningEn: 'meaning' }] },

  // Qualities and comparisons
  { id: 'kj-131', character: '特', onyomi: ['トク'], kunyomi: [], meaningPt: 'especial', meaningEn: 'special', jlptLevel: 'N4', strokeCount: 10, examples: [{ japanese: '特に', reading: 'とくに', meaningPt: 'especialmente', meaningEn: 'especially' }] },
  { id: 'kj-132', character: '別', onyomi: ['ベツ'], kunyomi: ['わか'], meaningPt: 'separado / diferente', meaningEn: 'separate / different', jlptLevel: 'N4', strokeCount: 7, examples: [{ japanese: '別に', reading: 'べつに', meaningPt: '(com negativa) nada em especial / separadamente', meaningEn: '(with a negative) nothing in particular / separately' }] },
  { id: 'kj-133', character: '同', onyomi: ['ドウ'], kunyomi: ['おな'], meaningPt: 'mesmo', meaningEn: 'same', jlptLevel: 'N4', strokeCount: 6, examples: [{ japanese: '同じ', reading: 'おなじ', meaningPt: 'mesmo', meaningEn: 'same' }] },
  { id: 'kj-134', character: '悪', onyomi: ['アク'], kunyomi: ['わる'], meaningPt: 'mau / ruim', meaningEn: 'bad / evil', jlptLevel: 'N4', strokeCount: 11, examples: [{ japanese: '悪い', reading: 'わるい', meaningPt: 'ruim', meaningEn: 'bad' }] },

  // Society and places
  { id: 'kj-135', character: '主', onyomi: ['シュ'], kunyomi: ['おも'], meaningPt: 'principal', meaningEn: 'main / master', jlptLevel: 'N4', strokeCount: 5, examples: [{ japanese: '主人', reading: 'しゅじん', meaningPt: 'marido / dono', meaningEn: 'husband / owner' }] },
  { id: 'kj-136', character: '世', onyomi: ['セ', 'セイ'], kunyomi: [], meaningPt: 'mundo / geração', meaningEn: 'world / generation', jlptLevel: 'N4', strokeCount: 5, examples: [{ japanese: '世界', reading: 'せかい', meaningPt: 'mundo', meaningEn: 'world' }] },
  { id: 'kj-137', character: '界', onyomi: ['カイ'], kunyomi: [], meaningPt: 'mundo / limite', meaningEn: 'world / boundary', jlptLevel: 'N4', strokeCount: 9, examples: [{ japanese: '世界', reading: 'せかい', meaningPt: 'mundo', meaningEn: 'world' }] },
  { id: 'kj-138', character: '台', onyomi: ['ダイ'], kunyomi: [], meaningPt: 'plataforma / contador de máquinas e veículos', meaningEn: 'platform / counter for machines and vehicles', jlptLevel: 'N4', strokeCount: 5, examples: [{ japanese: '台所', reading: 'だいどころ', meaningPt: 'cozinha', meaningEn: 'kitchen' }] },
  { id: 'kj-139', character: '所', onyomi: ['ショ'], kunyomi: ['ところ'], meaningPt: 'lugar', meaningEn: 'place', jlptLevel: 'N4', strokeCount: 8, examples: [{ japanese: '台所', reading: 'だいどころ', meaningPt: 'cozinha', meaningEn: 'kitchen' }] },

  // Sound and culture
  { id: 'kj-140', character: '声', onyomi: ['セイ'], kunyomi: ['こえ'], meaningPt: 'voz', meaningEn: 'voice', jlptLevel: 'N4', strokeCount: 7, examples: [{ japanese: '声', reading: 'こえ', meaningPt: 'voz', meaningEn: 'voice' }] },
  { id: 'kj-141', character: '音', onyomi: ['オン'], kunyomi: ['おと'], meaningPt: 'som', meaningEn: 'sound', jlptLevel: 'N4', strokeCount: 9, examples: [{ japanese: '音楽', reading: 'おんがく', meaningPt: 'música', meaningEn: 'music' }] },
  { id: 'kj-142', character: '楽', onyomi: ['ガク', 'ラク'], kunyomi: ['たの'], meaningPt: 'divertido / música', meaningEn: 'fun / music', jlptLevel: 'N4', strokeCount: 13, examples: [{ japanese: '楽しい', reading: 'たのしい', meaningPt: 'divertido', meaningEn: 'fun' }] },
  { id: 'kj-143', character: '業', onyomi: ['ギョウ'], kunyomi: [], meaningPt: 'negócio / trabalho', meaningEn: 'business / work', jlptLevel: 'N4', strokeCount: 13, examples: [{ japanese: '授業', reading: 'じゅぎょう', meaningPt: 'aula', meaningEn: 'class (lesson)' }] },
  { id: 'kj-144', character: '授', onyomi: ['ジュ'], kunyomi: [], meaningPt: 'ensinar / conceder', meaningEn: 'teach / grant', jlptLevel: 'N4', strokeCount: 11, examples: [{ japanese: '授業', reading: 'じゅぎょう', meaningPt: 'aula', meaningEn: 'class (lesson)' }] },
  { id: 'kj-145', character: '族', onyomi: ['ゾク'], kunyomi: [], meaningPt: 'família / clã', meaningEn: 'family / clan', jlptLevel: 'N4', strokeCount: 11, examples: [{ japanese: '家族', reading: 'かぞく', meaningPt: 'família', meaningEn: 'family' }] },
];

export function getKanjiByLevel(level: KanjiItem['jlptLevel']): KanjiItem[] {
  return kanji.filter(k => k.jlptLevel === level);
}

export const KANJI_LEVELS: KanjiItem['jlptLevel'][] = ['N5', 'N4', 'N3', 'N2', 'N1'];

/** Levels with data loaded in the app. Only these are offered in the UI. */
export const KANJI_LEVELS_AVAILABLE: KanjiItem['jlptLevel'][] = ['N5', 'N4'];
