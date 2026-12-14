/**
 * Which spelling each word is shown with. Waller's lists are over ten years old and keep some
 * spellings nobody uses (此処 for ここ, 為る for する); stephenmk/yomitan-jlpt-vocab checked every
 * word against JMdict and lists the common spellings, so the generator starts from that list.
 *
 * The rule, in order:
 *   1. a correction below, when the source itself is wrong;
 *   2. a spelling chosen by hand below;
 *   3. kana, when JMdict marks the word's main sense "uk", usually written in kana (嗚呼 is ああ,
 *      一寸 is ちょっと), or when the word is listed below as one written in kana;
 *   4. kana, when Waller wrote the word in kana;
 *   5. JMdict's spelling, when Waller's is one JMdict tags as rare, outdated or irregular (位地 for 位置),
 *      or differs from JMdict's only in okurigana or 々 (答 for 答え, 先先月 for 先々月);
 *   6. Waller's spelling, when the yomitan list has it; else that list's only other spelling for that
 *      reading that is not another word on the same list (居る must not become 要る), else the kana if
 *      it lists the kana, else Waller's spelling;
 *   7. when rule 3 or 5 makes two words of a level look the same, with one spelling and reading (つける
 *      for 着ける and 点ける), both go back to rule 6.
 *
 * `build.ts --check` fails when two words of a level still look the same, or when one word is spelled
 * with the same kanji but different okurigana on two levels.
 *
 * `pnpm --filter @workspace/scripts run jlpt-data -- --spellings` prints every word whose spelling
 * differs from Waller's, to review a change here.
 */

/** The source links the wrong JMdict entry; the spelling and the English are fixed here. */
export const CORRECTIONS: Record<string, { written: string; meaningEn: string; why: string }> = {
  '1394730': {
    written: '叱る',
    meaningEn: 'to scold',
    why: 'Waller lists 叱る (to scold); the source matched it to 然る, "a particular".',
  },
};

/** Rows of the source that are mistakes, left out of the list. Keyed by level and id: one JMdict entry can be on two levels with different readings. */
export const LEFT_OUT: Record<string, string> = {
  'n2 1585390': 'いつ 佚: the English on the row is the dictionary meaning of the kanji 佚 alone, not of a word learners meet.',
  // N1: the English on the row belongs to another reading of the same kanji, which is a different word.
  'n1 2210780': 'けい 頃: the English is ころ; read けい it is an old Chinese measure of land.',
  'n1 2859332': 'いちじょう 一定: the English is いってい, already on the N2 list.',
  'n1 1580485': 'じょうふ 丈夫: the English mixes in じょうぶ, already on the N4 list.',
  'n1 2796690': 'じかた 地方: the English is ちほう.',
  'n1 1421030': 'じぎょう 地形: the English is ちけい.',
  'n1 1577640': 'かん 幹: the JMdict entry is 幹 read みき; かん is only an on reading used in compounds.',
  // N1: an archaic reading that would teach the wrong reading of a common word.
  'n1 2826481': 'かねごと 予言: 予言 is read よげん.',
  'n1 2545840': 'つてこと 伝言: 伝言 is read でんごん.',
  // N1: large-number words (10^24, 10^32) no learner meets.
  'n1 2542020': 'し 秭: 10^24.',
  'n1 1280050': 'こう 溝: a large-number word; 溝 as a word is みぞ.',
  // N1: archaic readings of words learners meet with their modern reading on a lower level (the same JMdict
  // entry, so the same id).
  'n1 1581400': 'あだびと 他人: 他人 is read たにん, on the N3 list.',
  'n1 1580270': 'あきうど 商人: 商人 is read しょうにん, on the N3 list.',
  'n1 1580490': 'じょうかく 乗客: 乗客 is read じょうきゃく, on the N3 list.',
  'n1 1436480': 'ていし 梯子: 梯子 is はしご, on the N2 list.',
  'n1 1582390': 'あかがね 銅: 銅 is read どう, on the N2 list.',
  // Rows that repeat the row before them in a rarer spelling.
  'n3 1375610': 'なる 為る: the same word as 成る, the next row; 為る is read する.',
  'n3 1538900-2': 'ただ 唯: the same word as 只, the row before; both are written ただ.',
  'n1 1593190-2': 'ここ 箇箇: the same word as 個々, the row before.',
};

