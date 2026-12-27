import type { PathLevel } from '../../types/path';
// .ts extensions let the content check import this file under plain Node.
import { sameInEveryLocale } from '../../strings/locale.ts';

/** ids in data/kana.ts for one script, from the suffixes. */
function ids(prefix: 'h' | 'k', suffixes: string): string[] {
  return suffixes.split(' ').map(s => `${prefix}-${s}`);
}

const VOWELS_K = 'a i u e o ka ki ku ke ko';
const S_T = 'sa shi su se so ta chi tsu te to';
const N_H = 'na ni nu ne no ha hi fu he ho';
const M_Y = 'ma mi mu me mo ya yu yo';
const R_W_N = 'ra ri ru re ro wa wo n';
const G_Z_D = 'ga gi gu ge go za ji zu ze zo da di du de do';
const B_P = 'ba bi bu be bo pa pi pu pe po';
const COMBINED_K_TO_N = 'kya kyu kyo sha shu sho cha chu cho nya nyu nyo';
const COMBINED_H_TO_R = 'hya hyu hyo mya myu myo rya ryu ryo';
const COMBINED_MARKED = 'gya gyu gyo ja ju jo bya byu byo pya pyu pyo';

const DONE_WHEN = 'O passo se completa quando você dominar todos: pelo menos 5 respostas de cada um, com 85% de acerto.';

const HOW_TO_PRACTISE = {
  kind: 'tip',
  title: 'Como fazer este passo',
  text: `Leia o macete de cada kana, veja a ordem dos traços e depois pratique logo abaixo. ${DONE_WHEN}`,
} as const;

/** The marks and the combinations have no memory aid of their own (mnemonics.ts). */
const HOW_TO_PRACTISE_BY_RULE = {
  kind: 'tip',
  title: 'Como fazer este passo',
  text: `Você já conhece estes traços: falta só a regra de como o som muda. Leia a regra, ouça uma fileira por vez e depois pratique logo abaixo. ${DONE_WHEN}`,
} as const;

