/**
 * Which spelling each word is shown with. Waller's lists are over ten years old and keep some
 * spellings nobody uses (此処 for ここ, 為る for する); stephenmk/yomitan-jlpt-vocab checked every
 * word against JMdict and lists the common spellings, so the generator starts from that list.
 *
 * The rule, in order:
 *   1. a correction below, when the source itself is wrong;
 *   2. a spelling chosen by hand below;
 *   3. kana, when the word is listed here as one written in kana;
 *   4. kana, when Waller wrote the word in kana;
 *   5. Waller's spelling, when the yomitan list has it;
 *   6. when the yomitan list does not have it: its only other spelling for that reading that is not
 *      another word on the same list (居る must not become 要る), else the kana if it lists the kana,
 *      else Waller's spelling.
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

/** Rows of the source that are mistakes, left out of the list. */
export const LEFT_OUT: Record<string, string> = {
  '1585390': 'いつ 佚: the English on the row is the dictionary meaning of the kanji 佚 alone, not of a word learners meet.',
};

/** Words Japanese writes in kana, even where a kanji spelling exists. */
export const KANA_WORDS = new Set([
  // N5
  '1223615', // あなた 貴方
  '1296400', // ある 有る
  '1481920', // うるさい 煩い
  '1288810', // ここ 此処
  '1004500-2', // こっち 此方
  '1582920', // この 此の
  '1505990', // しかし 然し
  '1157170', // する 為る
  '1006670', // そこ 其処
  '1006830', // その 其の
  '1008910', // どう 如何
  '1920240', // どの 何の
  '1183300', // ぬるい 温い
  '1495000', // まずい 不味い
  '1524930', // また 又
  '1012980', // やる 遣る
  '1605870', // よく 良く
  '1188760', // いつ 何時
  '1403830', // そば 側
  // N4
  '1310460', // うまい 上手い
  '1269130', // くれる 呉れる
  '1369900', // ごみ 塵
  '1005180', // さっき 先
  '1004310', // こう 斯う
  '1567450', // すり 掏摸
  '1157080', // ため 為
  '1476430', // はず 筈
  '1436510', // ほど 程
  '1382980', // つもり 積もり
  '1449890', // とうとう 到頭
  '1599420', // なかなか 中々
  '1499230', // ぶどう 葡萄
  '1601810', // ひげ 髭
  '1387240', // まず 先ず
  // N3
  '1219960', // いくつ 幾つ
  '1219980', // いくら 幾ら
  '1188790', // いつか 何時か
  '1188890', // いつも 何時も
  '1577985', // おる 居る
  '1538900', // ただ 只
  '1375610', // なる 為る
  '1611020', // なんで 何で
  '1604870', // むしろ 寧ろ
  '1535780', // もちろん 勿論
  '1535910', // もらう 貰う
  '1224880', // よろしい 宜しい
  '1224890', // よろしく 宜しく
  // N2
  '2197150', // バツ (the source spells it with a full-width x)
  '2657130', // とどまる 止まる: both kanji spellings read as とまる at first sight
  '1605940', // よそ 余所
  '1552390', // さすが 流石
  '1596090', // せっかく 折角
  '1524990', // または 又は
  '1593590', // ごちそう 御馳走
  '1270670', // ごめん 御免
  '1189310', // なにぶん 何分: in kanji it reads as なんぷん, "how many minutes"
]);

/** Spellings chosen by hand, where the yomitan list keeps an older form than the one in use today. */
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
};