/**
 * Words Japanese writes in kana that JMdict does not mark "usually written in kana"; the ones it marks are
 * shown in kana by rule 3, from scripts/sources/jmdict. Keyed by id, like SPELLINGS.
 */
export const KANA_WORDS = new Set([
  // N2
  '1593590', // ごちそう 御馳走
  '1189310', // なにぶん 何分: in kanji it reads as なんぷん, "how many minutes"
  // N1: Waller's N1 list spells common kana words in old kanji (何時の間にか, 其れから).
  '1576030', // さきおととい 一昨昨日, in kana on the N2 list
  '1594050', // しあさって 明々後日, in kana on the N2 list
  '1565440', // ああ 嗚呼
  '1188850', // いつのまにか 何時の間にか
  '2797680', // うがい 含嗽
  '2234080', // けち 吝嗇
  '1328650', // ことに 殊に
  '1006980', // それから 其れから
  '1188330', // なにしろ 何しろ
  '1188490', // なにも 何も
  '1188410', // なんと 何と
  '1188690', // なんとも 何とも
  '1188460', // なんなり 何なり
]);

/**
 * Spellings chosen by hand, where the yomitan list keeps an older form than the one in use today. Keyed by
 * id; by id and kana when one dictionary word is on the lists with two readings; by level and id when
 * one level needs its own.
 */
export const SPELLINGS: Record<string, string> = {
  '1270590': 'ご飯', // 御飯
  '1586330': '朝ご飯', // 朝御飯
  '1601340': '晩ご飯', // 晩御飯
  '1602340': '昼ご飯', // 昼御飯
  '1593570': 'ご存じ', // the list has ご存知; newspapers and NHK write ご存じ
  '1260670': '基', // the list picks 本 for もと; the meaning on the list is "basis", which is 基
  '1512150': '返る', // the source has 反る, the rarer spelling; the yomitan list has 返る for this word
  '1388170': '先ほど', // 先程; newspapers write 先ほど
  '1270650': 'ご無沙汰', // 御無沙汰
  '1403390': '憎い', // the source has 悪い, which every reader takes for わるい
  '1602810': '不憫', // the source has 不便, which every reader takes for ふべん
  '1589400': '主なる', // the source has 重なる, which reads as かさなる
  '1002100': 'お手洗い', // 御手洗い
  '1270770': 'ご覧なさい', // 御覧なさい
  '1260440': 'やり通す', // 遣り通す
  '1601520': '引き受ける', // the source has 引受る, a spelling for headings and forms
  '1600910': '話し合い', // 話合い
  '1601660': '引き出す', // 引出す
  '1570370': 'くじ引き', // 籤引; くじ is written in kana
  '1575400': 'ばい菌', // 黴菌; 黴 is written in kana
  // JMdict marks these "usually kana", but the kanji is how they are written today.
  '1546640': '要る', // also tells it apart from いる 居る on the same list
  '1270760': 'ご覧', // ご覧ください; the uk is for the bare 御覧
  '1319580': '叱る', // as on the N4 list
  '1256520': '兼ねる', // the verb "to combine"; the uk is for the auxiliary 〜かねる
  '1202150 みな': '皆', // 皆さん; みんな stays in kana
  '1599680': '倣う', // 前例に倣う
  '1562510': '賄う', // 費用を賄う
  '1598730 しょしょ': '所々', // read しょしょ it is written in kanji; ところどころ stays in kana
  'n2 2261500': '叔母さん', // the N2 meaning is "younger sister of a parent", like the 叔父さん beside it
  'n2 2261490-2': 'おじさん', // 小父さん, "middle-aged man"; 伯父さん and 叔父さん beside it stay in kanji
  'n2 1212670': '馴れる', // the N2 row is "to become tame", which is 馴れる; 慣れる is on the N4 list
  // JMdict lists these first without okurigana; newspapers write them with it.
  '1589110': '押し入れ', // 押入れ
  '1590240': '貸し出し', // 貸出
  '1598810': '届け', // 届
  '1599620': '並み', // 並
};