/** Level 0: hiragana and katakana from zero. Kana steps use the existing kana data and modes. */
export const level0: PathLevel = {
  id: 'nivel-0',
  badge: '0',
  title: { 'pt-BR': 'Kana: ler do zero', en: 'Kana: reading from zero' },
  summary: {
    'pt-BR': 'Hiragana e katakana em grupos pequenos, com macetes, ordem dos traços, sinais, combinações, っ e vogais longas.',
    en: 'Hiragana and katakana in small groups, with memory aids, stroke order, marks, combinations, っ and long vowels.',
  },
  tools: [
    { href: '/kana/aprender', label: { 'pt-BR': 'Tabela de kana', en: 'Kana chart' } },
    { href: '/kana/treinar', label: { 'pt-BR': 'Treino livre de kana', en: 'Free kana practice' } },
    { href: '/guias/hiragana-pronuncia-para-brasileiros', label: { 'pt-BR': 'Guia de pronúncia', en: 'Pronunciation guide' } },
  ],
  steps: [
    {
      kind: 'lesson',
      id: 'como-se-escreve',
      title: { 'pt-BR': 'Como o japonês se escreve', en: 'How Japanese is written' },
      summary: {
        'pt-BR': 'Três escritas ao mesmo tempo, e por que começar pelo hiragana.',
        en: 'Three scripts at once, and why hiragana comes first.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'O japonês usa três escritas ao mesmo tempo. Hiragana e katakana são silabários: cada caractere é um som, como “ka” ou “mi”. Os kanji vieram do chinês: cada um carrega um significado e costuma ter mais de uma leitura.',
        },
        {
          kind: 'table',
          head: ['Escrita', 'Para que serve', 'Exemplo'],
          rows: [
            ['Hiragana', 'palavras japonesas, partículas e terminações de verbos', 'ねこ (neko, gato)'],
            ['Katakana', 'palavras estrangeiras, nomes de fora e onomatopeias', 'コーヒー (koohii, café)'],
            ['Kanji', 'a raiz da maioria das palavras', '山 (yama, montanha)'],
            ['Rōmaji', 'letras latinas: só uma ajuda no começo', 'sushi'],
          ],
        },
        {
          kind: 'paragraph',
          text: 'Uma frase comum mistura as três. Em わたしはブラジルのコーヒーが好きです (Eu gosto de café do Brasil), ブラジル e コーヒー são katakana, 好 é kanji e todo o resto é hiragana.',
        },
        {
          kind: 'paragraph',
          text: 'Por isso a trilha começa pelo hiragana: com ele você já consegue escrever qualquer palavra pelo som, até as que depois vai ver em kanji. Em seguida vem o katakana, com os mesmos sons e outro traço. Os kanji entram aos poucos, a partir do N5.',
        },
        {
          kind: 'paragraph',
          text: 'As vogais são sempre cinco e sempre na mesma ordem: a, i, u, e, o. O “u” sai com os lábios pouco arredondados, e o “e” e o “o” ficam no meio do caminho entre “ê” e “é”, “ô” e “ó”. Cada kana dura o mesmo tempo, como as batidas de um relógio.',
        },
        {
          kind: 'tip',
          title: 'Rōmaji é rodinha de bicicleta',
          text: 'Use o rōmaji só para conferir a pronúncia nas primeiras semanas. Quanto antes você ler direto em kana, mais rápido o resto anda.',
        },
      ],
      quiz: [
        {
          id: 'escrita-q1',
          prompt: {
            'pt-BR': 'Qual escrita se usa para palavras estrangeiras, como コーヒー (café)?',
            en: 'Which script is used for foreign words, such as コーヒー (coffee)?',
          },
          options: [
            sameInEveryLocale('Hiragana'),
            sameInEveryLocale('Katakana'),
            sameInEveryLocale('Kanji'),
            sameInEveryLocale('Rōmaji'),
          ],
          answer: 1,
          explanation: 'Palavras que vieram de outras línguas, como コーヒー (café), são escritas em katakana.',
        },
        {
          id: 'escrita-q2',
          prompt: {
            'pt-BR': 'Cada caractere de hiragana representa…',
            en: 'Each hiragana character stands for…',
          },
          options: [
            { 'pt-BR': 'uma letra, como no alfabeto', en: 'a letter, as in the alphabet' },
            { 'pt-BR': 'um som, como “ka” ou “mi”', en: 'a sound, such as “ka” or “mi”' },
            { 'pt-BR': 'uma palavra inteira', en: 'a whole word' },
            { 'pt-BR': 'um significado, como “montanha”', en: 'a meaning, such as “mountain”' },
          ],
          answer: 1,
          explanation: 'Hiragana é um silabário: cada caractere é um som (uma sílaba, ou só “n” no caso de ん). Quem carrega significado são os kanji.',
        },
        {
          id: 'escrita-q3',
          prompt: {
            'pt-BR': 'Em わたしはブラジルのコーヒーが好きです, qual parte está em katakana?',
            en: 'In わたしはブラジルのコーヒーが好きです, which part is katakana?',
          },
          japanese: 'わたしはブラジルのコーヒーが好きです',
          options: [sameInEveryLocale('わたし'), sameInEveryLocale('ブラジル'), sameInEveryLocale('好'), sameInEveryLocale('です')],
          answer: 1,
          explanation: 'ブラジル (Brasil) é um nome estrangeiro, por isso vem em katakana. わたし e です são hiragana, e 好 é kanji.',
        },
        {
          id: 'escrita-q4',
          prompt: {
            'pt-BR': 'Quantas escritas diferentes aparecem em わたしはブラジルのコーヒーが好きです?',
            en: 'How many different scripts appear in わたしはブラジルのコーヒーが好きです?',
          },
          japanese: 'わたしはブラジルのコーヒーが好きです',
          options: [sameInEveryLocale('1'), sameInEveryLocale('2'), sameInEveryLocale('3'), sameInEveryLocale('4')],
          answer: 2,
          explanation: 'Três: hiragana (わたしは, の, が, きです), katakana (ブラジル, コーヒー) e kanji (好).',
        },
        {
          id: 'escrita-q5',
          prompt: {
            'pt-BR': 'Por que a trilha começa pelo hiragana?',
            en: 'Why does the path start with hiragana?',
          },
          options: [
            { 'pt-BR': 'Com ele dá para escrever qualquer palavra pelo som', en: 'It can spell any word by its sound' },
            { 'pt-BR': 'Os kanji quase não são usados no Japão', en: 'Kanji are hardly used in Japan' },
            { 'pt-BR': 'O katakana é só para crianças', en: 'Katakana is only for children' },
            { 'pt-BR': 'O rōmaji é proibido no Japão', en: 'Rōmaji is banned in Japan' },
          ],
          answer: 0,
          explanation: 'O hiragana cobre todos os sons do japonês, então serve para qualquer palavra. Os kanji são muito usados, e o katakana é para palavras estrangeiras, não para crianças.',
        },
      ],
    },
    {
      kind: 'kana',
      id: 'hiragana-1',
      title: { 'pt-BR': 'Hiragana: vogais e K', en: 'Hiragana: vowels and K' },
      summary: { 'pt-BR': 'あ い う え お · か き く け こ', en: 'あ い う え お · か き く け こ' },
      kanaIds: ids('h', VOWELS_K),
      intro: [
        {
          kind: 'paragraph',
          text: 'Comece pelas cinco vogais. Quase todo o resto do hiragana é uma consoante seguida de uma delas, sempre na ordem a, i, u, e, o (a exceção é o ん, uma consoante sozinha). A fileira do K segue o mesmo padrão: ka, ki, ku, ke, ko.',
        },
        HOW_TO_PRACTISE,
      ],
    },
    {
      kind: 'kana',
      id: 'hiragana-2',
      title: { 'pt-BR': 'Hiragana: S e T', en: 'Hiragana: S and T' },
      summary: { 'pt-BR': 'さ し す せ そ · た ち つ て と', en: 'さ し す せ そ · た ち つ て と' },
      kanaIds: ids('h', S_T),
      intro: [
        {
          kind: 'paragraph',
          text: 'Três kana fogem do padrão: し é “shi” (como o “xi” de “xícara”), ち é “tchi” e つ é “tsu”, um som que não existe em português: um “t” que escorrega para um “s”.',
        },
        HOW_TO_PRACTISE,
      ],
    },
    {
      kind: 'kana',
      id: 'hiragana-3',
      title: { 'pt-BR': 'Hiragana: N e H', en: 'Hiragana: N and H' },
      summary: { 'pt-BR': 'な に ぬ ね の · は ひ ふ へ ほ', en: 'な に ぬ ね の · は ひ ふ へ ほ' },
      kanaIds: ids('h', N_H),
      intro: [
        {
          kind: 'paragraph',
          text: 'O “h” japonês é aspirado, como no inglês “hello”, e lembra o “r” de “rato” no sotaque carioca. Ele nunca é mudo, como em português. ふ fica entre “fu” e “hu”: os lábios quase não se fecham.',
        },
        HOW_TO_PRACTISE,
      ],
    },
    {
      kind: 'kana',
      id: 'hiragana-4',
      title: { 'pt-BR': 'Hiragana: M e Y', en: 'Hiragana: M and Y' },
      summary: { 'pt-BR': 'ま み む め も · や ゆ よ', en: 'ま み む め も · や ゆ よ' },
      kanaIds: ids('h', M_Y),
      intro: [
        {
          kind: 'paragraph',
          text: 'A fileira do Y só tem três kana: や, ゆ e よ. Os sons “yi” e “ye” não existem no japonês de hoje. Cuidado com ぬ e め: só ぬ tem a voltinha no fim.',
        },
        HOW_TO_PRACTISE,
      ],
    },
    {
      kind: 'kana',
      id: 'hiragana-5',
      title: { 'pt-BR': 'Hiragana: R, W e N', en: 'Hiragana: R, W and N' },
      summary: { 'pt-BR': 'ら り る れ ろ · わ を ん', en: 'ら り る れ ろ · わ を ん' },
      kanaIds: ids('h', R_W_N),
      intro: [
        {
          kind: 'paragraph',
          text: 'O “r” japonês é sempre leve, como em “caro” ou “arara”, mesmo no começo da palavra: ら nunca soa como o “r” de “rato”. を lê-se “o” e serve quase só como partícula. ん é uma consoante sozinha que se ajusta ao som seguinte: antes de b, p e m, soa “m” (さんぽ, sanpo, passeio, soa “sampo”).',
        },
        HOW_TO_PRACTISE,
      ],
    },
    {
      kind: 'kana',
      id: 'hiragana-sinais',
      title: { 'pt-BR': 'Hiragana: G, Z e D', en: 'Hiragana: G, Z and D' },
      summary: { 'pt-BR': 'が ぎ ぐ げ ご · ざ じ ず ぜ ぞ · だ ぢ づ で ど', en: 'が ぎ ぐ げ ご · ざ じ ず ぜ ぞ · だ ぢ づ で ど' },
      kanaIds: ids('h', G_Z_D),
      intro: [
        {
          kind: 'paragraph',
          text: 'O sinal ゛ (dakuten, ou “tenten”) deixa sonora a consoante de um kana que você já conhece: a garganta vibra, como quando “faca” vira “vaca”. O traço é o mesmo, com dois risquinhos no canto.',
        },
        {
          kind: 'table',
          head: ['Sem sinal', 'Com sinal', 'Som'],
          rows: [
            ['か き く け こ', 'が ぎ ぐ げ ご', 'k → g'],
            ['さ し す せ そ', 'ざ じ ず ぜ ぞ', 's → z (し → じ, “ji”)'],
            ['た ち つ て と', 'だ ぢ づ で ど', 't → d'],
          ],
        },
        {
          kind: 'paragraph',
          text: 'Dois pares têm o mesmo som: じ e ぢ são “ji”, ず e づ são “zu”. Quase sempre se escreve じ e ず; ぢ e づ aparecem em poucas palavras, como はなぢ (sangramento do nariz) e つづく (continuar).',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'かぎ', romaji: 'kagi', translation: { 'pt-BR': 'chave', en: 'key' } },
            { japanese: 'みず', romaji: 'mizu', translation: { 'pt-BR': 'água', en: 'water' } },
            { japanese: 'かぞく', romaji: 'kazoku', translation: { 'pt-BR': 'família', en: 'family' } },
            { japanese: 'でんわ', romaji: 'denwa', translation: { 'pt-BR': 'telefone', en: 'telephone' } },
          ],
        },
        HOW_TO_PRACTISE_BY_RULE,
      ],
    },
    {
      kind: 'kana',
      id: 'hiragana-b-p',
      title: { 'pt-BR': 'Hiragana: B e P', en: 'Hiragana: B and P' },
      summary: { 'pt-BR': 'ば び ぶ べ ぼ · ぱ ぴ ぷ ぺ ぽ', en: 'ば び ぶ べ ぼ · ぱ ぴ ぷ ぺ ぽ' },
      kanaIds: ids('h', B_P),
      intro: [
        {
          kind: 'paragraph',
          text: 'A fileira do H é a única que aceita dois sinais. Com ゛ ela vira B. Com ゜ (handakuten, ou “maru”), uma bolinha no canto, ela vira P.',
        },
        {
          kind: 'table',
          head: ['Sem sinal', 'Com sinal', 'Som'],
          rows: [
            ['は ひ ふ へ ほ', 'ば び ぶ べ ぼ', 'h → b'],
            ['は ひ ふ へ ほ', 'ぱ ぴ ぷ ぺ ぽ', 'h → p'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'かばん', romaji: 'kaban', translation: { 'pt-BR': 'bolsa', en: 'bag' } },
            { japanese: 'たべもの', romaji: 'tabemono', translation: { 'pt-BR': 'comida', en: 'food' } },
            { japanese: 'えんぴつ', romaji: 'enpitsu', translation: { 'pt-BR': 'lápis', en: 'pencil' } },
            { japanese: 'てんぷら', romaji: 'tenpura', translation: { 'pt-BR': 'tempurá', en: 'tempura' } },
          ],
        },
        HOW_TO_PRACTISE_BY_RULE,
      ],
    },
    {
      kind: 'kana',
      id: 'hiragana-combinacoes',
      title: { 'pt-BR': 'Hiragana: きゃ, しゃ, ちゃ e にゃ', en: 'Hiragana: きゃ, しゃ, ちゃ and にゃ' },
      summary: { 'pt-BR': 'きゃ きゅ きょ · しゃ しゅ しょ · ちゃ ちゅ ちょ · にゃ にゅ にょ', en: 'きゃ きゅ きょ · しゃ しゅ しょ · ちゃ ちゅ ちょ · にゃ にゅ にょ' },
      kanaIds: ids('h', COMBINED_K_TO_N),
      intro: [
        {
          kind: 'paragraph',
          text: 'Um ゃ, ゅ ou ょ pequeno depois de um kana terminado em “i”, como き, し, ち e に, forma uma sílaba só: き + ゃ = きゃ (kya). O tamanho importa: きや (ki-ya) são duas batidas, きゃ (kya) é uma.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'きょう', romaji: 'kyou', translation: { 'pt-BR': 'hoje', en: 'today' } },
            { japanese: 'しゃしん', romaji: 'shashin', translation: { 'pt-BR': 'foto', en: 'photo' } },
            { japanese: 'しゅくだい', romaji: 'shukudai', translation: { 'pt-BR': 'dever de casa', en: 'homework' } },
            { japanese: 'おちゃ', romaji: 'ocha', translation: { 'pt-BR': 'chá', en: 'tea' } },
          ],
        },
        HOW_TO_PRACTISE_BY_RULE,
      ],
    },
    {
      kind: 'kana',
      id: 'hiragana-combinacoes-2',
      title: { 'pt-BR': 'Hiragana: ひゃ, みゃ e りゃ', en: 'Hiragana: ひゃ, みゃ and りゃ' },
      summary: { 'pt-BR': 'ひゃ ひゅ ひょ · みゃ みゅ みょ · りゃ りゅ りょ', en: 'ひゃ ひゅ ひょ · みゃ みゅ みょ · りゃ りゅ りょ' },
      kanaIds: ids('h', COMBINED_H_TO_R),
      intro: [
        {
          kind: 'paragraph',
          text: 'A mesma regra, com mais três fileiras. A mais difícil para nós é a do R: em りょ, a língua dá uma batidinha só, como em “caro”, e já cai no “yo”. Não vira “rio”, que são duas sílabas.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'ひゃく', romaji: 'hyaku', translation: { 'pt-BR': 'cem', en: 'a hundred' } },
            { japanese: 'みょうじ', romaji: 'myouji', translation: { 'pt-BR': 'sobrenome', en: 'surname' } },
            { japanese: 'りょこう', romaji: 'ryokou', translation: { 'pt-BR': 'viagem', en: 'trip' } },
            { japanese: 'りょうり', romaji: 'ryouri', translation: { 'pt-BR': 'comida, culinária', en: 'cooking' } },
          ],
        },
        HOW_TO_PRACTISE_BY_RULE,
      ],
    },
    {
      kind: 'kana',
      id: 'hiragana-combinacoes-3',
      title: { 'pt-BR': 'Hiragana: ぎゃ, じゃ, びゃ e ぴゃ', en: 'Hiragana: ぎゃ, じゃ, びゃ and ぴゃ' },
      summary: { 'pt-BR': 'ぎゃ ぎゅ ぎょ · じゃ じゅ じょ · びゃ びゅ びょ · ぴゃ ぴゅ ぴょ', en: 'ぎゃ ぎゅ ぎょ · じゃ じゅ じょ · びゃ びゅ びょ · ぴゃ ぴゅ ぴょ' },
      kanaIds: ids('h', COMBINED_MARKED),
      intro: [
        {
          kind: 'paragraph',
          text: 'Aqui se juntam as duas regras: o sinal muda a consoante e o kana pequeno muda a vogal. き → ぎ → ぎゃ (gya). Com ele você já sabe ler todos os sons do hiragana.',
        },
        {
          kind: 'paragraph',
          text: 'Compare as duas últimas palavras da lista. Só muda o tamanho do よ, e um hospital vira um salão de beleza.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'ぎゅうにゅう', romaji: 'gyuunyuu', translation: { 'pt-BR': 'leite', en: 'milk' } },
            { japanese: 'じゅぎょう', romaji: 'jugyou', translation: { 'pt-BR': 'aula', en: 'class' } },
            { japanese: 'びょういん', romaji: 'byouin', translation: { 'pt-BR': 'hospital', en: 'hospital' } },
            { japanese: 'びよういん', romaji: 'biyouin', translation: { 'pt-BR': 'salão de beleza', en: 'beauty salon' } },
          ],
        },
        HOW_TO_PRACTISE_BY_RULE,
      ],
    },
    {
      kind: 'lesson',
      id: 'pausa-e-vogais-longas',
      title: { 'pt-BR': 'O っ pequeno e as vogais longas', en: 'Small っ and long vowels' },
      summary: {
        'pt-BR': 'Uma pausa e um som esticado: os dois mudam o significado.',
        en: 'A pause and a stretched sound: both change the meaning.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'Duas regras mudam o ritmo das palavras, e as duas mudam o significado: o っ pequeno, que é uma pausa, e as vogais longas, que duram o dobro.',
        },
        {
          kind: 'tip',
          title: 'O っ pequeno',
          text: 'Um つ pequeno não tem som próprio. Ele segura a consoante seguinte por uma batida, como uma pausa antes dela. No rōmaji, essa consoante aparece dobrada (antes de “ch”, o Hepburn usa “t”: まっちゃ, matcha).',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'きって', romaji: 'kitte', translation: { 'pt-BR': 'selo', en: 'stamp' } },
            { japanese: 'きて', romaji: 'kite', translation: { 'pt-BR': 'venha', en: 'come' } },
            { japanese: 'がっこう', romaji: 'gakkou', translation: { 'pt-BR': 'escola', en: 'school' } },
            { japanese: 'ざっし', romaji: 'zasshi', translation: { 'pt-BR': 'revista', en: 'magazine' } },
            { japanese: 'ちょっと', romaji: 'chotto', translation: { 'pt-BR': 'um pouco', en: 'a little' } },
          ],
        },
        {
          kind: 'paragraph',
          text: 'Em hiragana, uma vogal longa se escreve com um kana de vogal a mais. Ela dura o dobro do tempo.',
        },
        {
          kind: 'table',
          head: ['Som', 'Como se escreve', 'Exemplo'],
          rows: [
            ['aa', 'あ depois de um kana em “a”', 'おかあさん (okaasan, mãe)'],
            ['ii', 'い depois de um kana em “i”', 'おにいさん (oniisan, irmão mais velho)'],
            ['uu', 'う depois de um kana em “u”', 'すうがく (suugaku, matemática)'],
            ['ee', 'い na maioria das palavras, às vezes え', 'せんせい (sensei, professor) · おねえさん (oneesan, irmã mais velha)'],
            ['oo', 'う na maioria das palavras, às vezes お', 'がっこう (gakkou, escola) · おおきい (ookii, grande)'],
          ],
        },
        {
          kind: 'paragraph',
          text: 'えい e おう se escrevem assim, mas na fala do dia a dia soam como “ee” e “oo”: せんせい soa “sensee” e がっこう soa “gakkoo”. O rōmaji do Pingo Japonês segue a escrita em kana (sensei, gakkou).',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'おばさん', romaji: 'obasan', translation: { 'pt-BR': 'tia', en: 'aunt' } },
            { japanese: 'おばあさん', romaji: 'obaasan', translation: { 'pt-BR': 'avó', en: 'grandmother' } },
            { japanese: 'ここ', romaji: 'koko', translation: { 'pt-BR': 'aqui', en: 'here' } },
            { japanese: 'こうこう', romaji: 'koukou', translation: { 'pt-BR': 'ensino médio', en: 'high school' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Conte as batidas',
          text: 'Cada kana vale uma batida, inclusive っ e ん, e um ゃ pequeno não conta à parte. きって tem três (き・っ・て). おばあさん tem cinco (お・ば・あ・さ・ん). Em katakana, a vogal longa é um traço, ー, que você vai ver no fim deste nível.',
        },
      ],
      quiz: [
        {
          id: 'pausa-q1',
          prompt: { 'pt-BR': 'Como se lê きって?', en: 'How do you read きって?' },
          japanese: 'きって',
          options: [sameInEveryLocale('kite'), sameInEveryLocale('kitte'), sameInEveryLocale('kiite'), sameInEveryLocale('kitsute')],
          answer: 1,
          explanation: 'O っ pequeno não se lê “tsu”: ele segura o “t” de て por uma batida, e o rōmaji dobra a consoante. きって (kitte) é selo.',
        },
        {
          id: 'pausa-q2',
          prompt: { 'pt-BR': 'Qual destas palavras é “avó”?', en: 'Which of these words means “grandmother”?' },
          options: [sameInEveryLocale('おばさん'), sameInEveryLocale('おばあさん'), sameInEveryLocale('おばさあん'), sameInEveryLocale('おおばさん')],
          answer: 1,
          explanation: 'おばあさん (obaasan), com o “a” longo depois do ば, é avó. Sem a vogal longa, おばさん (obasan) é tia.',
        },
        {
          id: 'pausa-q3',
          prompt: { 'pt-BR': 'Quantas batidas tem がっこう?', en: 'How many beats does がっこう have?' },
          japanese: 'がっこう',
          options: [sameInEveryLocale('2'), sameInEveryLocale('3'), sameInEveryLocale('4'), sameInEveryLocale('5')],
          answer: 2,
          explanation: 'Quatro: が・っ・こ・う. O っ e a vogal longa contam uma batida cada.',
        },
        {
          id: 'pausa-q4',
          prompt: { 'pt-BR': 'Como se escreve “gakkou” (escola)?', en: 'How do you write “gakkou” (school)?' },
          options: [sameInEveryLocale('がこう'), sameInEveryLocale('がっこ'), sameInEveryLocale('がっこう'), sameInEveryLocale('かっこう')],
          answer: 2,
          explanation: 'O “kk” pede um っ antes de こ, e o “ou” final se escreve こう. かっこう começa com か, sem o ゛, e seria “kakkou”.',
        },
        {
          id: 'pausa-q5',
          prompt: {
            'pt-BR': 'Na fala do dia a dia, como soa o final de せんせい (professor)?',
            en: 'In everyday speech, how does the end of せんせい (teacher) sound?',
          },
          japanese: 'せんせい',
          options: [
            { 'pt-BR': '“see”, um “e” longo', en: '“see”, a long “e”' },
            { 'pt-BR': '“sei”, com o “i” bem marcado', en: '“sei”, with a clear “i”' },
            { 'pt-BR': '“se”, curto', en: '“se”, short' },
            { 'pt-BR': '“sii”, um “i” longo', en: '“sii”, a long “i”' },
          ],
          answer: 0,
          explanation: 'えい se escreve com い, mas na fala comum soa como um “e” longo: せんせい soa “sensee”.',
        },
        {
          id: 'pausa-q6',
          prompt: { 'pt-BR': 'O que o っ pequeno faz?', en: 'What does a small っ do?' },
          options: [
            { 'pt-BR': 'Segura a consoante seguinte por uma batida', en: 'It holds the next consonant for one beat' },
            { 'pt-BR': 'Faz um “tsu” bem rápido', en: 'It makes a very quick “tsu”' },
            { 'pt-BR': 'Deixa a vogal anterior longa', en: 'It makes the vowel before it long' },
            { 'pt-BR': 'Não muda a pronúncia', en: 'It does not change the pronunciation' },
          ],
          answer: 0,
          explanation: 'O っ pequeno é uma pausa: ele segura a consoante que vem depois. Quem alonga vogal é um kana de vogal a mais, ou o ー no katakana.',
        },
      ],
    },
    {
      kind: 'kana',
      id: 'katakana-1',
      title: { 'pt-BR': 'Katakana: vogais e K', en: 'Katakana: vowels and K' },
      summary: { 'pt-BR': 'ア イ ウ エ オ · カ キ ク ケ コ', en: 'ア イ ウ エ オ · カ キ ク ケ コ' },
      kanaIds: ids('k', VOWELS_K),
      intro: [
        {
          kind: 'paragraph',
          text: 'O katakana tem os mesmos sons do hiragana, com traços mais retos e angulosos. Vários se parecem com o hiragana do mesmo som, como か e カ, ou き e キ, e os macetes mostram essas ligações.',
        },
        HOW_TO_PRACTISE,
      ],
    },
    {
      kind: 'kana',
      id: 'katakana-s-t',
      title: { 'pt-BR': 'Katakana: S e T', en: 'Katakana: S and T' },
      summary: { 'pt-BR': 'サ シ ス セ ソ · タ チ ツ テ ト', en: 'サ シ ス セ ソ · タ チ ツ テ ト' },
      kanaIds: ids('k', S_T),
      intro: [
        {
          kind: 'paragraph',
          text: 'Cuidado com シ (shi) e ツ (tsu): olhe onde ficam os pingos e para onde vai o traço longo. Em シ, os pingos ficam um embaixo do outro e o traço sobe. Em ツ, ficam lado a lado e o traço desce.',
        },
        HOW_TO_PRACTISE,
      ],
    },
    {
      kind: 'kana',
      id: 'katakana-2',
      title: { 'pt-BR': 'Katakana: N e H', en: 'Katakana: N and H' },
      summary: { 'pt-BR': 'ナ ニ ヌ ネ ノ · ハ ヒ フ ヘ ホ', en: 'ナ ニ ヌ ネ ノ · ハ ヒ フ ヘ ホ' },
      kanaIds: ids('k', N_H),
      intro: [
        {
          kind: 'paragraph',
          text: 'ヘ é quase igual ao へ do hiragana, então um já vem de graça. Cuidado com ヌ (nu) e ス (su): em ヌ, o segundo traço cruza o primeiro; em ス, ele só encosta e desce.',
        },
        HOW_TO_PRACTISE,
      ],
    },
    {
      kind: 'kana',
      id: 'katakana-m-y',
      title: { 'pt-BR': 'Katakana: M e Y', en: 'Katakana: M and Y' },
      summary: { 'pt-BR': 'マ ミ ム メ モ · ヤ ユ ヨ', en: 'マ ミ ム メ モ · ヤ ユ ヨ' },
      kanaIds: ids('k', M_Y),
      intro: [
        {
          kind: 'paragraph',
          text: 'モ e ヤ lembram も e や, do hiragana. Cuidado com ユ (yu) e コ (ko): em ユ, o traço de baixo é mais comprido e passa do canto.',
        },
        HOW_TO_PRACTISE,
      ],
    },
    {
      kind: 'kana',
      id: 'katakana-r-w-n',
      title: { 'pt-BR': 'Katakana: R, W e N', en: 'Katakana: R, W and N' },
      summary: { 'pt-BR': 'ラ リ ル レ ロ · ワ ヲ ン', en: 'ラ リ ル レ ロ · ワ ヲ ン' },
      kanaIds: ids('k', R_W_N),
      intro: [
        {
          kind: 'paragraph',
          text: 'O ン (n) se confunde muito com o ソ (so). Olhe a direção do traço longo: em ソ ele desce de cima, em ン ele sobe de baixo, como em シ. Já o ヲ quase nunca aparece: basta reconhecer.',
        },
        HOW_TO_PRACTISE,
      ],
    },
    {
      kind: 'kana',
      id: 'katakana-sinais',
      title: { 'pt-BR': 'Katakana: G, Z e D', en: 'Katakana: G, Z and D' },
      summary: { 'pt-BR': 'ガ ギ グ ゲ ゴ · ザ ジ ズ ゼ ゾ · ダ ヂ ヅ デ ド', en: 'ガ ギ グ ゲ ゴ · ザ ジ ズ ゼ ゾ · ダ ヂ ヅ デ ド' },
      kanaIds: ids('k', G_Z_D),
      intro: [
        {
          kind: 'paragraph',
          text: 'A regra é a do hiragana: ゛ deixa a consoante sonora (カ → ガ, サ → ザ, タ → ダ). O traço ー, que aparece nas palavras abaixo, só estica a vogal; ele volta no fim deste nível.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'ゲーム', romaji: 'geemu', translation: { 'pt-BR': 'jogo, videogame', en: 'game' } },
            { japanese: 'ギター', romaji: 'gitaa', translation: { 'pt-BR': 'violão, guitarra', en: 'guitar' } },
            { japanese: 'ドア', romaji: 'doa', translation: { 'pt-BR': 'porta', en: 'door' } },
            { japanese: 'デザート', romaji: 'dezaato', translation: { 'pt-BR': 'sobremesa', en: 'dessert' } },
          ],
        },
        HOW_TO_PRACTISE_BY_RULE,
      ],
    },
    {
      kind: 'kana',
      id: 'katakana-b-p',
      title: { 'pt-BR': 'Katakana: B e P', en: 'Katakana: B and P' },
      summary: { 'pt-BR': 'バ ビ ブ ベ ボ · パ ピ プ ペ ポ', en: 'バ ビ ブ ベ ボ · パ ピ プ ペ ポ' },
      kanaIds: ids('k', B_P),
      intro: [
        {
          kind: 'paragraph',
          text: 'De novo só a fileira do H: com ゛ ela vira B (ハ → バ), e com ゜ vira P (ハ → パ). Olhe bem o canto do kana: a diferença é pequena na tela.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'バス', romaji: 'basu', translation: { 'pt-BR': 'ônibus', en: 'bus' } },
            { japanese: 'バナナ', romaji: 'banana', translation: { 'pt-BR': 'banana', en: 'banana' } },
            { japanese: 'ピザ', romaji: 'piza', translation: { 'pt-BR': 'pizza', en: 'pizza' } },
            { japanese: 'スポーツ', romaji: 'supootsu', translation: { 'pt-BR': 'esporte', en: 'sport' } },
          ],
        },
        HOW_TO_PRACTISE_BY_RULE,
      ],
    },
    {
      kind: 'kana',
      id: 'katakana-combinacoes',
      title: { 'pt-BR': 'Katakana: キャ, シャ, チャ e ニャ', en: 'Katakana: キャ, シャ, チャ and ニャ' },
      summary: { 'pt-BR': 'キャ キュ キョ · シャ シュ ショ · チャ チュ チョ · ニャ ニュ ニョ', en: 'キャ キュ キョ · シャ シュ ショ · チャ チュ チョ · ニャ ニュ ニョ' },
      kanaIds: ids('k', COMBINED_K_TO_N),
      intro: [
        {
          kind: 'paragraph',
          text: 'Também igual ao hiragana: um ャ, ュ ou ョ pequeno se junta ao kana anterior numa sílaba só. Em palavras estrangeiras isso aparece o tempo todo.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'キャベツ', romaji: 'kyabetsu', translation: { 'pt-BR': 'repolho', en: 'cabbage' } },
            { japanese: 'シャツ', romaji: 'shatsu', translation: { 'pt-BR': 'camisa', en: 'shirt' } },
            { japanese: 'チョコレート', romaji: 'chokoreeto', translation: { 'pt-BR': 'chocolate', en: 'chocolate' } },
            { japanese: 'メニュー', romaji: 'menyuu', translation: { 'pt-BR': 'cardápio', en: 'menu' } },
          ],
        },
        HOW_TO_PRACTISE_BY_RULE,
      ],
    },
    {
      kind: 'kana',
      id: 'katakana-combinacoes-2',
      title: { 'pt-BR': 'Katakana: ヒャ, ミャ e リャ', en: 'Katakana: ヒャ, ミャ and リャ' },
      summary: { 'pt-BR': 'ヒャ ヒュ ヒョ · ミャ ミュ ミョ · リャ リュ リョ', en: 'ヒャ ヒュ ヒョ · ミャ ミュ ミョ · リャ リュ リョ' },
      kanaIds: ids('k', COMBINED_H_TO_R),
      intro: [
        {
          kind: 'paragraph',
          text: 'Destas nove, só ミュ e リュ aparecem bastante, quase sempre em palavras vindas do inglês. As outras são raras: basta reconhecer.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'ミュージカル', romaji: 'myuujikaru', translation: { 'pt-BR': 'musical', en: 'musical' } },
            { japanese: 'ボリューム', romaji: 'boryuumu', translation: { 'pt-BR': 'volume', en: 'volume' } },
            { japanese: 'リュック', romaji: 'ryukku', translation: { 'pt-BR': 'mochila', en: 'backpack' } },
          ],
        },
        HOW_TO_PRACTISE_BY_RULE,
      ],
    },
    {
      kind: 'kana',
      id: 'katakana-combinacoes-3',
      title: { 'pt-BR': 'Katakana: ギャ, ジャ, ビャ e ピャ', en: 'Katakana: ギャ, ジャ, ビャ and ピャ' },
      summary: { 'pt-BR': 'ギャ ギュ ギョ · ジャ ジュ ジョ · ビャ ビュ ビョ · ピャ ピュ ピョ', en: 'ギャ ギュ ギョ · ジャ ジュ ジョ · ビャ ビュ ビョ · ピャ ピュ ピョ' },
      kanaIds: ids('k', COMBINED_MARKED),
      intro: [
        {
          kind: 'paragraph',
          text: 'O último grupo: sinal e kana pequeno juntos. ジャ, ジュ e ジョ são os que você mais vai ler.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'ジャム', romaji: 'jamu', translation: { 'pt-BR': 'geleia', en: 'jam' } },
            { japanese: 'ジュース', romaji: 'juusu', translation: { 'pt-BR': 'suco', en: 'juice' } },
            { japanese: 'ジョギング', romaji: 'jogingu', translation: { 'pt-BR': 'corrida leve', en: 'jogging' } },
            { japanese: 'コンピューター', romaji: 'konpyuutaa', translation: { 'pt-BR': 'computador', en: 'computer' } },
          ],
        },
        HOW_TO_PRACTISE_BY_RULE,
      ],
    },
    {
      kind: 'lesson',
      id: 'katakana-palavras-de-fora',
      title: { 'pt-BR': 'Katakana: palavras de fora e o traço ー', en: 'Katakana: foreign words and the ー mark' },
      summary: {
        'pt-BR': 'Como o japonês adapta palavras estrangeiras, e as combinações que só o katakana tem.',
        en: 'How Japanese adapts foreign words, and the combinations only katakana has.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'O katakana escreve palavras que vieram de outras línguas, nomes estrangeiros e muitas onomatopeias. Como o japonês tem menos sons que o português, a palavra se adapta aos sons que existem.',
        },
        {
          kind: 'table',
          head: ['Regra', 'O que faz', 'Exemplo'],
          rows: [
            ['ー', 'alonga a vogal anterior', 'コーヒー (koohii, café) · ケーキ (keeki, bolo)'],
            ['ッ', 'uma pausa, como o っ', 'ベッド (beddo, cama) · ネット (netto, internet)'],
            ['vogal extra', 'consoante sozinha ganha uma vogal: quase sempre “u”, e “o” depois de t e d', 'テスト (tesuto, prova) · ベッド (beddo, cama)'],
          ],
        },
        {
          kind: 'paragraph',
          text: 'Para sons que o japonês não tinha, o katakana junta um kana a uma vogal pequena:',
        },
        {
          kind: 'table',
          head: ['Combinação', 'Som', 'Exemplo'],
          rows: [
            ['ファ フィ フェ フォ', 'fa fi fe fo', 'ファン (fan, fã) · フォーク (fooku, garfo)'],
            ['ティ ディ', 'ti di', 'パーティー (paatii, festa)'],
            ['ウィ ウェ ウォ', 'wi we wo', 'ウェブ (webu, web)'],
            ['シェ ジェ チェ', 'she je che', 'シェフ (shefu, chef)'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'ブラジル', romaji: 'burajiru', translation: { 'pt-BR': 'Brasil', en: 'Brazil' } },
            { japanese: 'テレビ', romaji: 'terebi', translation: { 'pt-BR': 'televisão', en: 'television' } },
            { japanese: 'アイスクリーム', romaji: 'aisukuriimu', translation: { 'pt-BR': 'sorvete', en: 'ice cream' } },
            { japanese: 'コンピューター', romaji: 'konpyuutaa', translation: { 'pt-BR': 'computador', en: 'computer' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Palavras que vieram do português',
          text: 'パン (pão), ボタン (botão) e カステラ (o bolo de “Castela”) chegaram ao Japão com comerciantes portugueses, no século XVI. たばこ (tabaco) veio na mesma época e virou tão japonesa que muitas vezes é escrita em hiragana.',
        },
      ],
      quiz: [
        {
          id: 'fora-q1',
          prompt: { 'pt-BR': 'Como se lê コーヒー?', en: 'How do you read コーヒー?' },
          japanese: 'コーヒー',
          options: [sameInEveryLocale('kohi'), sameInEveryLocale('koohi'), sameInEveryLocale('koohii'), sameInEveryLocale('kouhi')],
          answer: 2,
          explanation: 'Cada ー alonga a vogal anterior: コー é “koo” e ヒー é “hii”. Juntos, koohii.',
        },
        {
          id: 'fora-q2',
          prompt: { 'pt-BR': 'O que o ー faz em ケーキ?', en: 'What does ー do in ケーキ?' },
          japanese: 'ケーキ',
          options: [
            { 'pt-BR': 'Alonga a vogal anterior', en: 'It lengthens the vowel before it' },
            { 'pt-BR': 'Separa duas palavras', en: 'It separates two words' },
            { 'pt-BR': 'Marca uma pausa', en: 'It marks a pause' },
            { 'pt-BR': 'Transforma ケ em ゲ', en: 'It turns ケ into ゲ' },
          ],
          answer: 0,
          explanation: 'ー é a vogal longa do katakana: ケー é “kee”. A pausa é o ッ pequeno, e o ゛ é que transforma ケ em ゲ.',
        },
        {
          id: 'fora-q3',
          prompt: { 'pt-BR': 'Qual destas é a escrita de “Brasil”?', en: 'Which of these spells “Brazil”?' },
          options: [sameInEveryLocale('ブラジル'), sameInEveryLocale('ブラジール'), sameInEveryLocale('ブラシル'), sameInEveryLocale('プラジル')],
          answer: 0,
          explanation: 'ブラジル (burajiru): ブ com ゛ é “bu”, ジ é “ji”, e o “l” final vira ル. Com ゜, プ seria “pu”.',
        },
        {
          id: 'fora-q4',
          prompt: { 'pt-BR': 'De que língua veio パン (pão)?', en: 'Which language did パン (bread) come from?' },
          japanese: 'パン',
          options: [
            { 'pt-BR': 'inglês', en: 'English' },
            { 'pt-BR': 'português', en: 'Portuguese' },
            { 'pt-BR': 'francês', en: 'French' },
            { 'pt-BR': 'alemão', en: 'German' },
          ],
          answer: 1,
          explanation: 'パン veio do português “pão”, com os comerciantes portugueses do século XVI.',
        },
        {
          id: 'fora-q5',
          prompt: { 'pt-BR': 'Qual combinação escreve o som “fa”?', en: 'Which combination spells the sound “fa”?' },
          options: [sameInEveryLocale('ファ'), sameInEveryLocale('フア'), sameInEveryLocale('ハ'), sameInEveryLocale('ワ')],
          answer: 0,
          explanation: 'フ seguido de um ァ pequeno forma uma sílaba só, “fa”. Com ア grande, フア seriam duas batidas, “fu-a”.',
        },
        {
          id: 'fora-q6',
          prompt: { 'pt-BR': 'Como se lê テスト?', en: 'How do you read テスト?' },
          japanese: 'テスト',
          options: [sameInEveryLocale('tesuto'), sameInEveryLocale('testo'), sameInEveryLocale('tesu'), sameInEveryLocale('tesuta')],
          answer: 0,
          explanation: 'O “s” sozinho de test ganha um “u” e vira ス, e o “t” final ganha um “o” e vira ト: tesuto.',
        },
      ],
    },
  ],
};
