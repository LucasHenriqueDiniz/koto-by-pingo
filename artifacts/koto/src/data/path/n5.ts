import type { PathLevel } from '../../types/path';
// .ts extensions let the content check import this file under plain Node.
import { sameInEveryLocale as ja } from '../../strings/locale.ts';
import { cureDolly, nhk } from './furtherReading.ts';
import { arrival, bare, build, change, check, examples, hidden, line, mistake, part, pick, stop, text, tip, walk } from './write.ts';

/**
 * N5: the grammar of the first JLPT level, after level 1's particles. Examples are in normal
 * script; every example with kanji carries its kana reading. Text, tables and quizzes have no room for one, so they
 * stay in kana, at every level.
 */
export const n5: PathLevel = {
  id: 'n5',
  badge: 'N5',
  title: { 'pt-BR': 'JLPT N5', en: 'JLPT N5' },
  summary: {
    'pt-BR': 'A gramática do primeiro nível do JLPT: adjetivos, as formas dos verbos, pedidos, desejos, convites, motivos, contadores e comparações.',
    en: 'The grammar of the first JLPT level: adjectives, verb forms, requests, wishes, invitations, reasons, counters and comparisons.',
  },
  tools: [
    { href: '/vocabulario/jlpt/n5', label: { 'pt-BR': 'Estude o vocabulário do N5', en: 'Study the N5 vocabulary' } },
    { href: '/vocabulario/jlpt/n5/estudar', label: { 'pt-BR': 'Revisão espaçada do N5', en: 'N5 spaced review' } },
    { href: '/kanji/aprender', label: { 'pt-BR': 'Kanji N5 e N4', en: 'N5 and N4 kanji' } },
    { href: '/vocabulario', label: { 'pt-BR': 'Vocabulário', en: 'Vocabulary' } },
    { href: '/simulados/jlpt-n5-mini', label: { 'pt-BR': 'Simulado N5', en: 'N5 mock exam' } },
    { href: '/guias/jlpt-n5-como-funciona', label: { 'pt-BR': 'Como funciona o N5', en: 'How the N5 works' } },
  ],
  steps: [
    // ---------------------------------------------------------------- adjectives
    {
      kind: 'lesson',
      id: 'adjetivos-i',
      title: { 'pt-BR': 'Adjetivos em い', en: 'い-adjectives' },
      summary: {
        'pt-BR': 'Caro, não é caro, foi caro: os adjetivos que mudam de forma sozinhos.',
        en: 'Expensive, not expensive, was expensive: adjectives that change form on their own.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'Os adjetivos em い terminam em い: たかい (caro, alto), やすい (barato), おいしい (gostoso), おおきい (grande). Eles vêm direto antes do substantivo (たかい ほん, um livro caro) ou no fim da frase, com です.',
        },
        {
          kind: 'paragraph',
          text: 'O próprio adjetivo muda para negar e para ir ao passado; o です fica igual, só para deixar a frase educada.',
        },
        {
          kind: 'table',
          head: ['', 'presente', 'negativa', 'passado', 'passado negativo'],
          rows: [
            ['caro', 'たかいです', 'たかくないです', 'たかかったです', 'たかくなかったです'],
            ['bom (irregular)', 'いいです', 'よくないです', 'よかったです', 'よくなかったです'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'この 本は 高いです。', reading: 'この ほんは たかいです。', romaji: 'kono hon wa takai desu', translation: { 'pt-BR': 'Este livro é caro.', en: 'This book is expensive.' } },
            { japanese: '大きい 車です。', reading: 'おおきい くるまです。', romaji: 'ookii kuruma desu', translation: { 'pt-BR': 'É um carro grande.', en: 'It is a big car.' } },
            { japanese: 'この レストランは 高くないです。', reading: 'この レストランは たかくないです。', romaji: 'kono resutoran wa takaku nai desu', translation: { 'pt-BR': 'Este restaurante não é caro.', en: 'This restaurant is not expensive.' } },
            { japanese: 'えいがは おもしろかったです。', romaji: 'eiga wa omoshirokatta desu', translation: { 'pt-BR': 'O filme foi interessante.', en: 'The film was interesting.' } },
            { japanese: 'テストは よくなかったです。', romaji: 'tesuto wa yoku nakatta desu', translation: { 'pt-BR': 'A prova não foi boa.', en: 'The test did not go well.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Dois erros comuns',
          text: 'O passado é たかかったです, nunca たかいでした. E いい é irregular: as outras formas vêm de よい (よくない, よかった). Cuidado também com きれい e きらい: terminam em い, mas são adjetivos em な, da próxima lição.',
        },
      ],
      quiz: [
        {
          id: 'adj-i-q1',
          prompt: { 'pt-BR': 'Qual é a negativa de たかいです?', en: 'What is the negative of たかいです?' },
          options: [ja('たかくないです'), ja('たかいじゃないです'), ja('たかくです'), ja('たかいないです')],
          answer: 0,
          explanation: 'Nos adjetivos em い, o い vira く e entra ない: たかい → たかくない. じゃない é para substantivos e adjetivos em な.',
        },
        {
          id: 'adj-i-q2',
          prompt: { 'pt-BR': 'Qual é o passado de おもしろいです?', en: 'What is the past of おもしろいです?' },
          options: [ja('おもしろかったです'), ja('おもしろいでした'), ja('おもしろでした'), ja('おもしろくでした')],
          answer: 0,
          explanation: 'O い vira かった: おもしろかったです. おもしろいでした é um erro comum, e está errado.',
        },
        {
          id: 'adj-i-q3',
          prompt: { 'pt-BR': 'Qual é a negativa de いいです?', en: 'What is the negative of いいです?' },
          options: [ja('よくないです'), ja('いくないです'), ja('いいじゃないです'), ja('よいないです')],
          answer: 0,
          explanation: 'いい é irregular: as outras formas vêm de よい, então a negativa é よくないです.',
        },
        {
          id: 'adj-i-q4',
          prompt: { 'pt-BR': 'Complete: “Ontem fez frio.”', en: 'Fill in: “It was cold yesterday.”' },
          japanese: 'きのうは さむ＿＿です。',
          options: [ja('かった'), ja('いでした'), ja('くて'), ja('くない')],
          answer: 0,
          explanation: 'さむい no passado é さむかった. さむくない seria “não está frio”.',
        },
        {
          id: 'adj-i-q5',
          prompt: { 'pt-BR': 'Qual destes não é um adjetivo em い?', en: 'Which of these is not an い-adjective?' },
          options: [ja('きれい'), ja('たかい'), ja('おいしい'), ja('ちいさい')],
          answer: 0,
          explanation: 'きれい termina em い, mas é adjetivo em な: きれいな はな, きれいじゃないです.',
        },
        {
          id: 'adj-i-q6',
          prompt: { 'pt-BR': 'Como dizer “Este livro não é caro”?', en: 'How do you say “This book is not expensive”?' },
          options: [ja('この ほんは たかくないです。'), ja('この ほんは たかいです。'), ja('この ほんは たかかったです。'), ja('この ほんは たかくなかったです。')],
          answer: 0,
          explanation: 'たかくないです é a negativa do presente. たかくなかったです seria “não era caro”.',
        },
      ],
      furtherReading: [
        nhk(12, 'O adjetivo em い antes do substantivo: かわいい おまもり, um amuleto bonitinho.'),
        nhk(18, 'Contar como foi: たのしい vira たのしかった. A tabela também traz os adjetivos em な, da próxima lição.'),
      ],
    },
    {
      kind: 'lesson',
      id: 'adjetivos-na',
      title: { 'pt-BR': 'Adjetivos em な', en: 'な-adjectives' },
      summary: {
        'pt-BR': 'Silencioso, famoso, bonito: os adjetivos que se comportam como substantivos.',
        en: 'Quiet, famous, pretty: adjectives that behave like nouns.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'Os adjetivos em な, como しずか (silencioso), きれい (bonito, limpo), げんき (bem-disposto), ゆうめい (famoso), ひま (livre, desocupado) e すき (gostar), levam な antes de um substantivo: しずかな へや, um quarto silencioso. No fim da frase, vêm com です, sem な.',
        },
        {
          kind: 'paragraph',
          text: 'Eles não mudam de forma: quem muda é o です, exatamente como depois de um substantivo.',
        },
        {
          kind: 'table',
          head: ['', 'presente', 'negativa', 'passado', 'passado negativo'],
          rows: [
            ['comum', 'しずかです', 'しずかじゃないです', 'しずかでした', 'しずかじゃなかったです'],
            ['mais formal', 'しずかです', 'しずかでは ありません', 'しずかでした', 'しずかでは ありませんでした'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'この へやは しずかです。', romaji: 'kono heya wa shizuka desu', translation: { 'pt-BR': 'Este quarto é silencioso.', en: 'This room is quiet.' } },
            { japanese: 'しずかな へやです。', romaji: 'shizuka na heya desu', translation: { 'pt-BR': 'É um quarto silencioso.', en: 'It is a quiet room.' } },
            { japanese: 'この まちは ゆうめいじゃないです。', romaji: 'kono machi wa yuumei ja nai desu', translation: { 'pt-BR': 'Esta cidade não é famosa.', en: 'This town is not famous.' } },
            { japanese: 'きのうは ひまじゃなかったです。', romaji: 'kinou wa hima ja nakatta desu', translation: { 'pt-BR': 'Ontem eu não estava livre.', en: 'I was not free yesterday.' } },
            { japanese: 'げんきな 子どもです。', reading: 'げんきな こどもです。', romaji: 'genki na kodomo desu', translation: { 'pt-BR': 'É uma criança animada.', en: 'It is a lively child.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Como saber o tipo',
          text: 'Quase todo adjetivo que termina em い é do tipo い. As exceções do N5 são poucas e vale decorar: きれい, きらい, ゆうめい e しつれい são do tipo な.',
        },
      ],
      quiz: [
        {
          id: 'adj-na-q1',
          prompt: { 'pt-BR': 'Complete: “É um quarto silencioso.”', en: 'Fill in: “It is a quiet room.”' },
          japanese: '＿＿ へやです。',
          options: [ja('しずかな'), ja('しずか'), ja('しずかの'), ja('しずかい')],
          answer: 0,
          explanation: 'Antes de um substantivo, o adjetivo em な leva な: しずかな へや.',
        },
        {
          id: 'adj-na-q2',
          prompt: { 'pt-BR': 'Qual é a negativa de しずかです?', en: 'What is the negative of しずかです?' },
          options: [ja('しずかじゃないです'), ja('しずかくないです'), ja('しずかいないです'), ja('しずかません')],
          answer: 0,
          explanation: 'Quem muda é o です: しずかじゃないです. く + ない é só para adjetivos em い.',
        },
        {
          id: 'adj-na-q3',
          prompt: { 'pt-BR': 'Qual é o passado de ひまです?', en: 'What is the past of ひまです?' },
          options: [ja('ひまでした'), ja('ひまかったです'), ja('ひまだったでした'), ja('ひまいでした')],
          answer: 0,
          explanation: 'です vira でした: ひまでした. かった é o passado dos adjetivos em い.',
        },
        {
          id: 'adj-na-q4',
          prompt: { 'pt-BR': 'De que tipo é きれい?', en: 'What type is きれい?' },
          options: [
            { 'pt-BR': 'adjetivo em な', en: 'な-adjective' },
            { 'pt-BR': 'adjetivo em い', en: 'い-adjective' },
            { 'pt-BR': 'verbo', en: 'verb' },
          ],
          answer: 0,
          explanation: 'きれい termina em い, mas é do tipo な: きれいな はな, きれいじゃないです.',
        },
        {
          id: 'adj-na-q5',
          prompt: { 'pt-BR': 'Como dizer “Esta cidade não é famosa”?', en: 'How do you say “This town is not famous”?' },
          options: [ja('この まちは ゆうめいじゃないです。'), ja('この まちは ゆうめいくないです。'), ja('この まちは ゆうめいでした。'), ja('この まちは ゆうめいな まちです。')],
          answer: 0,
          explanation: 'ゆうめい é do tipo な, então a negativa é ゆうめいじゃないです.',
        },
        {
          id: 'adj-na-q6',
          prompt: { 'pt-BR': 'Complete: “É uma criança animada.”', en: 'Fill in: “It is a lively child.”' },
          japanese: 'げんき＿＿ こどもです。',
          options: [ja('な'), ja('の'), ja('い'), ja('です')],
          answer: 0,
          explanation: 'げんき é adjetivo em な; antes do substantivo, leva な.',
        },
      ],
      furtherReading: [
        nhk(16, 'O な antes do substantivo: ゆうめいな おんせん, uma terma famosa.'),
        cureDolly(6, 'Por que esses adjetivos levam な. Para ela, eles são um tipo de substantivo; aqui, chamamos de adjetivos.'),
      ],
    },
    // ---------------------------------------------------------------- verb forms
    {
      kind: 'lesson',
      id: 'grupos-de-verbos',
      title: { 'pt-BR': 'Os três grupos de verbos', en: 'The three verb groups' },
      summary: {
        'pt-BR': 'A forma do dicionário e o ます: たべる e たべます, のむ e のみます.',
        en: 'The dictionary form and ます: たべる and たべます, のむ and のみます.',
      },
      blocks: [
        text('Até aqui você só usou verbos com ます. Mas no dicionário, e entre amigos, o verbo aparece de outro jeito.'),
        examples(
          line('あした 学校に 行きます。', 'ashita gakkou ni ikimasu', ['Amanhã vou à escola. (educado)', 'I am going to school tomorrow. (polite)'], 'あした がっこうに いきます。'),
          line('あした 学校に 行く。', 'ashita gakkou ni iku', ['Amanhã vou à escola. (entre amigos)', 'I’m going to school tomorrow. (casual)'], 'あした がっこうに いく。'),
        ),
        text('As placas são as mesmas. Só a chegada muda de roupa.'),
        part('Grupo 2: só troca o fim'),
        text('A forma do dicionário termina sempre com som de “u”. Nestes verbos ela termina em る, e o る sai inteiro.'),
        change(['たべる', 'たべます', 'comer'], ['みる', 'みます', 'ver'], ['おきる', 'おきます', 'acordar']),
        text('Antes do る vem um som de “i” ou de “e”: みる, たべる.'),
        check(pick('grupos-c1', ['ねる é dormir, do grupo 2. Como fica com ます?', 'ねる is to sleep, in group 2. What is it with ます?'], ['ねます', 'ねります', 'ねるます'], 'Sai o る, entra ます.', { spoken: { japanese: 'ねます' } })),
        part('Grupo 1: o som “u” vira “i”'),
        change(['のむ', 'のみます', 'mu vira mi: beber'], ['かく', 'かきます', 'ku vira ki: escrever'], ['まつ', 'まちます', 'tsu vira chi: esperar'], ['かう', 'かいます', 'u vira i: comprar']),
        text('Este é o grupo grande: é onde está a maioria dos verbos.'),
        check(pick('grupos-c2', ['よむ é ler, do grupo 1. Como fica com ます?', 'よむ is to read, in group 1. What is it with ます?'], ['よみます', 'よます', 'よむます'], 'mu vira mi, e entra ます.', { spoken: { japanese: 'よみます' } })),
        part('Os dois diferentes, e os que enganam'),
        change(['する', 'します', 'fazer'], ['くる', 'きます', 'vir']),
        text('Alguns verbos parecem do grupo 2, mas são do 1. Decore os mais comuns: かえる (voltar), はいる (entrar), はしる (correr), しる (saber) e きる (cortar).'),
        change(['かえる', 'かえります', 'ru vira ri: voltar']),
        examples(line('七時に うちに かえる。', 'shichiji ni uchi ni kaeru', ['Volto para casa às sete. (entre amigos)', 'I go home at seven. (casual)'], 'しちじに うちに かえる。')),
        tip('Mesmo som, grupos diferentes', 'きる é “vestir” (grupo 2, きます) e também “cortar” (grupo 1, きります). O kanji e a conversa desfazem a dúvida.'),
      ],
      quiz: [
        pick('grupos-q1', ['Qual é a forma em ます de のむ?', 'What is the ます form of のむ?'], ['のみます', 'のむます', 'のめます', 'のまます'], 'Grupo 1: o “mu” vira “mi” e entra ます.', { spoken: { japanese: 'のみます' } }),
        pick('grupos-q2', ['Qual é a forma em ます de たべる?', 'What is the ます form of たべる?'], ['たべます', 'たべります', 'たびます', 'たべるます'], 'Grupo 2: tira o る e entra ます.', { spoken: { japanese: 'たべます' } }),
        pick('grupos-q3', ['Qual é a forma em ます de かえる (voltar)?', 'What is the ます form of かえる (to go back)?'], ['かえります', 'かえます', 'かえるます', 'かいります'], 'かえる (voltar) parece do grupo 2, mas é do 1: “ru” vira “ri”.', { spoken: { japanese: 'かえります' } }),
        pick('grupos-q4', ['Qual é a forma em ます de くる?', 'What is the ます form of くる?'], ['きます', 'くります', 'くます', 'こます'], 'くる é irregular: きます.', { spoken: { japanese: 'きます' } }),
        pick('grupos-q6', ['Qual é a forma do dicionário de かきます?', 'What is the dictionary form of かきます?'], ['かく', 'かきる', 'かける', 'かきう'], 'O “ki” volta a ser “ku”: かく (escrever), grupo 1.', { spoken: { japanese: 'かく' } }),
        build('grupos-q7', ['Diga a um amigo: “Amanhã vou à escola.”', 'Tell a friend: “I’m going to school tomorrow.”'], ['あした', 'がっこうに', 'いく。'], ['いくます。', 'がっこうを'], 'Entre amigos, a chegada é a forma do dicionário: いく.', { spoken: { japanese: 'あした 学校に 行く。', reading: 'あした がっこうに いく。' }, also: [['がっこうに', 'あした', 'いく。']] }),
      ],
      furtherReading: [
        nhk(4, 'Na página, o texto “Grupos de verbos e conjugação” passa pelos três grupos e pela forma em ます.'),
        cureDolly(5, 'Como reconhecer os três grupos, na primeira parte. O resto é a forma て, daqui a duas lições.'),
      ],
    },
    {
      kind: 'lesson',
      id: 'forma-nai',
      title: { 'pt-BR': 'A forma ない: “não” na fala informal', en: 'The ない form: “not” in casual speech' },
      summary: {
        'pt-BR': 'Não como, não vou, não tenho: a negativa sem ます.',
        en: 'I don’t eat, I’m not going, I don’t have: the negative without ます.',
      },
      blocks: [
        text('Com um professor, você diz のみません. Com um amigo, isso soa distante. Entre amigos, o “não” é ない.'),
        examples(
          line('コーヒー、飲む？', 'koohii, nomu?', ['Quer café?', 'Want some coffee?'], 'コーヒー、のむ？'),
          line('ううん、飲まない。', 'uun, nomanai', ['Não, não vou querer.', 'No, I’m good.'], 'ううん、のまない。'),
        ),
        text('ううん é o “não” da conversa, no lugar de いいえ. A pergunta não precisa de か: basta subir a voz no fim.'),
        part('Só a chegada muda'),
        text('“Como carne” é にくを たべる. Para dizer “não”, as placas ficam no lugar, e o “não” entra na chegada.'),
        walk(
          line('肉を 食べない。', 'niku o tabenai', ['Não como carne.', 'I don’t eat meat.'], 'にくを たべない。'),
          hidden('わたしは', 'は', '(eu)', 'O assunto some, como você já viu.'),
          stop('object', 'を', 'o que se come', 'にくを', 'carne', 'を continua marcando a carne.'),
          arrival('たべない', 'não como', 'たべる: como. たべない: não como.'),
        ),
        text('Agora, como fazer essa chegada com cada verbo. São três casos.'),
        part('Os fáceis: troque る por ない'),
        text('São os verbos do grupo 2, como comer e ver.'),
        change(['たべる', 'たべない', 'comer, não comer'], ['みる', 'みない', 'ver, não ver']),
        text('Cuidado com かえる (voltar): parece deste grupo, mas é do grupo 1. Fica かえらない.'),
        check(pick('nai-c1', ['おきる é acordar. Como fica “não acordo”?', 'おきる is to wake up. How do you say “I don’t wake up”?'], ['おきない', 'おきらない', 'おかない'], 'Sai o る, entra ない.', { spoken: { japanese: 'おきない' } })),
        part('Os outros: o som “u” vira “a”'),
        text('São os verbos do grupo 1. Só a última letra muda, e ない vem depois.'),
        change(['のむ', 'のまない', 'mu vira ma: não beber'], ['いく', 'いかない', 'ku vira ka: não ir'], ['まつ', 'またない', 'tsu vira ta: não esperar']),
        text('Um detalhe: quando o verbo termina em う, ele vira わ.'),
        change(['かう', 'かわない', 'u vira wa: não comprar']),
        check(pick('nai-c2', ['よむ é ler. Como fica “não leio”?', 'よむ is to read. How do you say “I don’t read”?'], ['よまない', 'よみない', 'よむない'], 'mu vira ma, e entra ない.', { spoken: { japanese: 'よまない' } })),
        part('Três para decorar'),
        change(['する', 'しない', 'fazer, não fazer'], ['くる', 'こない', 'vir, não vir'], ['ある', 'ない', 'ter ou haver, não ter']),
        examples(
          line('お金が ない。', 'okane ga nai', ['Não tenho dinheiro.', 'I have no money.'], 'おかねが ない。'),
          line('あの 人は 来ない。', 'ano hito wa konai', ['Aquela pessoa não vem.', 'That person isn’t coming.'], 'あの ひとは こない。'),
        ),
        mistake('Dizer あらない. Com ある, a chegada é só ない.'),
      ],
      quiz: [
        pick('nai-q1', ['Qual é a forma ない de のむ?', 'What is the ない form of のむ?'], ['のまない', 'のみない', 'のむない', 'のめない'], 'Grupo 1: o “mu” vira “ma” e entra ない.', { spoken: { japanese: 'のまない' } }),
        pick('nai-q3', ['Qual é a forma ない de かう (comprar)?', 'What is the ない form of かう (to buy)?'], ['かわない', 'かあない', 'かいない', 'かうない'], 'Nos verbos terminados em う, o う vira わ.', { spoken: { japanese: 'かわない' } }),
        pick('nai-q4', ['Qual é a forma ない de する?', 'What is the ない form of する?'], ['しない', 'すない', 'さない', 'せない'], 'する é irregular: しない.', { spoken: { japanese: 'しない' } }),
        pick('nai-q5', ['Qual é a forma ない de ある?', 'What is the ない form of ある?'], ['ない', 'あらない', 'あない', 'ありない'], 'A negativa de ある é só ない.', { spoken: { japanese: 'ない' } }),
        build('nai-q7', ['Um amigo pergunta: あした、がっこうに いく？ Responda: “Não, não vou.”', 'A friend asks: あした、がっこうに いく？ Answer: “No, I’m not going.”'], ['ううん、', 'いかない。'], ['いきない。', 'はい、'], 'ku vira ka: いかない. ううん é o “não” entre amigos.', { spoken: { japanese: 'ううん、行かない。', reading: 'ううん、いかない。' } }),
        build('nai-q8', ['Diga a um amigo: “Hoje não vou ver o filme.”', 'Tell a friend: “I’m not watching the movie today.”'], ['きょうは', 'えいがを', 'みない。'], ['みらない。', 'えいがで'], 'みる é do grupo 2: sai o る, entra ない.', { spoken: { japanese: 'きょうは 映画を 見ない。', reading: 'きょうは えいがを みない。' }, also: [['えいがを', 'きょうは', 'みない。']] }),
      ],
      furtherReading: [
        nhk(20, 'A forma ない num pedido: いれないで ください, “não coloque, por favor”.'),
        cureDolly(7, 'Como o ない se encaixa em cada verbo, e por que ele muda como um adjetivo.'),
      ],
    },
    {
      kind: 'lesson',
      id: 'forma-te',
      title: { 'pt-BR': 'A forma て e o pedido com てください', en: 'The て form and requests with てください' },
      summary: {
        'pt-BR': 'Espere, por favor; escreva aqui; fale devagar.',
        en: 'Please wait; write here; speak slowly.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'A forma て é a mais útil do japonês: ela liga frases, faz pedidos e forma o ています da próxima lição. No grupo 2 é fácil: tira o る e entra て. No grupo 1, o final depende da última sílaba.',
        },
        {
          kind: 'table',
          head: ['Termina em', 'Vira', 'Exemplos'],
          rows: [
            ['う, つ, る (grupo 1)', 'って', 'かう → かって · まつ → まって · かえる → かえって'],
            ['む, ぶ, ぬ', 'んで', 'のむ → のんで · あそぶ → あそんで · しぬ → しんで'],
            ['く', 'いて', 'かく → かいて (exceção: いく → いって)'],
            ['ぐ', 'いで', 'およぐ → およいで'],
            ['す', 'して', 'はなす → はなして'],
            ['grupo 2', 'tira る, entra て', 'たべる → たべて · みる → みて'],
            ['irregulares', 'decore', 'する → して · くる → きて'],
          ],
        },
        {
          kind: 'paragraph',
          text: 'Com ください depois, a forma て vira um pedido educado: “faça, por favor”.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'ちょっと まってください。', romaji: 'chotto matte kudasai', translation: { 'pt-BR': 'Espere um pouco, por favor.', en: 'Please wait a moment.' } },
            { japanese: 'ここに 名前を 書いてください。', reading: 'ここに なまえを かいてください。', romaji: 'koko ni namae o kaite kudasai', translation: { 'pt-BR': 'Escreva seu nome aqui, por favor.', en: 'Please write your name here.' } },
            { japanese: 'もう一度 言ってください。', reading: 'もういちど いってください。', romaji: 'mou ichido itte kudasai', translation: { 'pt-BR': 'Repita, por favor.', en: 'Please say it again.' } },
            { japanese: 'ゆっくり 話してください。', reading: 'ゆっくり はなしてください。', romaji: 'yukkuri hanashite kudasai', translation: { 'pt-BR': 'Fale devagar, por favor.', en: 'Please speak slowly.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Uma música ajuda',
          text: 'Muita gente decora a tabela cantando os finais em ordem: う・つ・る → って, む・ぶ・ぬ → んで, く → いて, ぐ → いで, す → して. Vale repetir em voz alta até sair sem pensar.',
        },
      ],
      quiz: [
        {
          id: 'te-q1',
          prompt: { 'pt-BR': 'Qual é a forma て de まつ?', en: 'What is the て form of まつ?' },
          options: [ja('まって'), ja('まちて'), ja('まつて'), ja('まんで')],
          answer: 0,
          explanation: 'Verbos em つ viram って: まって.',
        },
        {
          id: 'te-q2',
          prompt: { 'pt-BR': 'Qual é a forma て de のむ?', en: 'What is the て form of のむ?' },
          options: [ja('のんで'), ja('のみて'), ja('のって'), ja('のいで')],
          answer: 0,
          explanation: 'Verbos em む viram んで: のんで.',
        },
        {
          id: 'te-q3',
          prompt: { 'pt-BR': 'Qual é a forma て de かく?', en: 'What is the て form of かく?' },
          options: [ja('かいて'), ja('かって'), ja('かきて'), ja('かんで')],
          answer: 0,
          explanation: 'Verbos em く viram いて: かいて.',
        },
        {
          id: 'te-q4',
          prompt: { 'pt-BR': 'Qual é a forma て de いく?', en: 'What is the て form of いく?' },
          options: [ja('いって'), ja('いいて'), ja('いきて'), ja('いんで')],
          answer: 0,
          explanation: 'いく é a exceção dos verbos em く: いって, não いいて.',
        },
        {
          id: 'te-q5',
          prompt: { 'pt-BR': 'Como pedir “Fale devagar, por favor”?', en: 'How do you ask “Please speak slowly”?' },
          options: [ja('ゆっくり はなしてください。'), ja('ゆっくり はなすください。'), ja('ゆっくり はなしください。'), ja('ゆっくり はなしたください。')],
          answer: 0,
          explanation: 'ください vem depois da forma て: はなす → はなして → はなしてください.',
        },
        {
          id: 'te-q6',
          prompt: { 'pt-BR': 'Qual é a forma て de たべる?', en: 'What is the て form of たべる?' },
          options: [ja('たべて'), ja('たべって'), ja('たべんで'), ja('たべいて')],
          answer: 0,
          explanation: 'Grupo 2: tira o る e entra て.',
        },
      ],
      furtherReading: [
        nhk(7, 'Pedir que alguém fale devagar, com てください, e a regra de cada final.'),
        cureDolly(5, 'Um jeito de guardar os finais da forma て, na segunda parte do vídeo.'),
      ],
    },
    {
      kind: 'lesson',
      id: 'te-imasu',
      title: { 'pt-BR': 'ています: o que está acontecendo, e estados', en: 'ています: what is happening, and states' },
      summary: {
        'pt-BR': 'Estou comendo, está chovendo, moro em Tóquio, sou casado.',
        en: 'I am eating, it is raining, I live in Tokyo, I am married.',
      },
      blocks: [
        text('います você já conhece: é “estar”. Junte com a forma て, e a frase diz como as coisas estão.'),
        part('Está acontecendo agora'),
        walk(
          line('今 ごはんを 食べています。', 'ima gohan o tabete imasu', ['Agora estou comendo.', 'I am eating now.'], 'いま ごはんを たべています。'),
          bare('quando', 'いま', 'agora', 'いま fica sem placa.'),
          stop('object', 'を', 'o que se come', 'ごはんを', 'comida', 'A comida continua com を.'),
          arrival('たべています', 'estou comendo', 'たべて e います: “comendo, estou”.'),
        ),
        examples(line('雨が ふっています。', 'ame ga futte imasu', ['Está chovendo.', 'It is raining.'], 'あめが ふっています。')),
        mistake('Usar たべます para “estou comendo”. たべます é o hábito ou o futuro: “como” ou “vou comer”.'),
        check(pick('teimasu-c1', ['よんで vem de よむ (ler). Como se diz “Estou lendo um livro”?', 'よんで comes from よむ (to read). How do you say “I am reading a book”?'], ['ほんを よんでいます。', 'ほんを よみます。', 'ほんを よんでください。'], 'Ler agora: よんで e います.', { spoken: { japanese: '本を 読んでいます。', reading: 'ほんを よんでいます。' } })),
        part('Mudou, e ficou assim'),
        text('Com verbos de mudança, ています mostra o resultado. Em português fazemos igual: “ele morreu” é a mudança, e “ele está morto” é como ficou.'),
        walk(
          line('私は 結婚しています。', 'watashi wa kekkon shite imasu', ['Sou casado(a).', 'I am married.'], 'わたしは けっこんしています。'),
          stop('topic', 'は', 'assunto', 'わたしは', 'eu', 'Falando de mim.'),
          arrival('けっこんしています', 'sou casado', 'けっこんする é casar, a mudança. けっこんしています é como ficou.'),
        ),
        examples(
          line('とうきょうに すんでいます。', 'Toukyou ni sunde imasu', ['Moro em Tóquio.', 'I live in Tokyo.']),
          line('あの 人を 知っています。', 'ano hito o shitte imasu', ['Conheço aquela pessoa.', 'I know that person.'], 'あの ひとを しっています。'),
        ),
        text('Morar é estar num lugar, e não fazer algo nele. Por isso a cidade leva に, como com います.'),
        check(pick('teimasu-c2', ['O que significa けっこんしています?', 'What does けっこんしています mean?'], [['Sou casado.', 'I am married.'], ['Vou me casar.', 'I am going to get married.'], ['Estou no meio do casamento.', 'I am in the middle of my wedding.']], 'É o estado que ficou depois da mudança.')),
        tip('“Não sei” é diferente', '“Sei” ou “conheço” é しっています, mas “não sei” é しりません, sem ています. Isso cai muito em prova.'),
      ],
      quiz: [
        pick('teimasu-q1', ['Como dizer “Agora estou lendo um livro”?', 'How do you say “I am reading a book now”?'], ['いま ほんを よんでいます。', 'いま ほんを よみます。', 'いま ほんを よんでください。', 'いま ほんを よみました。'], 'O que acontece agora é a forma て com います.'),
        pick('teimasu-q2', ['O que significa?', 'What does it mean?'], [['Moro em Tóquio.', 'I live in Tokyo.'], ['Vou morar em Tóquio.', 'I am going to live in Tokyo.'], ['Morei em Tóquio.', 'I lived in Tokyo.'], ['Estou indo para Tóquio.', 'I am on my way to Tokyo.']], 'すむ é “passar a morar”. すんでいます é como ficou: moro.', { japanese: 'とうきょうに すんでいます。', spoken: { japanese: 'とうきょうに すんでいます。' } }),
        pick('teimasu-q3', ['Qual é a negativa usual de しっています?', 'What is the usual negative of しっています?'], ['しりません', 'しっていません', 'しるません', 'しりていません'], '“Não sei” ou “não conheço” é しりません. しっていません existe, mas quase ninguém fala assim.', { spoken: { japanese: 'しりません。' } }),
        pick('teimasu-q4', ['Complete: “Está chovendo.”', 'Fill in: “It is raining.”'], ['ふっています', 'ふります', 'ふってください', 'ふりました'], 'ふります seria “chove” ou “vai chover”.', { japanese: 'あめが ＿＿。', spoken: { japanese: '雨が ふっています。', reading: 'あめが ふっています。' } }),
        pick('teimasu-q5', ['O que significa?', 'What does it mean?'], [['Conheço aquela pessoa.', 'I know that person.'], ['Vou conhecer aquela pessoa.', 'I am going to meet that person.'], ['Não conheço aquela pessoa.', 'I don’t know that person.'], ['Aquela pessoa me conhece.', 'That person knows me.']], 'しる é “ficar sabendo”. しっています é como ficou: conheço.', { japanese: 'あの ひとを しっています。', spoken: { japanese: 'あの 人を 知っています。', reading: 'あの ひとを しっています。' } }),
        build('teimasu-q6', ['Diga: “Agora estou comendo.”', 'Say: “I am eating now.”'], ['いま', 'ごはんを', 'たべています。'], ['たべます。', 'ごはんに'], 'たべて e います: está acontecendo.', { spoken: { japanese: '今 ごはんを 食べています。', reading: 'いま ごはんを たべています。' }, also: [['ごはんを', 'いま', 'たべています。'], ['ごはんを', 'たべています。']] }),
      ],
      furtherReading: [
        nhk(17, 'Contar o que você está fazendo: にほんを りょこうしています, “estou viajando pelo Japão”.'),
        cureDolly(4, 'Por que o presente simples não serve para o que acontece agora, e como ている resolve.'),
      ],
    },
    {
      kind: 'lesson',
      id: 'forma-ta',
      title: { 'pt-BR': 'A forma た: o passado informal', en: 'The た form: the casual past' },
      summary: {
        'pt-BR': 'Vi, comi, fui: igual à forma て, trocando て por た.',
        en: 'I saw, I ate, I went: like the て form, with た for て.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'O passado informal se forma exatamente como a forma て, trocando て por た e で por だ. Quem sabe a forma て já sabe a forma た.',
        },
        {
          kind: 'table',
          head: ['Dicionário', 'Forma て', 'Forma た'],
          rows: [
            ['たべる', 'たべて', 'たべた'],
            ['のむ', 'のんで', 'のんだ'],
            ['かく', 'かいて', 'かいた'],
            ['いく', 'いって', 'いった'],
            ['はなす', 'はなして', 'はなした'],
            ['する / くる', 'して / きて', 'した / きた'],
          ],
        },
        {
          kind: 'paragraph',
          text: 'O passado negativo informal vem da forma ない: o ない vira なかった, como um adjetivo em い. たべない → たべなかった (não comi).',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'きのう えいがを 見た。', reading: 'きのう えいがを みた。', romaji: 'kinou eiga o mita', translation: { 'pt-BR': 'Ontem vi um filme.', en: 'I watched a film yesterday.' } },
            { japanese: '友だちと 話した。', reading: 'ともだちと はなした。', romaji: 'tomodachi to hanashita', translation: { 'pt-BR': 'Conversei com um amigo.', en: 'I talked with a friend.' } },
            { japanese: '何も 食べなかった。', reading: 'なにも たべなかった。', romaji: 'nani mo tabenakatta', translation: { 'pt-BR': 'Não comi nada.', en: 'I didn’t eat anything.' } },
          ],
        },
      ],
      quiz: [
        {
          id: 'ta-q1',
          prompt: { 'pt-BR': 'Qual é a forma た de のむ?', en: 'What is the た form of のむ?' },
          options: [ja('のんだ'), ja('のみた'), ja('のった'), ja('のむた')],
          answer: 0,
          explanation: 'のむ → のんで, então のんだ.',
        },
        {
          id: 'ta-q2',
          prompt: { 'pt-BR': 'Qual é a forma た de いく?', en: 'What is the た form of いく?' },
          options: [ja('いった'), ja('いいた'), ja('いきた'), ja('いんだ')],
          answer: 0,
          explanation: 'いく → いって (a exceção), então いった.',
        },
        {
          id: 'ta-q3',
          prompt: { 'pt-BR': 'Qual é a forma た de くる?', en: 'What is the た form of くる?' },
          options: [ja('きた'), ja('くった'), ja('こた'), ja('くた')],
          answer: 0,
          explanation: 'くる → きて, então きた.',
        },
        {
          id: 'ta-q4',
          prompt: { 'pt-BR': 'Qual é o passado negativo informal de たべる?', en: 'What is the casual negative past of たべる?' },
          options: [ja('たべなかった'), ja('たべないた'), ja('たべなくた'), ja('たべませんだ')],
          answer: 0,
          explanation: 'たべない → o ない vira なかった: たべなかった.',
        },
        {
          id: 'ta-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'きのう えいがを みた。',
          options: [
            { 'pt-BR': 'Ontem vi um filme.', en: 'I watched a film yesterday.' },
            { 'pt-BR': 'Amanhã vou ver um filme.', en: 'I will watch a film tomorrow.' },
            { 'pt-BR': 'Ontem não vi um filme.', en: 'I didn’t watch a film yesterday.' },
            { 'pt-BR': 'Estou vendo um filme.', en: 'I am watching a film.' },
          ],
          answer: 0,
          explanation: 'みた é o passado informal de みる: vi.',
        },
      ],
      furtherReading: [
        nhk(34, 'A forma た em uso: よんだ ことが あります, “já li”. Esse uso é um passo a mais.'),
      ],
    },
    // ---------------------------------------------------------------- wishes, invitations, reasons
    {
      kind: 'lesson',
      id: 'querer-tai',
      title: { 'pt-BR': 'たい: querer fazer', en: 'たい: wanting to do' },
      summary: {
        'pt-BR': 'Quero ir ao Japão; hoje não quero fazer nada.',
        en: 'I want to go to Japan; today I don’t want to do anything.',
      },
      blocks: [
        text('No fim desta aula você diz o que quer fazer.'),
        examples(
          line('何を 飲みたいですか。', 'nani o nomitai desu ka', ['O que você quer beber?', 'What do you want to drink?'], 'なにを のみたいですか。'),
          line('水が 飲みたいです。', 'mizu ga nomitai desu', ['Quero beber água.', 'I want to drink water.'], 'みずが のみたいです。'),
        ),
        part('Troque ます por たい'),
        change(['いきます', 'いきたい', 'vou, quero ir'], ['たべます', 'たべたい', 'como, quero comer'], ['します', 'したい', 'faço, quero fazer']),
        walk(
          line('日本に 行きたいです。', 'Nihon ni ikitai desu', ['Quero ir ao Japão.', 'I want to go to Japan.'], 'にほんに いきたいです。'),
          hidden('わたしは', 'は', '(eu)', 'O desejo é de quem fala. Por isso o “eu” quase sempre some.'),
          stop('place', 'に', 'para onde', 'にほんに', 'Japão', 'O destino leva に, como sempre.'),
          arrival('いきたいです', 'quero ir', 'O querer entra na própria chegada. です deixa educado.'),
        ),
        check(pick('tai-c1', ['みます é ver. Como fica “quero ver”?', 'みます is to see. How do you say “want to see”?'], ['みたい', 'みるたい', 'みますたい'], 'Sai ます, entra たい.', { spoken: { japanese: 'みたい' } })),
        part('たい muda como um adjetivo'),
        text('Termina em い, e muda como たかい (caro): “não” é くない, e o passado é かった.'),
        change(['いきたい', 'いきたくない', 'quero ir, não quero ir'], ['いきたい', 'いきたかった', 'quero ir, queria ir']),
        examples(line('きょうは 何も したくないです。', 'kyou wa nani mo shitaku nai desu', ['Hoje não quero fazer nada.', 'I don’t want to do anything today.'], 'きょうは なにも したくないです。')),
        check(pick('tai-c2', ['Como fica “não quero comer”?', 'How do you say “I don’t want to eat”?'], ['たべたくないです', 'たべたいじゃないです', 'たべないたいです'], 'たい vira たくない, como たかい vira たかくない.', { spoken: { japanese: 'たべたくないです。' } })),
        part('が ou を?'),
        text('Com たい, as duas estão certas. Em すしを たべたい, você pensa na ação de comer. Em すしが たべたい, o sushi é que dá vontade.'),
        examples(line('すしが 食べたいです。', 'sushi ga tabetai desu', ['Quero comer sushi.', 'I want to eat sushi.'], 'すしが たべたいです。')),
        mistake('Usar たい para contar o que outra pessoa quer. Você só sabe da sua vontade, ou pergunta a de quem está ouvindo. Para os outros há outra forma, que vem mais adiante.'),
      ],
      quiz: [
        pick('tai-q1', ['Como dizer “Quero ir ao Japão”?', 'How do you say “I want to go to Japan”?'], ['にほんに いきたいです。', 'にほんに いくたいです。', 'にほんに いったいです。', 'にほんに いきたです。'], 'たい se junta ao verbo sem o ます.', { spoken: { japanese: '日本に 行きたいです。', reading: 'にほんに いきたいです。' } }),
        pick('tai-q2', ['Qual é a negativa de たべたいです?', 'What is the negative of たべたいです?'], ['たべたくないです', 'たべたいじゃないです', 'たべないたいです', 'たべたいません'], 'たい muda como adjetivo em い: たくない.'),
        pick('tai-q3', ['Qual é o passado de みたいです (quero ver)?', 'What is the past of みたいです (want to see)?'], ['みたかったです', 'みたいでした', 'みたでした', 'みたいかったです'], 'Como um adjetivo em い: たい vira たかった.', { spoken: { japanese: 'みたかったです。' } }),
        pick('tai-q5', ['O que significa?', 'What does it mean?'], [['O que você quer beber?', 'What do you want to drink?'], ['O que você bebeu?', 'What did you drink?'], ['O que você está bebendo?', 'What are you drinking?'], ['Você quer beber?', 'Do you want to drink?']], 'なにを é “o quê”, のみたい é “quer beber”, e か faz a pergunta.', { japanese: 'なにを のみたいですか。', spoken: { japanese: '何を 飲みたいですか。', reading: 'なにを のみたいですか。' } }),
        build('tai-q6', ['Diga: “Hoje não quero fazer nada.”', 'Say: “I don’t want to do anything today.”'], ['きょうは', 'なにも', 'したくないです。'], ['したいです。', 'しないたいです。'], 'なにも com “não” é “nada”, e したい vira したくない.', { spoken: { japanese: 'きょうは 何も したくないです。', reading: 'きょうは なにも したくないです。' }, also: [['なにも', 'したくないです。']] }),
        build('tai-q7', ['Diga: “Quero beber água.”', 'Say: “I want to drink water.”'], ['みずが', 'のみたいです。'], ['のむたいです。', 'みずに'], 'のみます sem ます, mais たい. みずを também estaria certo.', { spoken: { japanese: '水が 飲みたいです。', reading: 'みずが のみたいです。' } }),
      ],
      furtherReading: [
        nhk(13, 'Dizer o que você quer fazer: ゆきが みたいです, “quero ver a neve”.'),
        cureDolly(9, 'Por que たい funciona como adjetivo. Para ela, o que leva が é sempre o sujeito; aqui, chamamos de objeto.'),
      ],
    },
    {
      kind: 'lesson',
      id: 'convites',
      title: { 'pt-BR': 'Convites: ましょう e ませんか', en: 'Invitations: ましょう and ませんか' },
      summary: {
        'pt-BR': 'Vamos juntos; não quer ver um filme?; quer que eu abra a janela?',
        en: 'Let’s go together; would you like to see a film?; shall I open the window?',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'Troque o ます por ましょう e a frase vira uma proposta: いきましょう, vamos! Com ませんか (“não quer…?”), vira um convite educado, que deixa a outra pessoa à vontade para recusar. E ましょうか pode oferecer ajuda (“quer que eu…?”) ou propor algo em forma de pergunta (“vamos…?”).',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'いっしょに 行きましょう。', reading: 'いっしょに いきましょう。', romaji: 'issho ni ikimashou', translation: { 'pt-BR': 'Vamos juntos.', en: 'Let’s go together.' } },
            { japanese: 'ちょっと 休みましょう。', reading: 'ちょっと やすみましょう。', romaji: 'chotto yasumimashou', translation: { 'pt-BR': 'Vamos descansar um pouco.', en: 'Let’s take a short break.' } },
            { japanese: 'いっしょに えいがを 見ませんか。', reading: 'いっしょに えいがを みませんか。', romaji: 'issho ni eiga o mimasen ka', translation: { 'pt-BR': 'Não quer ver um filme comigo?', en: 'Would you like to see a film with me?' } },
            { japanese: 'ええ、見ましょう。', reading: 'ええ、みましょう。', romaji: 'ee, mimashou', translation: { 'pt-BR': 'Quero, vamos ver.', en: 'Yes, let’s.' } },
            { japanese: 'まどを あけましょうか。', romaji: 'mado o akemashou ka', translation: { 'pt-BR': 'Quer que eu abra a janela?', en: 'Shall I open the window?' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Recusar sem dizer “não”',
          text: 'Para recusar um convite, o japonês raramente diz いいえ. O comum é すみません、ちょっと… (desculpe, é que…), e a frase fica no ar.',
        },
      ],
      quiz: [
        {
          id: 'convite-q1',
          prompt: { 'pt-BR': 'Como convidar com educação: “Não quer ir comigo?”', en: 'How do you invite politely: “Would you like to go with me?”' },
          options: [ja('いっしょに いきませんか。'), ja('いっしょに いきません。'), ja('いっしょに いきましたか。'), ja('いっしょに いきたいです。')],
          answer: 0,
          explanation: 'ませんか é o convite educado. Sem か, いきません é só “não vou”.',
        },
        {
          id: 'convite-q2',
          prompt: { 'pt-BR': 'Te convidaram para ir junto. Como aceitar?', en: 'You were invited to go along. How do you accept?' },
          options: [ja('ええ、いきましょう。'), ja('いいえ、いきましょう。'), ja('ええ、いきません。'), ja('ええ、いきませんか。')],
          answer: 0,
          explanation: 'ええ (sim) + ましょう (vamos): ええ、いきましょう.',
        },
        {
          id: 'convite-q3',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'まどを あけましょうか。',
          options: [
            { 'pt-BR': 'Quer que eu abra a janela?', en: 'Shall I open the window?' },
            { 'pt-BR': 'Abra a janela.', en: 'Open the window.' },
            { 'pt-BR': 'Eu abri a janela.', en: 'I opened the window.' },
            { 'pt-BR': 'A janela está aberta?', en: 'Is the window open?' },
          ],
          answer: 0,
          explanation: 'ましょうか oferece ajuda: “quer que eu (abra)?”.',
        },
        {
          id: 'convite-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'ちょっと やすみましょう。',
          options: [
            { 'pt-BR': 'Vamos descansar um pouco.', en: 'Let’s take a short break.' },
            { 'pt-BR': 'Descansei um pouco.', en: 'I rested a little.' },
            { 'pt-BR': 'Não descanso.', en: 'I don’t rest.' },
            { 'pt-BR': 'Quero descansar.', en: 'I want to rest.' },
          ],
          answer: 0,
          explanation: 'ましょう é a proposta “vamos (fazer)”.',
        },
        {
          id: 'convite-q5',
          prompt: { 'pt-BR': 'Qual é a forma em ましょう de のむ?', en: 'What is the ましょう form of のむ?' },
          options: [ja('のみましょう'), ja('のむましょう'), ja('のめましょう'), ja('のまましょう')],
          answer: 0,
          explanation: 'É a forma em ます trocando ます por ましょう: のみます → のみましょう.',
        },
      ],
      furtherReading: [
        nhk(31, 'Convidar com ませんか, e a diferença para ましょう.'),
        nhk(22, 'Propor algo com ましょう, e como aceitar.'),
      ],
    },
    {
      kind: 'lesson',
      id: 'motivo-kara',
      title: { 'pt-BR': 'から: o motivo (e o “desde”)', en: 'から: the reason (and “from”)' },
      summary: {
        'pt-BR': 'Como não tenho tempo, vou de táxi; trabalho das 9 às 5.',
        en: 'I have no time, so I’ll take a taxi; I work from 9 to 5.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'から depois de uma frase dá o motivo: “porque”, “como”. Diferente do “porque” do português, aqui o motivo vem antes: primeiro o motivo com から, depois o que acontece por causa dele.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: '時間が ありませんから、タクシーで 行きます。', reading: 'じかんが ありませんから、タクシーで いきます。', romaji: 'jikan ga arimasen kara, takushii de ikimasu', translation: { 'pt-BR': 'Como não tenho tempo, vou de táxi.', en: 'I have no time, so I’ll go by taxi.' } },
            { japanese: 'きょうは いそがしいですから、行きません。', reading: 'きょうは いそがしいですから、いきません。', romaji: 'kyou wa isogashii desu kara, ikimasen', translation: { 'pt-BR': 'Hoje estou ocupado, então não vou.', en: 'I’m busy today, so I won’t go.' } },
            { japanese: 'どうして 休みましたか。', reading: 'どうして やすみましたか。', romaji: 'doushite yasumimashita ka', translation: { 'pt-BR': 'Por que você faltou?', en: 'Why were you absent?' } },
            { japanese: 'あたまが いたかったからです。', romaji: 'atama ga itakatta kara desu', translation: { 'pt-BR': 'Porque estava com dor de cabeça.', en: 'Because I had a headache.' } },
          ],
        },
        {
          kind: 'paragraph',
          text: 'Depois de um substantivo de tempo ou de lugar, から é “desde, a partir de”, e costuma vir com まで (“até”).',
        },
        {
          kind: 'examples',
          items: [
            { japanese: '九時から 五時まで はたらきます。', reading: 'くじから ごじまで はたらきます。', romaji: 'kuji kara goji made hatarakimasu', translation: { 'pt-BR': 'Trabalho das 9 às 5.', en: 'I work from 9 to 5.' } },
          ],
        },
      ],
      quiz: [
        {
          id: 'kara-q1',
          prompt: { 'pt-BR': 'Como dizer “Como não tenho tempo, vou de táxi”?', en: 'How do you say “I have no time, so I’ll go by taxi”?' },
          options: [
            ja('じかんが ありませんから、タクシーで いきます。'),
            ja('タクシーで いきますから、じかんが ありません。'),
            ja('じかんから ありません、タクシーで いきます。'),
            ja('タクシーから じかんが ありません。'),
          ],
          answer: 0,
          explanation: 'O motivo (não ter tempo) vem primeiro, com から. A segunda opção diria “como vou de táxi, não tenho tempo”.',
        },
        {
          id: 'kara-q2',
          prompt: { 'pt-BR': 'Perguntaram どうして やすみましたか. Qual resposta dá o motivo?', en: 'You are asked どうして やすみましたか. Which answer gives the reason?' },
          options: [ja('あたまが いたかったからです。'), ja('あたまが いたかったですか。'), ja('あたまに いたかったです。'), ja('あたまが いたかったまでです。')],
          answer: 0,
          explanation: 'Motivo + からです responde a どうして: “porque estava com dor de cabeça”.',
        },
        {
          id: 'kara-q3',
          prompt: { 'pt-BR': 'O que significa くじから ごじまで?', en: 'What does くじから ごじまで mean?' },
          options: [
            { 'pt-BR': 'das 9 às 5', en: 'from 9 to 5' },
            { 'pt-BR': 'porque são 9 horas', en: 'because it is 9 o’clock' },
            { 'pt-BR': 'antes das 9', en: 'before 9' },
            { 'pt-BR': 'depois das 5', en: 'after 5' },
          ],
          answer: 0,
          explanation: 'Depois de uma hora, から é “a partir de” e まで é “até”.',
        },
        {
          id: 'kara-q4',
          prompt: { 'pt-BR': 'Complete: “Estou ocupado, então não vou.”', en: 'Fill in: “I’m busy, so I won’t go.”' },
          japanese: 'いそがしいです＿＿、いきません。',
          options: [ja('から'), ja('まで'), ja('より'), ja('を')],
          answer: 0,
          explanation: 'から depois de uma frase dá o motivo.',
        },
        {
          id: 'kara-q5',
          prompt: { 'pt-BR': 'Em あめですから、いきません, o que から significa?', en: 'In あめですから、いきません, what does から mean?' },
          options: [
            { 'pt-BR': 'porque, como', en: 'because, so' },
            { 'pt-BR': 'desde', en: 'since (time)' },
            { 'pt-BR': 'até', en: 'until' },
            { 'pt-BR': 'mas', en: 'but' },
          ],
          answer: 0,
          explanation: 'Depois de uma frase (あめです), から é o motivo: “como está chovendo, não vou”.',
        },
      ],
      furtherReading: [
        nhk(40, 'Explicar o motivo com から.'),
        nhk(36, 'Perguntar o horário com から e まで: “das… às…”.'),
      ],
    },
    // ---------------------------------------------------------------- counting and comparing
    {
      kind: 'lesson',
      id: 'contadores',
      title: { 'pt-BR': 'Contadores: つ, 人, 枚 e 本', en: 'Counters: つ, 人, 枚 and 本' },
      summary: {
        'pt-BR': 'Dois cafés, três pessoas, duas passagens, uma caneta.',
        en: 'Two coffees, three people, two tickets, one pen.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'Em japonês, para contar coisas se usa um contador, que depende do tipo da coisa. O número com o contador vem depois da partícula, logo antes do verbo: コーヒーを ふたつ ください.',
        },
        {
          kind: 'table',
          head: ['Contador', 'Para', '1, 2, 3'],
          rows: [
            ['つ', 'coisas em geral, até 10', 'ひとつ, ふたつ, みっつ'],
            ['人 (にん)', 'pessoas', 'ひとり, ふたり, さんにん'],
            ['枚 (まい)', 'coisas finas e planas: papel, camisa, passagem', 'いちまい, にまい, さんまい'],
            ['本 (ほん)', 'coisas longas: caneta, garrafa, guarda-chuva', 'いっぽん, にほん, さんぼん'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'コーヒーを ふたつ ください。', romaji: 'koohii o futatsu kudasai', translation: { 'pt-BR': 'Dois cafés, por favor.', en: 'Two coffees, please.' } },
            { japanese: 'きょうだいが 三人 います。', reading: 'きょうだいが さんにん います。', romaji: 'kyoudai ga sannin imasu', translation: { 'pt-BR': 'Tenho três irmãos.', en: 'I have three siblings.' } },
            { japanese: 'きっぷを 二まい ください。', reading: 'きっぷを にまい ください。', romaji: 'kippu o nimai kudasai', translation: { 'pt-BR': 'Duas passagens, por favor.', en: 'Two tickets, please.' } },
            { japanese: 'ペンが 一本 あります。', reading: 'ペンが いっぽん あります。', romaji: 'pen ga ippon arimasu', translation: { 'pt-BR': 'Tem uma caneta.', en: 'There is one pen.' } },
            { japanese: '何人 いますか。', reading: 'なんにん いますか。', romaji: 'nannin imasu ka', translation: { 'pt-BR': 'Quantas pessoas há?', en: 'How many people are there?' } },
          ],
        },
        {
          kind: 'tip',
          title: 'As leituras que mudam',
          text: '1 e 2 pessoas são ひとり e ふたり, não いちにん. Com 本, o som muda: いっぽん (1), さんぼん (3), ろっぽん (6), はっぽん (8), じゅっぽん (10). Esses números caem muito no N5.',
        },
      ],
      quiz: [
        {
          id: 'contador-q1',
          prompt: { 'pt-BR': 'Como pedir “Dois cafés, por favor”?', en: 'How do you order “Two coffees, please”?' },
          options: [ja('コーヒーを ふたつ ください。'), ja('コーヒーを ふたり ください。'), ja('コーヒーを にまい ください。'), ja('コーヒーを ににん ください。')],
          answer: 0,
          explanation: 'つ conta coisas em geral: ふたつ. ふたり é para pessoas, e まい para coisas planas.',
        },
        {
          id: 'contador-q2',
          prompt: { 'pt-BR': 'Como se conta “três pessoas”?', en: 'How do you count “three people”?' },
          options: [ja('さんにん'), ja('みっつ'), ja('さんまい'), ja('さんぼん')],
          answer: 0,
          explanation: 'Pessoas usam 人: さんにん. ひとり e ふたり são as exceções.',
        },
        {
          id: 'contador-q3',
          prompt: { 'pt-BR': 'Como se conta “uma pessoa”?', en: 'How do you count “one person”?' },
          options: [ja('ひとり'), ja('いちにん'), ja('ひとつ'), ja('いちじん')],
          answer: 0,
          explanation: '1 pessoa é ひとり, e 2 é ふたり; daí em diante, さんにん, よにん…',
        },
        {
          id: 'contador-q4',
          prompt: { 'pt-BR': 'Qual contador se usa para passagens e folhas de papel?', en: 'Which counter is used for tickets and sheets of paper?' },
          options: [ja('まい'), ja('ほん'), ja('にん'), ja('つ')],
          answer: 0,
          explanation: '枚 (まい) conta coisas finas e planas.',
        },
        {
          id: 'contador-q5',
          prompt: { 'pt-BR': 'Como se conta “uma caneta”?', en: 'How do you count “one pen”?' },
          options: [ja('いっぽん'), ja('いちほん'), ja('ひとほん'), ja('いっぽ')],
          answer: 0,
          explanation: 'Coisas longas usam 本, e com 1 o som muda: いっぽん.',
        },
        {
          id: 'contador-q6',
          prompt: { 'pt-BR': 'Como se conta “três guarda-chuvas”?', en: 'How do you count “three umbrellas”?' },
          options: [ja('さんぼん'), ja('さんほん'), ja('さんぽん'), ja('みっぽん')],
          answer: 0,
          explanation: 'Com 3, 本 vira ぼん: さんぼん.',
        },
      ],
      furtherReading: [
        nhk(17, 'Pedir três sobás com みっつ. A lista de ひとつ a いつつ está em “Palavras Úteis”.'),
        nhk(28, 'Comprar uma entrada com ひとり. A lista de 1 a 10 pessoas está em “Palavras Úteis”.'),
      ],
    },
    {
      kind: 'lesson',
      id: 'comparacao',
      title: { 'pt-BR': 'Comparar: より, のほうが e いちばん', en: 'Comparing: より, のほうが and いちばん' },
      summary: {
        'pt-BR': 'Maior que, qual dos dois, o mais de todos.',
        en: 'Bigger than, which of the two, the most of all.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'Os adjetivos japoneses não mudam para comparar: quem compara são as partículas. A は B より ～です é “A é mais ～ do que B”.',
        },
        {
          kind: 'paragraph',
          text: 'Para perguntar qual de dois, diga A と B と どちらが ～ですか. A resposta usa のほうが: A のほうが ～です. E para o mais de todos, いちばん: ～の なかで ～が いちばん ～です.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'とうきょうは おおさかより 大きいです。', reading: 'とうきょうは おおさかより おおきいです。', romaji: 'Toukyou wa Oosaka yori ookii desu', translation: { 'pt-BR': 'Tóquio é maior que Osaka.', en: 'Tokyo is bigger than Osaka.' } },
            { japanese: 'コーヒーと こうちゃと どちらが すきですか。', romaji: 'koohii to koucha to dochira ga suki desu ka', translation: { 'pt-BR': 'De qual você gosta mais, café ou chá preto?', en: 'Which do you like better, coffee or black tea?' } },
            { japanese: 'コーヒーの ほうが すきです。', romaji: 'koohii no hou ga suki desu', translation: { 'pt-BR': 'Gosto mais de café.', en: 'I like coffee better.' } },
            { japanese: 'スポーツの なかで サッカーが いちばん すきです。', romaji: 'supootsu no naka de sakkaa ga ichiban suki desu', translation: { 'pt-BR': 'De todos os esportes, gosto mais de futebol.', en: 'Of all sports, I like football best.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'どちら ou なに?',
          text: 'Entre dois, a pergunta é どちら (qual dos dois). Entre três ou mais, é なに (o quê), だれ (quem) ou どこ (onde), com いちばん.',
        },
      ],
      quiz: [
        {
          id: 'comparar-q1',
          prompt: { 'pt-BR': 'Como dizer “Tóquio é maior que Osaka”?', en: 'How do you say “Tokyo is bigger than Osaka”?' },
          options: [
            ja('とうきょうは おおさかより おおきいです。'),
            ja('とうきょうより おおさかは おおきいです。'),
            ja('とうきょうは おおさかの ほう おおきいです。'),
            ja('とうきょうが おおさかから おおきいです。'),
          ],
          answer: 0,
          explanation: 'より vem depois do que perde a comparação: おおさかより, “do que Osaka”. A segunda opção diria que Osaka é maior.',
        },
        {
          id: 'comparar-q2',
          prompt: {
            'pt-BR': 'Perguntaram コーヒーと こうちゃと どちらが すきですか. Você prefere café. O que responde?',
            en: 'You are asked コーヒーと こうちゃと どちらが すきですか. You prefer coffee. What do you answer?',
          },
          options: [ja('コーヒーの ほうが すきです。'), ja('コーヒーより すきです。'), ja('こうちゃの ほうが すきです。'), ja('コーヒーと すきです。')],
          answer: 0,
          explanation: 'のほうが marca o escolhido. コーヒーより すきです diria “gosto mais (de outra coisa) do que de café”.',
        },
        {
          id: 'comparar-q3',
          prompt: { 'pt-BR': 'O que significa いちばん numa comparação?', en: 'What does いちばん mean in a comparison?' },
          options: [
            { 'pt-BR': 'o mais (de todos)', en: 'the most (of all)' },
            { 'pt-BR': 'mais do que', en: 'more than' },
            { 'pt-BR': 'menos', en: 'less' },
            { 'pt-BR': 'igual', en: 'the same' },
          ],
          answer: 0,
          explanation: 'いちばん é “número um”: o mais de todos.',
        },
        {
          id: 'comparar-q4',
          prompt: { 'pt-BR': 'Complete: “De todos os esportes, de qual você mais gosta?”', en: 'Fill in: “Of all sports, which do you like best?”' },
          japanese: 'スポーツの なかで ＿＿が いちばん すきですか。',
          options: [ja('なに'), ja('どちら'), ja('どこ'), ja('だれ')],
          answer: 0,
          explanation: 'Entre muitas coisas, a pergunta é なに. どちら é só para escolher entre duas.',
        },
        {
          id: 'comparar-q5',
          prompt: { 'pt-BR': 'O que significa より?', en: 'What does より mean?' },
          options: [
            { 'pt-BR': 'do que', en: 'than' },
            { 'pt-BR': 'mais', en: 'more' },
            { 'pt-BR': 'igual a', en: 'the same as' },
            { 'pt-BR': 'também', en: 'also' },
          ],
          answer: 0,
          explanation: 'より marca o termo de comparação: “do que”.',
        },
      ],
      furtherReading: [
        nhk(38, 'Dizer o que você prefere, com の ほうが.'),
        nhk(27, 'Perguntar qual é o melhor, com いちばん.'),
      ],
    },
    // ---------------------------------------------------------------- adverbs with negatives
    {
      kind: 'lesson',
      id: 'amari-zenzen',
      title: { 'pt-BR': 'あまり e ぜんぜん: “não muito” e “nada”', en: 'あまり and ぜんぜん: “not much” and “not at all”' },
      summary: {
        'pt-BR': 'Advérbios que pedem a frase negativa.',
        en: 'Adverbs that call for a negative sentence.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'あまり e ぜんぜん pedem a forma negativa. あまり + negativa é “não muito”; ぜんぜん + negativa é “nem um pouco, nada”. Já よく, com a forma afirmativa, é “com frequência” ou “bem”.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'あまり 高くないです。', reading: 'あまり たかくないです。', romaji: 'amari takaku nai desu', translation: { 'pt-BR': 'Não é muito caro.', en: 'It isn’t very expensive.' } },
            { japanese: 'テレビは あまり 見ません。', reading: 'テレビは あまり みません。', romaji: 'terebi wa amari mimasen', translation: { 'pt-BR': 'Não vejo muita televisão.', en: 'I don’t watch much television.' } },
            { japanese: 'おさけは ぜんぜん 飲みません。', reading: 'おさけは ぜんぜん のみません。', romaji: 'osake wa zenzen nomimasen', translation: { 'pt-BR': 'Não bebo nada de álcool.', en: 'I don’t drink alcohol at all.' } },
            { japanese: '日本語が ぜんぜん わかりません。', reading: 'にほんごが ぜんぜん わかりません。', romaji: 'nihongo ga zenzen wakarimasen', translation: { 'pt-BR': 'Não entendo nada de japonês.', en: 'I don’t understand Japanese at all.' } },
            { japanese: 'よく 本を 読みます。', reading: 'よく ほんを よみます。', romaji: 'yoku hon o yomimasu', translation: { 'pt-BR': 'Leio livros com frequência.', en: 'I often read books.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'E na rua?',
          text: 'Na conversa do dia a dia, você vai ouvir ぜんぜん também em frases afirmativas: ぜんぜん いい, “tranquilo, de boa”. Na prova, e sempre que quiser falar com mais cuidado, use ぜんぜん com a negativa.',
        },
      ],
      quiz: [
        {
          id: 'amari-q1',
          prompt: { 'pt-BR': 'Complete: “Não vejo muita televisão.”', en: 'Fill in: “I don’t watch much television.”' },
          japanese: 'テレビは あまり ＿＿。',
          options: [ja('みません'), ja('みます'), ja('みました'), ja('みてください')],
          answer: 0,
          explanation: 'あまり pede a negativa: あまり みません.',
        },
        {
          id: 'amari-q2',
          prompt: { 'pt-BR': 'O que significa ぜんぜん わかりません?', en: 'What does ぜんぜん わかりません mean?' },
          options: [
            { 'pt-BR': 'Não entendo nada.', en: 'I don’t understand at all.' },
            { 'pt-BR': 'Entendo tudo.', en: 'I understand everything.' },
            { 'pt-BR': 'Entendo um pouco.', en: 'I understand a little.' },
            { 'pt-BR': 'Não entendo muito.', en: 'I don’t understand much.' },
          ],
          answer: 0,
          explanation: 'ぜんぜん + negativa é “nada, nem um pouco”. “Não muito” seria あまり わかりません.',
        },
        {
          id: 'amari-q3',
          prompt: { 'pt-BR': 'Como dizer “Não é muito caro”?', en: 'How do you say “It isn’t very expensive”?' },
          options: [ja('あまり たかくないです。'), ja('あまり たかいです。'), ja('ぜんぜん たかいです。'), ja('よく たかくないです。')],
          answer: 0,
          explanation: 'あまり com a negativa: あまり たかくないです.',
        },
        {
          id: 'amari-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'よく ほんを よみます。',
          options: [
            { 'pt-BR': 'Leio livros com frequência.', en: 'I often read books.' },
            { 'pt-BR': 'Nunca leio livros.', en: 'I never read books.' },
            { 'pt-BR': 'Não leio muitos livros.', en: 'I don’t read many books.' },
            { 'pt-BR': 'Li um livro ontem.', en: 'I read a book yesterday.' },
          ],
          answer: 0,
          explanation: 'よく com a forma afirmativa é “com frequência”.',
        },
        {
          id: 'amari-q5',
          prompt: { 'pt-BR': 'Com que forma do verbo あまり combina?', en: 'Which verb form goes with あまり?' },
          options: [
            { 'pt-BR': 'a negativa', en: 'the negative' },
            { 'pt-BR': 'a afirmativa', en: 'the affirmative' },
            { 'pt-BR': 'só o passado', en: 'only the past' },
            { 'pt-BR': 'só a pergunta', en: 'only questions' },
          ],
          answer: 0,
          explanation: 'あまり é “não muito” e sempre vem com a negativa: あまり みません, あまり たかくないです.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'mou-mada',
      title: { 'pt-BR': 'もう e まだ: “já” e “ainda”', en: 'もう and まだ: “already” and “still / not yet”' },
      summary: {
        'pt-BR': 'Já almocei; ainda não; não sou mais estudante.',
        en: 'I’ve already had lunch; not yet; I’m no longer a student.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'もう com a afirmativa é “já”: もう たべました (já comi). Com a negativa, é “não … mais”: もう がくせいじゃないです (não sou mais estudante).',
        },
        {
          kind: 'paragraph',
          text: 'まだ com a afirmativa é “ainda”: まだ がくせいです (ainda sou estudante). “Ainda não fiz” usa まだ + ていません, e a resposta curta é いいえ、まだです.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'もう 昼ごはんを 食べましたか。', reading: 'もう ひるごはんを たべましたか。', romaji: 'mou hirugohan o tabemashita ka', translation: { 'pt-BR': 'Você já almoçou?', en: 'Have you had lunch yet?' } },
            { japanese: 'はい、もう 食べました。', reading: 'はい、もう たべました。', romaji: 'hai, mou tabemashita', translation: { 'pt-BR': 'Sim, já almocei.', en: 'Yes, I already have.' } },
            { japanese: 'いいえ、まだです。', romaji: 'iie, mada desu', translation: { 'pt-BR': 'Não, ainda não.', en: 'No, not yet.' } },
            { japanese: 'まだ 食べていません。', reading: 'まだ たべていません。', romaji: 'mada tabete imasen', translation: { 'pt-BR': 'Ainda não comi.', en: 'I haven’t eaten yet.' } },
            { japanese: 'まだ 学生です。', reading: 'まだ がくせいです。', romaji: 'mada gakusei desu', translation: { 'pt-BR': 'Ainda sou estudante.', en: 'I am still a student.' } },
            { japanese: 'もう 学生じゃないです。', reading: 'もう がくせいじゃないです。', romaji: 'mou gakusei ja nai desu', translation: { 'pt-BR': 'Não sou mais estudante.', en: 'I am no longer a student.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Por que não たべませんでした?',
          text: 'たべませんでした é “não comi”, numa ocasião que já passou (ontem não comi). “Ainda não comi”, com a chance de comer depois, é まだ たべていません.',
        },
      ],
      quiz: [
        {
          id: 'mou-q1',
          prompt: { 'pt-BR': 'Perguntaram もう たべましたか. Você ainda não comeu. O que responde?', en: 'You are asked もう たべましたか. You haven’t eaten yet. What do you answer?' },
          options: [ja('いいえ、まだです。'), ja('いいえ、もうです。'), ja('はい、まだです。'), ja('いいえ、たべました。')],
          answer: 0,
          explanation: 'A resposta curta para “ainda não” é いいえ、まだです.',
        },
        {
          id: 'mou-q2',
          prompt: { 'pt-BR': 'Como dizer “Ainda não comi”?', en: 'How do you say “I haven’t eaten yet”?' },
          options: [ja('まだ たべていません。'), ja('まだ たべませんでした。'), ja('もう たべていません。'), ja('まだ たべました。')],
          answer: 0,
          explanation: '“Ainda não” é まだ + ていません. まだ たべませんでした não é como se diz isso, e もう たべていません seria “não como mais”.',
        },
        {
          id: 'mou-q3',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'もう がくせいじゃないです。',
          options: [
            { 'pt-BR': 'Não sou mais estudante.', en: 'I am no longer a student.' },
            { 'pt-BR': 'Ainda sou estudante.', en: 'I am still a student.' },
            { 'pt-BR': 'Já sou estudante.', en: 'I am already a student.' },
            { 'pt-BR': 'Ainda não sou estudante.', en: 'I am not a student yet.' },
          ],
          answer: 0,
          explanation: 'もう com a negativa é “não … mais”.',
        },
        {
          id: 'mou-q4',
          prompt: { 'pt-BR': 'Complete: “Você já fez a lição de casa?”', en: 'Fill in: “Have you done your homework yet?”' },
          japanese: '＿＿ しゅくだいを しましたか。',
          options: [ja('もう'), ja('まだ'), ja('よく'), ja('あまり')],
          answer: 0,
          explanation: '“Já” numa pergunta com o verbo no passado é もう.',
        },
        {
          id: 'mou-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'まだ がくせいです。',
          options: [
            { 'pt-BR': 'Ainda sou estudante.', en: 'I am still a student.' },
            { 'pt-BR': 'Já fui estudante.', en: 'I used to be a student.' },
            { 'pt-BR': 'Não sou mais estudante.', en: 'I am no longer a student.' },
            { 'pt-BR': 'Logo serei estudante.', en: 'I will soon be a student.' },
          ],
          answer: 0,
          explanation: 'まだ com a afirmativa é “ainda”.',
        },
      ],
    },
  ],
};
