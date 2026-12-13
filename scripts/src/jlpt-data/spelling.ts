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
  // N1: the English on the row belongs to another reading of the same kanji, which is a different word.
  '2210780': 'けい 頃: the English is ころ; read けい it is an old Chinese measure of land.',
  '2859332': 'いちじょう 一定: the English is いってい, already on the N2 list.',
  '1580485': 'じょうふ 丈夫: the English mixes in じょうぶ, already on the N4 list.',
  '2796690': 'じかた 地方: the English is ちほう.',
  '1421030': 'じぎょう 地形: the English is ちけい.',
  '1577640': 'かん 幹: the JMdict entry is 幹 read みき; かん is only an on reading used in compounds.',
  // N1: an archaic reading that would teach the wrong reading of a common word.
  '2826481': 'かねごと 予言: 予言 is read よげん.',
  '2545840': 'つてこと 伝言: 伝言 is read でんごん.',
  // N1: large-number words (10^24, 10^32) no learner meets.
  '2542020': 'し 秭: 10^24.',
  '1280050': 'こう 溝: a large-number word; 溝 as a word is みぞ.',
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
  // N1: Waller's N1 list repeats many kana words in old kanji spellings (其れ, 何処, 兎に角).
  '1000320', // あそこ 彼処
  '1612620', // あちこち 彼方此方
  '1483185', // あちら 彼方
  '1000420', // あの 彼の
  '1542860', // あらかじめ 予め
  '1586780', // あらゆる 凡ゆる
  '1612650', // あれこれ 彼此
  '1584930', // あまり, あんまり 余り
  '2845606', // いかが 如何
  '1466970', // いかに 如何に
  '1000660', // いかにも 如何にも
  '1566210', // いずれ 何れ
  '1577130', // いつでも 何時でも
  '1188850', // いつのまにか 何時の間にか
  '1188880', // いつまでも 何時までも
  '1587670', // いよいよ 愈々
  '1523450', // およそ 凡そ
  '1542850', // かねて 兼ねて
  '1269140', // くれぐれも 呉れ呉れも
  '1328650', // ことに 殊に
  '1628530', // これ 此れ
  '1004830', // これら 此れ等
  '1270190', // ご 御
  '1270690', // ごめんください 御免ください
  '1270680', // ごめんなさい 御免なさい
  '1394760', // さほど 然程
  '1394700', // さも 然も
  '1404100', // すなわち 即ち
  '1612860', // そうして 然うして
  '1406090', // そこで 其処で
  '1006730', // そして 然して
  '1006780', // そちら 其方
  '1006850', // そのため その為
  '1406030', // そのまま 其の儘
  '1006970', // それ 其れ
  '1006980', // それから 其れから
  '1007000', // それで 其れで
  '1406060', // それでも 其れでも
  '1007010', // それとも 其れとも
  '1007040', // それに 其れに
  '1007060', // それほど 其れ程
  '1406080', // それゆえ 其れ故
  '1288480', // たちまち 忽ち
  '1634500', // たまに 偶に
  '1007560', // ちっとも 些とも
  '1427340', // ちょうど 恰度
  '1444050', // とかく 兎角
  '1008630', // とても 迚も
  '1443990', // とにかく 兎に角
  '1444010', // ともかく 兎も角
  '1466940', // どうして 如何して
  '1466950', // どうしても 如何しても
  '1008960', // どうぞよろしく どうぞ宜しく
  '1577140', // どこ 何処
  '1189000', // どこか 何処か
  '1189360', // どちら 何方
  '1189370', // どなた 何方
  '1009290', // どれ 何れ
  '1349300', // なお 尚
  '1349320', // なおさら 尚更
  '1577120', // なぜ 何故
  '1009410', // なぜなら 何故なら
  '1188330', // なにしろ 何しろ
  '1188490', // なにも 何も
  '1188350', // なんだか 何だか
  '1188360', // なんだかんだ 何だかんだ
  '1188370', // なんて 何て
  '1188410', // なんと 何と
  '1599730', // なんとなく 何となく
  '1188690', // なんとも 何とも
  '1188460', // なんなり 何なり
  '1522050', // ほとんど 殆ど
  '1570120', // やや 稍
  '1605980', // よほど 余程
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
  '1403390': '憎い', // the source has 悪い, which every reader takes for わるい
  '1602810': '不憫', // the source has 不便, which every reader takes for ふべん
  '1589400': '主なる', // the source has 重なる, which reads as かさなる
  '1002100': 'お手洗い', // 御手洗い
  '1270770': 'ご覧なさい', // 御覧なさい
  '1260440': 'やり通す', // 遣り通す
};
