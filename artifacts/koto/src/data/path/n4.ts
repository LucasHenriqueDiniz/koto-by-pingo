import type { PathLevel } from '../../types/path';
// .ts extensions let the content check import this file under plain Node.
import { sameInEveryLocale as ja } from '../../strings/locale.ts';

/**
 * N4: the grammar of the second JLPT level, after N5. Examples are in normal script; every example
 * with kanji carries its kana reading. Tables and quizzes stay in kana, as in N5.
 */
export const n4: PathLevel = {
  id: 'n4',
  badge: 'N4',
  title: { 'pt-BR': 'JLPT N4', en: 'JLPT N4' },
  summary: {
    'pt-BR': 'A gramática do segundo nível: as formas potencial, volitiva, passiva e causativa, as condições, dar e receber, e como dizer “parece”, “deve” e “mesmo assim”.',
    en: 'The grammar of the second level: the potential, volitional, passive and causative forms, conditions, giving and receiving, and how to say “seems”, “should” and “even though”.',
  },
  tools: [
    { href: '/vocabulario/jlpt/n4', label: { 'pt-BR': 'Estude o vocabulário do N4', en: 'Study the N4 vocabulary' } },
    { href: '/vocabulario/jlpt/n4/estudar', label: { 'pt-BR': 'Revisão espaçada do N4', en: 'N4 spaced review' } },
    { href: '/kanji/treinar', label: { 'pt-BR': 'Treino de kanji', en: 'Kanji practice' } },
    { href: '/vocabulario', label: { 'pt-BR': 'Vocabulário', en: 'Vocabulary' } },
    { href: '/simulados/jlpt-n4-mini', label: { 'pt-BR': 'Simulado N4', en: 'N4 mock exam' } },
  ],
  steps: [
    // ---------------------------------------------------------------- verb forms
    {
      kind: 'lesson',
      id: 'forma-potencial',
      title: { 'pt-BR': 'Forma potencial: conseguir, poder', en: 'The potential form: can, be able to' },
      summary: {
        'pt-BR': 'Consigo falar um pouco, amanhã não posso vir: o que você é capaz de fazer.',
        en: 'I can speak a little, I cannot come tomorrow: what you are able to do.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'Para dizer que consegue fazer algo, o verbo vai para a forma potencial. Ela se conjuga como um verbo do grupo 2: かける vira かけます, かけない, かけた.',
        },
        {
          kind: 'table',
          head: ['', 'Como formar', 'Exemplos'],
          rows: [
            ['grupo 1', 'o último som vai para a linha do え, e entra る', 'かく → かける · はなす → はなせる · よむ → よめる · かう → かえる'],
            ['grupo 2', 'tira る, entra られる', 'たべる → たべられる · みる → みられる'],
            ['irregulares', 'decore', 'する → できる · くる → こられる'],
          ],
        },
        {
          kind: 'paragraph',
          text: 'O objeto costuma vir com が no lugar de を: にほんごが はなせます. Você também vai ouvir を, e as duas formas estão certas.',
        },
        {
          kind: 'paragraph',
          text: 'Outro jeito de dizer o mesmo é a forma do dicionário + ことが できる. Soa um pouco mais formal: よむ ことが できます = よめます.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: '日本語が 少し 話せます。', reading: 'にほんごが すこし はなせます。', romaji: 'nihongo ga sukoshi hanasemasu', translation: { 'pt-BR': 'Consigo falar um pouco de japonês.', en: 'I can speak a little Japanese.' } },
            { japanese: 'さしみが 食べられますか。', reading: 'さしみが たべられますか。', romaji: 'sashimi ga taberaremasu ka', translation: { 'pt-BR': 'Você consegue comer sashimi?', en: 'Can you eat sashimi?' } },
            { japanese: '明日は 来られません。', reading: 'あしたは こられません。', romaji: 'ashita wa koraremasen', translation: { 'pt-BR': 'Amanhã não posso vir.', en: 'I cannot come tomorrow.' } },
            { japanese: '妹は 泳げません。', reading: 'いもうとは およげません。', romaji: 'imouto wa oyogemasen', translation: { 'pt-BR': 'Minha irmã mais nova não sabe nadar.', en: 'My younger sister cannot swim.' } },
            { japanese: 'ここで 切符を 買う ことが できます。', reading: 'ここで きっぷを かう ことが できます。', romaji: 'koko de kippu o kau koto ga dekimasu', translation: { 'pt-BR': 'Aqui dá para comprar o bilhete.', en: 'You can buy tickets here.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Duas armadilhas',
          text: 'Na conversa, muita gente diz たべれる e みれる no lugar de たべられる e みられる. É comum, mas na escrita e no exame use a forma com ら. E わかる já quer dizer “entender” e não tem forma potencial: diga にほんごが わかります, nunca わかれます.',
        },
      ],
      quiz: [
        {
          id: 'pot-q1',
          prompt: { 'pt-BR': 'Qual é a forma potencial de かく (escrever)?', en: 'What is the potential form of かく (to write)?' },
          options: [ja('かける'), ja('かかれる'), ja('かけれる'), ja('かきられる')],
          answer: 0,
          explanation: 'Grupo 1: o く vai para け, e entra る: かける. かかれる é a passiva, de outra lição.',
        },
        {
          id: 'pot-q2',
          prompt: { 'pt-BR': 'Qual é a forma potencial de たべる?', en: 'What is the potential form of たべる?' },
          options: [ja('たべられる'), ja('たべさせる'), ja('たべける'), ja('たべれられる')],
          answer: 0,
          explanation: 'Grupo 2: tira o る e entra られる.',
        },
        {
          id: 'pot-q3',
          prompt: { 'pt-BR': 'Qual é a forma potencial de する?', en: 'What is the potential form of する?' },
          options: [ja('できる'), ja('しられる'), ja('される'), ja('させる')],
          answer: 0,
          explanation: 'する é irregular: a forma potencial é できる.',
        },
        {
          id: 'pot-q4',
          prompt: { 'pt-BR': 'Como dizer “Amanhã não posso vir”?', en: 'How do you say “I cannot come tomorrow”?' },
          options: [ja('あしたは こられません。'), ja('あしたは きられません。'), ja('あしたは くられません。'), ja('あしたは こさせません。')],
          answer: 0,
          explanation: 'くる vira こられる, e a negativa educada é こられません.',
        },
        {
          id: 'pot-q5',
          prompt: { 'pt-BR': 'Complete: “Sei tocar piano.”', en: 'Fill in: “I can play the piano.”' },
          japanese: 'ピアノを ひく ＿＿ できます。',
          options: [ja('ことが'), ja('のが'), ja('ことを'), ja('ものが')],
          answer: 0,
          explanation: 'Forma do dicionário + ことが できる: ひく ことが できます.',
        },
        {
          id: 'pot-q6',
          prompt: { 'pt-BR': 'Qual frase está certa?', en: 'Which sentence is correct?' },
          options: [ja('にほんごが わかります。'), ja('にほんごが わかれます。'), ja('にほんごが わかられます。'), ja('にほんごを わかれます。')],
          answer: 0,
          explanation: 'わかる já quer dizer “entender” e não tem forma potencial.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'forma-volitiva',
      title: { 'pt-BR': 'Forma volitiva e つもり: vamos!, pretendo', en: 'The volitional form and つもり: let’s!, I plan to' },
      summary: {
        'pt-BR': 'Vamos voltar juntos, estou pensando em ir, pretendo voltar: convites e planos.',
        en: 'Let’s go home together, I am thinking of going, I plan to go back: invitations and plans.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'A forma volitiva é o ましょう da conversa entre amigos: いきましょう vira いこう, “vamos!”.',
        },
        {
          kind: 'table',
          head: ['', 'Como formar', 'Exemplos'],
          rows: [
            ['grupo 1', 'o último som vai para a linha do お, e entra う', 'いく → いこう · のむ → のもう · かえる → かえろう · まつ → まとう'],
            ['grupo 2', 'tira る, entra よう', 'たべる → たべよう · みる → みよう'],
            ['irregulares', 'decore', 'する → しよう · くる → こよう'],
          ],
        },
        {
          kind: 'paragraph',
          text: 'Com と おもって います depois, ela conta algo que você está pensando em fazer: いこうと おもって います, “estou pensando em ir”.',
        },
        {
          kind: 'paragraph',
          text: 'Para um plano já decidido, use a forma do dicionário + つもりです, “pretendo”. Na negativa, a forma ない + つもりです: いかない つもりです, “não pretendo ir”.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: '一緒に 帰ろう。', reading: 'いっしょに かえろう。', romaji: 'issho ni kaerou', translation: { 'pt-BR': 'Vamos voltar juntos.', en: 'Let’s go home together.' } },
            { japanese: 'ちょっと 休もう。', reading: 'ちょっと やすもう。', romaji: 'chotto yasumou', translation: { 'pt-BR': 'Vamos descansar um pouco.', en: 'Let’s take a short break.' } },
            { japanese: '来年 日本へ 行こうと 思って います。', reading: 'らいねん にほんへ いこうと おもって います。', romaji: 'rainen Nihon e ikou to omotte imasu', translation: { 'pt-BR': 'Estou pensando em ir ao Japão no ano que vem.', en: 'I am thinking of going to Japan next year.' } },
            { japanese: '夏休みに 国へ 帰る つもりです。', reading: 'なつやすみに くにへ かえる つもりです。', romaji: 'natsuyasumi ni kuni e kaeru tsumori desu', translation: { 'pt-BR': 'Pretendo voltar para o meu país nas férias de verão.', en: 'I plan to go back to my country for the summer holidays.' } },
            { japanese: '今日は お酒を 飲まない つもりです。', reading: 'きょうは おさけを のまない つもりです。', romaji: 'kyou wa osake o nomanai tsumori desu', translation: { 'pt-BR': 'Hoje não pretendo beber.', en: 'I do not plan to drink today.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Saber o grupo resolve',
          text: 'Os verbos do grupo 2 fazem よう (たべよう, おきよう), mas os do grupo 1 terminados em る fazem ろう (かえろう, はしろう). Se tiver dúvida, volte à lição dos grupos de verbos do N5.',
        },
      ],
      quiz: [
        {
          id: 'vol-q1',
          prompt: { 'pt-BR': 'Qual é a forma volitiva de いく?', en: 'What is the volitional form of いく?' },
          options: [ja('いこう'), ja('いきよう'), ja('いくよう'), ja('いけよう')],
          answer: 0,
          explanation: 'Grupo 1: o く vai para こ, e entra う: いこう.',
        },
        {
          id: 'vol-q2',
          prompt: { 'pt-BR': 'Qual é a forma volitiva de たべる?', en: 'What is the volitional form of たべる?' },
          options: [ja('たべよう'), ja('たべろう'), ja('たべこう'), ja('たべりょう')],
          answer: 0,
          explanation: 'Grupo 2: tira o る e entra よう.',
        },
        {
          id: 'vol-q3',
          prompt: { 'pt-BR': 'Qual é a forma volitiva de くる?', en: 'What is the volitional form of くる?' },
          options: [ja('こよう'), ja('きよう'), ja('くろう'), ja('くよう')],
          answer: 0,
          explanation: 'くる é irregular: こよう.',
        },
        {
          id: 'vol-q4',
          prompt: { 'pt-BR': 'Como dizer “Pretendo estudar no Japão”?', en: 'How do you say “I plan to study in Japan”?' },
          options: [ja('にほんで べんきょうする つもりです。'), ja('にほんで べんきょうします つもりです。'), ja('にほんで べんきょうしよう つもりです。'), ja('にほんで べんきょうして つもりです。')],
          answer: 0,
          explanation: 'つもり vem depois da forma do dicionário: べんきょうする つもりです.',
        },
        {
          id: 'vol-q5',
          prompt: { 'pt-BR': 'Como dizer “Não pretendo ir à festa”?', en: 'How do you say “I do not plan to go to the party”?' },
          options: [ja('パーティーに いかない つもりです。'), ja('パーティーに いきません つもりです。'), ja('パーティーに いかなくて つもりです。'), ja('パーティーに いこう つもりません。')],
          answer: 0,
          explanation: 'Na negativa, a forma ない + つもりです: いかない つもりです.',
        },
        {
          id: 'vol-q6',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'らいねん けっこんしようと おもって います。',
          options: [
            { 'pt-BR': 'Estou pensando em me casar no ano que vem.', en: 'I am thinking of getting married next year.' },
            { 'pt-BR': 'Casei no ano passado.', en: 'I got married last year.' },
            { 'pt-BR': 'Dizem que vou me casar no ano que vem.', en: 'People say I will get married next year.' },
            { 'pt-BR': 'Não quero me casar no ano que vem.', en: 'I do not want to get married next year.' },
          ],
          answer: 0,
          explanation: 'しよう + と おもって います: algo que você está pensando em fazer.',
        },
      ],
    },
    // ---------------------------------------------------------------- conditions
    {
      kind: 'lesson',
      id: 'condicional-to-ba',
      title: { 'pt-BR': 'Condições com と e ば', en: 'Conditions with と and ば' },
      summary: {
        'pt-BR': 'Quando chega a primavera, as cerejeiras florescem; se for barato, eu compro.',
        en: 'When spring comes, the cherry trees bloom; if it is cheap, I will buy it.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'O japonês tem quatro jeitos de dizer “se”. Esta lição traz と e ば; a próxima, たら e なら.',
        },
        {
          kind: 'paragraph',
          text: 'A forma comum do presente + と diz que, sempre que a primeira parte acontece, a segunda vem junto: coisas da natureza, máquinas, caminhos.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: '春に なると、桜が 咲きます。', reading: 'はるに なると、さくらが さきます。', romaji: 'haru ni naru to, sakura ga sakimasu', translation: { 'pt-BR': 'Quando chega a primavera, as cerejeiras florescem.', en: 'When spring comes, the cherry trees bloom.' } },
            { japanese: 'この ボタンを 押すと、切符が 出ます。', reading: 'この ボタンを おすと、きっぷが でます。', romaji: 'kono botan o osu to, kippu ga demasu', translation: { 'pt-BR': 'Apertando este botão, sai o bilhete.', en: 'If you press this button, the ticket comes out.' } },
            { japanese: 'まっすぐ 行くと、右に 駅が あります。', reading: 'まっすぐ いくと、みぎに えきが あります。', romaji: 'massugu iku to, migi ni eki ga arimasu', translation: { 'pt-BR': 'Seguindo reto, a estação fica à direita.', en: 'Go straight and the station is on the right.' } },
          ],
        },
        {
          kind: 'paragraph',
          text: 'ば põe o foco na condição: “se isso acontecer, então…”.',
        },
        {
          kind: 'table',
          head: ['', 'Como formar', 'Exemplos'],
          rows: [
            ['grupo 1', 'o último som vai para a linha do え, e entra ば', 'いく → いけば · よむ → よめば · ある → あれば'],
            ['grupo 2', 'tira る, entra れば', 'たべる → たべれば · みる → みれば'],
            ['irregulares', 'decore', 'する → すれば · くる → くれば'],
            ['adjetivo em い', 'い vira ければ', 'やすい → やすければ · いい → よければ'],
            ['negativa', 'ない vira なければ', 'いかない → いかなければ'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '安ければ、買います。', reading: 'やすければ、かいます。', romaji: 'yasukereba, kaimasu', translation: { 'pt-BR': 'Se for barato, eu compro.', en: 'If it is cheap, I will buy it.' } },
            { japanese: '時間が あれば、行きます。', reading: 'じかんが あれば、いきます。', romaji: 'jikan ga areba, ikimasu', translation: { 'pt-BR': 'Se eu tiver tempo, eu vou.', en: 'If I have time, I will go.' } },
            { japanese: 'この 薬を 飲めば、よく なりますよ。', reading: 'この くすりを のめば、よく なりますよ。', romaji: 'kono kusuri o nomeba, yoku narimasu yo', translation: { 'pt-BR': 'Se tomar este remédio, você melhora.', en: 'If you take this medicine, you will get better.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'O limite do と',
          text: 'Depois de と não vem pedido, convite nem vontade: ✗ えきに つくと、でんわして ください. Com ば a frase também soa estranha quando a primeira parte é uma ação. Nesses casos use たら, da próxima lição: えきに ついたら、でんわして ください.',
        },
      ],
      quiz: [
        {
          id: 'toba-q1',
          prompt: { 'pt-BR': 'Qual é a forma com ば de いく?', en: 'What is the ば form of いく?' },
          options: [ja('いけば'), ja('いくば'), ja('いきば'), ja('いかば')],
          answer: 0,
          explanation: 'Grupo 1: o く vai para け, e entra ば: いけば.',
        },
        {
          id: 'toba-q2',
          prompt: { 'pt-BR': 'Qual é a forma com ば de やすい?', en: 'What is the ば form of やすい?' },
          options: [ja('やすければ'), ja('やすいば'), ja('やすくば'), ja('やすいれば')],
          answer: 0,
          explanation: 'Nos adjetivos em い, o い vira ければ.',
        },
        {
          id: 'toba-q3',
          prompt: { 'pt-BR': 'Qual é a forma com ば de くる?', en: 'What is the ば form of くる?' },
          options: [ja('くれば'), ja('これば'), ja('きれば'), ja('くるば')],
          answer: 0,
          explanation: 'くる é irregular: くれば.',
        },
        {
          id: 'toba-q4',
          prompt: { 'pt-BR': 'Complete: “Apertando este botão, a porta abre.”', en: 'Fill in: “If you press this button, the door opens.”' },
          japanese: 'この ボタンを ＿＿、ドアが あきます。',
          options: [ja('おすと'), ja('おしたと'), ja('おせと'), ja('おそうと')],
          answer: 0,
          explanation: 'Uma máquina que sempre reage do mesmo jeito: forma comum do presente + と.',
        },
        {
          id: 'toba-q5',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('えきに つくと、でんわして ください。'), ja('はるに なると、あたたかく なります。'), ja('この ボタンを おすと、きっぷが でます。'), ja('まっすぐ いくと、えきが あります。')],
          answer: 0,
          explanation: 'と não aceita pedido depois. Com でんわして ください, use ついたら.',
        },
        {
          id: 'toba-q6',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'じかんが あれば、いきます。',
          options: [
            { 'pt-BR': 'Se eu tiver tempo, eu vou.', en: 'If I have time, I will go.' },
            { 'pt-BR': 'Quando tive tempo, eu fui.', en: 'When I had time, I went.' },
            { 'pt-BR': 'Mesmo sem tempo, eu vou.', en: 'I will go even without time.' },
            { 'pt-BR': 'Vou porque tenho tempo.', en: 'I am going because I have time.' },
          ],
          answer: 0,
          explanation: 'あれば é ある com ば: “se houver”.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'condicional-tara-nara',
      title: { 'pt-BR': 'Condições com たら e なら', en: 'Conditions with たら and なら' },
      summary: {
        'pt-BR': 'Quando chegar, me ligue; se é para Kyoto, vá no outono.',
        en: 'Call me when you arrive; if it is Kyoto, go in autumn.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'たら é o “se” mais versátil. Pegue a forma do passado comum e acrescente ら: いった → いったら, たべた → たべたら, やすかった → やすかったら, あめだった → あめだったら.',
        },
        {
          kind: 'paragraph',
          text: 'Ele serve para “se” (se chover, não vou) e para “quando”, falando de algo que com certeza vai acontecer (quando chegar, me ligue). E, ao contrário de と, aceita pedidos e convites depois.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: '雨だったら、行きません。', reading: 'あめだったら、いきません。', romaji: 'ame dattara, ikimasen', translation: { 'pt-BR': 'Se chover, não vou.', en: 'If it rains, I will not go.' } },
            { japanese: '駅に 着いたら、電話して ください。', reading: 'えきに ついたら、でんわして ください。', romaji: 'eki ni tsuitara, denwa shite kudasai', translation: { 'pt-BR': 'Quando chegar à estação, me ligue.', en: 'Call me when you get to the station.' } },
            { japanese: '宝くじが 当たったら、何を しますか。', reading: 'たからくじが あたったら、なにを しますか。', romaji: 'takarakuji ga atattara, nani o shimasu ka', translation: { 'pt-BR': 'Se ganhasse na loteria, o que você faria?', en: 'What would you do if you won the lottery?' } },
            { japanese: '家に 帰ったら、すぐ 寝ます。', reading: 'いえに かえったら、すぐ ねます。', romaji: 'ie ni kaettara, sugu nemasu', translation: { 'pt-BR': 'Quando chegar em casa, vou dormir na hora.', en: 'As soon as I get home, I will go to bed.' } },
          ],
        },
        {
          kind: 'paragraph',
          text: 'なら responde a algo que a outra pessoa disse ou que está em pauta: “se é assim”, “se é disso que se trata”. Vem depois de substantivo ou da forma comum.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: '京都なら、秋が いいですよ。', reading: 'きょうとなら、あきが いいですよ。', romaji: 'Kyouto nara, aki ga ii desu yo', translation: { 'pt-BR': 'Se é para Kyoto, o outono é uma boa época.', en: 'If it is Kyoto, autumn is a good time.' } },
            { japanese: '日本へ 行くなら、この 本を 読んで ください。', reading: 'にほんへ いくなら、この ほんを よんで ください。', romaji: 'Nihon e iku nara, kono hon o yonde kudasai', translation: { 'pt-BR': 'Se você vai ao Japão, leia este livro.', en: 'If you are going to Japan, read this book.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'たら ou なら?',
          text: 'Com たら, a segunda parte vem depois da primeira: にほんへ いったら é “quando já estiver lá”. Com なら, ela pode vir antes: no último exemplo, o livro é para ler antes de viajar.',
        },
      ],
      quiz: [
        {
          id: 'tara-q1',
          prompt: { 'pt-BR': 'Qual é a forma com たら de たべる?', en: 'What is the たら form of たべる?' },
          options: [ja('たべたら'), ja('たべるら'), ja('たべったら'), ja('たべれたら')],
          answer: 0,
          explanation: 'Passado comum + ら: たべた → たべたら.',
        },
        {
          id: 'tara-q2',
          prompt: { 'pt-BR': 'Qual é a forma com たら de あめ (chuva)?', en: 'What is the たら form of あめ (rain)?' },
          options: [ja('あめだったら'), ja('あめたら'), ja('あめかったら'), ja('あめなったら')],
          answer: 0,
          explanation: 'Com substantivo: あめだった → あめだったら.',
        },
        {
          id: 'tara-q3',
          prompt: { 'pt-BR': 'Complete: “Quando chegar à estação, me ligue.”', en: 'Fill in: “Call me when you get to the station.”' },
          japanese: 'えきに ＿＿、でんわして ください。',
          options: [ja('ついたら'), ja('つくと'), ja('つくなら')],
          answer: 0,
          explanation: 'Algo que vai acontecer, com um pedido depois: たら. と não aceita pedido, e つくなら pediria a ligação antes de você chegar.',
        },
        {
          id: 'tara-q4',
          prompt: { 'pt-BR': 'Complete a resposta de B.', en: 'Complete B’s answer.' },
          japanese: 'A: ラーメンが たべたいです。 B: ラーメン＿＿、あの みせが おいしいですよ。',
          options: [ja('なら'), ja('たら'), ja('と'), ja('ば')],
          answer: 0,
          explanation: 'B responde ao que A disse: “se é ramen que você quer”. Isso é なら.',
        },
        {
          id: 'tara-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'にほんへ いくなら、この ほんを よんで ください。',
          options: [
            { 'pt-BR': 'Se você vai ao Japão, leia este livro (antes de ir).', en: 'If you are going to Japan, read this book (before you go).' },
            { 'pt-BR': 'Quando estiver no Japão, leia este livro.', en: 'When you are in Japan, read this book.' },
            { 'pt-BR': 'Se você foi ao Japão, leia este livro.', en: 'If you went to Japan, read this book.' },
            { 'pt-BR': 'Vá ao Japão e leia este livro.', en: 'Go to Japan and read this book.' },
          ],
          answer: 0,
          explanation: 'Com なら, a leitura pode vir antes da viagem.',
        },
        {
          id: 'tara-q6',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'いえに かえったら、すぐ ねます。',
          options: [
            { 'pt-BR': 'Quando chegar em casa, vou dormir na hora.', en: 'As soon as I get home, I will go to bed.' },
            { 'pt-BR': 'Se eu não voltar para casa, não durmo.', en: 'If I do not go home, I will not sleep.' },
            { 'pt-BR': 'Voltei para casa e dormi.', en: 'I went home and slept.' },
            { 'pt-BR': 'Durmo antes de voltar para casa.', en: 'I sleep before going home.' },
          ],
          answer: 0,
          explanation: 'たら com algo certo de acontecer é “quando”.',
        },
      ],
    },
    // ---------------------------------------------------------------- giving and receiving
    {
      kind: 'lesson',
      id: 'dar-e-receber',
      title: { 'pt-BR': 'Dar e receber: あげる, くれる, もらう', en: 'Giving and receiving: あげる, くれる, もらう' },
      summary: {
        'pt-BR': 'Dei flores, ele me deu um livro, ganhei um presente: quem dá para quem.',
        en: 'I gave flowers, he gave me a book, I got a present: who gives to whom.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'Em japonês, o verbo “dar” muda conforme a direção, e o ponto de referência é você.',
        },
        {
          kind: 'table',
          head: ['Verbo', 'Direção', 'Molde'],
          rows: [
            ['あげる', 'eu (ou alguém) dou para outra pessoa', 'わたしは ともだちに ほんを あげました'],
            ['くれる', 'alguém dá para mim (ou para alguém da minha família)', 'ともだちが わたしに ほんを くれました'],
            ['もらう', 'eu recebo de alguém', 'わたしは ともだちに ほんを もらいました'],
          ],
        },
        {
          kind: 'paragraph',
          text: 'Com もらう, quem dá vem com に ou から. E o わたしに de くれる quase sempre fica de fora: くれる já diz que foi para você.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: '母に 花を あげました。', reading: 'ははに はなを あげました。', romaji: 'haha ni hana o agemashita', translation: { 'pt-BR': 'Dei flores para a minha mãe.', en: 'I gave my mother flowers.' } },
            { japanese: '友だちが 本を くれました。', reading: 'ともだちが ほんを くれました。', romaji: 'tomodachi ga hon o kuremashita', translation: { 'pt-BR': 'Um amigo me deu um livro.', en: 'A friend gave me a book.' } },
            { japanese: '田中さんに お土産を もらいました。', reading: 'たなかさんに おみやげを もらいました。', romaji: 'Tanaka-san ni omiyage o moraimashita', translation: { 'pt-BR': 'Ganhei uma lembrancinha de viagem do Tanaka.', en: 'I got a souvenir from Tanaka.' } },
            { japanese: '父が 時計を くれました。', reading: 'ちちが とけいを くれました。', romaji: 'chichi ga tokei o kuremashita', translation: { 'pt-BR': 'Meu pai me deu um relógio.', en: 'My father gave me a watch.' } },
            { japanese: '誕生日に 何を もらいましたか。', reading: 'たんじょうびに なにを もらいましたか。', romaji: 'tanjoubi ni nani o moraimashita ka', translation: { 'pt-BR': 'O que você ganhou de aniversário?', en: 'What did you get for your birthday?' } },
          ],
        },
        {
          kind: 'tip',
          title: 'O erro mais comum',
          text: 'あげる nunca é para você: ✗ ともだちが わたしに あげました. Quando o presente chega a você, é くれる. Com professores e chefes, você vai ver formas mais educadas: さしあげる (dar), くださる (dar para mim) e いただく (receber).',
        },
      ],
      quiz: [
        {
          id: 'dar-q1',
          prompt: { 'pt-BR': 'Complete: “Meu amigo me deu chocolate.”', en: 'Fill in: “My friend gave me chocolate.”' },
          japanese: 'ともだちが チョコレートを ＿＿。',
          options: [ja('くれました'), ja('あげました'), ja('もらいました')],
          answer: 0,
          explanation: 'O presente veio para você: くれる.',
        },
        {
          id: 'dar-q2',
          prompt: { 'pt-BR': 'Complete: “Dei um presente para a Ana.”', en: 'Fill in: “I gave Ana a present.”' },
          japanese: 'アナさんに プレゼントを ＿＿。',
          options: [ja('あげました'), ja('くれました'), ja('もらいました')],
          answer: 0,
          explanation: 'Você deu para outra pessoa: あげる.',
        },
        {
          id: 'dar-q3',
          prompt: { 'pt-BR': 'Complete: “Recebi uma carta da minha mãe.”', en: 'Fill in: “I got a letter from my mother.”' },
          japanese: 'はは＿＿ てがみを もらいました。',
          options: [ja('に'), ja('を'), ja('で'), ja('へ')],
          answer: 0,
          explanation: 'Com もらう, quem dá vem com に (ou から).',
        },
        {
          id: 'dar-q4',
          prompt: { 'pt-BR': 'Qual frase está errada?', en: 'Which sentence is wrong?' },
          options: [ja('ともだちが わたしに ほんを あげました。'), ja('ともだちが わたしに ほんを くれました。'), ja('わたしは ともだちに ほんを もらいました。'), ja('わたしは ともだちに ほんを あげました。')],
          answer: 0,
          explanation: 'Para você, nunca あげる: quando alguém dá para você, é くれる.',
        },
        {
          id: 'dar-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'ちちが とけいを くれました。',
          options: [
            { 'pt-BR': 'Meu pai me deu um relógio.', en: 'My father gave me a watch.' },
            { 'pt-BR': 'Dei um relógio para o meu pai.', en: 'I gave my father a watch.' },
            { 'pt-BR': 'Ganhei um relógio e dei para o meu pai.', en: 'I got a watch and gave it to my father.' },
            { 'pt-BR': 'Meu pai comprou um relógio.', en: 'My father bought a watch.' },
          ],
          answer: 0,
          explanation: 'くれる: o relógio veio do seu pai para você.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'favores',
      title: { 'pt-BR': 'Favores: てあげる, てくれる, てもらう', en: 'Favours: てあげる, てくれる, てもらう' },
      summary: {
        'pt-BR': 'Um amigo me ajudou, li para a minha irmã, pode abrir a janela?: ações feitas para alguém.',
        en: 'A friend helped me, I read to my sister, could you open the window?: things done for someone.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'Os três verbos da lição anterior também vêm depois da forma て. Aí o que se dá não é um objeto, e sim uma ação: um favor. As direções são as mesmas.',
        },
        {
          kind: 'table',
          head: ['', 'Quem faz o favor', 'Molde'],
          rows: [
            ['てあげる', 'eu, para outra pessoa', 'いもうとに ほんを よんで あげました'],
            ['てくれる', 'alguém, para mim', 'ともだちが てつだって くれました'],
            ['てもらう', 'alguém, e eu recebo o favor', 'ははに ケーキを つくって もらいました'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '妹に 本を 読んで あげました。', reading: 'いもうとに ほんを よんで あげました。', romaji: 'imouto ni hon o yonde agemashita', translation: { 'pt-BR': 'Li um livro para a minha irmã mais nova.', en: 'I read a book to my younger sister.' } },
            { japanese: '友だちが 引っ越しを 手伝って くれました。', reading: 'ともだちが ひっこしを てつだって くれました。', romaji: 'tomodachi ga hikkoshi o tetsudatte kuremashita', translation: { 'pt-BR': 'Um amigo me ajudou na mudança.', en: 'A friend helped me move house.' } },
            { japanese: '母に ケーキを 作って もらいました。', reading: 'ははに ケーキを つくって もらいました。', romaji: 'haha ni keeki o tsukutte moraimashita', translation: { 'pt-BR': 'Minha mãe fez um bolo para mim.', en: 'My mother made a cake for me.' } },
            { japanese: '父に 駅まで 送って もらいました。', reading: 'ちちに えきまで おくって もらいました。', romaji: 'chichi ni eki made okutte moraimashita', translation: { 'pt-BR': 'Meu pai me levou até a estação.', en: 'My father took me to the station.' } },
          ],
        },
        {
          kind: 'paragraph',
          text: 'Para pedir um favor, pergunte na negativa: てくれませんか, ou, mais educado, てもらえませんか.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'ちょっと 手伝って くれませんか。', reading: 'ちょっと てつだって くれませんか。', romaji: 'chotto tetsudatte kuremasen ka', translation: { 'pt-BR': 'Você me ajuda um pouco?', en: 'Could you help me a little?' } },
            { japanese: '窓を 開けて もらえませんか。', reading: 'まどを あけて もらえませんか。', romaji: 'mado o akete moraemasen ka', translation: { 'pt-BR': 'Você poderia abrir a janela?', en: 'Could you open the window, please?' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Cuidado com てあげる',
          text: 'Dizer てあげる para a própria pessoa (もって あげます, “eu carrego para você”) pode soar como se você estivesse fazendo um grande favor. Com professores e chefes, evite; entre amigos, tudo bem.',
        },
      ],
      quiz: [
        {
          id: 'fav-q1',
          prompt: { 'pt-BR': 'Complete: “Meu amigo me ensinou japonês.”', en: 'Fill in: “My friend taught me Japanese.”' },
          japanese: 'ともだちが にほんごを おしえて ＿＿。',
          options: [ja('くれました'), ja('あげました'), ja('もらいました')],
          answer: 0,
          explanation: 'O amigo fez o favor para você, e ele é o sujeito (が): てくれる.',
        },
        {
          id: 'fav-q2',
          prompt: { 'pt-BR': 'Complete: “O Tanaka consertou a minha bicicleta.”', en: 'Fill in: “Tanaka fixed my bicycle for me.”' },
          japanese: 'たなかさんに じてんしゃを なおして ＿＿。',
          options: [ja('もらいました'), ja('くれました'), ja('あげました')],
          answer: 0,
          explanation: 'Quem faz o favor vem com に, e você é quem recebe: てもらう.',
        },
        {
          id: 'fav-q3',
          prompt: { 'pt-BR': 'Complete: “Carreguei a bagagem da minha avó (para ajudá-la).”', en: 'Fill in: “I carried my grandmother’s bags (to help her).”' },
          japanese: 'そぼの にもつを もって ＿＿。',
          options: [ja('あげました'), ja('くれました'), ja('もらいました')],
          answer: 0,
          explanation: 'Você fez o favor para outra pessoa: てあげる.',
        },
        {
          id: 'fav-q4',
          prompt: { 'pt-BR': 'Como pedir com educação “Você poderia abrir a janela?”', en: 'How do you politely ask “Could you open the window?”' },
          options: [ja('まどを あけて もらえませんか。'), ja('まどを あけて あげませんか。'), ja('まどを あけて もらいませんか。'), ja('まどを あけて もらいますか。')],
          answer: 0,
          explanation: 'てもらえませんか (“eu poderia receber o favor de…?”) é um jeito educado de pedir.',
        },
        {
          id: 'fav-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'ちちに えきまで おくって もらいました。',
          options: [
            { 'pt-BR': 'Meu pai me levou até a estação.', en: 'My father took me to the station.' },
            { 'pt-BR': 'Levei meu pai até a estação.', en: 'I took my father to the station.' },
            { 'pt-BR': 'Mandei uma carta para o meu pai da estação.', en: 'I sent my father a letter from the station.' },
            { 'pt-BR': 'Meu pai foi sozinho até a estação.', en: 'My father went to the station alone.' },
          ],
          answer: 0,
          explanation: 'てもらう com ちちに: o pai fez o favor, e você recebeu.',
        },
      ],
    },
    // ---------------------------------------------------------------- passive and causative
    {
      kind: 'lesson',
      id: 'forma-passiva',
      title: { 'pt-BR': 'A voz passiva', en: 'The passive' },
      summary: {
        'pt-BR': 'Fui elogiado, roubaram minha carteira, este templo foi construído há 600 anos.',
        en: 'I was praised, my wallet was stolen, this temple was built 600 years ago.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'Na passiva, quem sofre a ação vira o sujeito, e quem faz vem com に: せんせいに ほめられました, “fui elogiado pelo professor”.',
        },
        {
          kind: 'table',
          head: ['', 'Como formar', 'Exemplos'],
          rows: [
            ['grupo 1', 'o último som vai para a linha do あ, e entra れる (う vira わ)', 'かく → かかれる · よむ → よまれる · いう → いわれる'],
            ['grupo 2', 'tira る, entra られる', 'たべる → たべられる · ほめる → ほめられる'],
            ['irregulares', 'decore', 'する → される · くる → こられる'],
          ],
        },
        {
          kind: 'paragraph',
          text: 'No grupo 2, a passiva é igual à forma potencial: たべられる pode ser “ser comido” ou “conseguir comer”. O contexto resolve.',
        },
        {
          kind: 'paragraph',
          text: 'O japonês usa muito a passiva para contar algo que aconteceu com você, muitas vezes algo ruim (um incômodo ou um prejuízo). O que é seu (o pé, a carteira) fica com を: あしを ふまれました, “pisaram no meu pé”.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: '先生に ほめられました。', reading: 'せんせいに ほめられました。', romaji: 'sensei ni homeraremashita', translation: { 'pt-BR': 'Fui elogiado pelo professor.', en: 'I was praised by the teacher.' } },
            { japanese: '電車で 足を 踏まれました。', reading: 'でんしゃで あしを ふまれました。', romaji: 'densha de ashi o fumaremashita', translation: { 'pt-BR': 'Pisaram no meu pé no trem.', en: 'Someone stepped on my foot on the train.' } },
            { japanese: '泥棒に 財布を 盗まれました。', reading: 'どろぼうに さいふを ぬすまれました。', romaji: 'dorobou ni saifu o nusumaremashita', translation: { 'pt-BR': 'Um ladrão roubou minha carteira.', en: 'A thief stole my wallet.' } },
            { japanese: '帰りに 雨に 降られました。', reading: 'かえりに あめに ふられました。', romaji: 'kaeri ni ame ni furaremashita', translation: { 'pt-BR': 'Peguei chuva na volta.', en: 'I got caught in the rain on the way home.' } },
            { japanese: 'この お寺は 600年前に 建てられました。', reading: 'この おてらは ろっぴゃくねんまえに たてられました。', romaji: 'kono otera wa roppyakunen mae ni tateraremashita', translation: { 'pt-BR': 'Este templo foi construído há 600 anos.', en: 'This temple was built 600 years ago.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Quando quem fez não importa',
          text: 'No último exemplo não se diz quem construiu o templo: ele simplesmente “foi construído”. Esse uso é comum em notícias, placas e textos informativos.',
        },
      ],
      quiz: [
        {
          id: 'pas-q1',
          prompt: { 'pt-BR': 'Qual é a passiva de かく?', en: 'What is the passive of かく?' },
          options: [ja('かかれる'), ja('かける'), ja('かかせる'), ja('かけられる')],
          answer: 0,
          explanation: 'Grupo 1: o く vai para か, e entra れる: かかれる. かける é a forma potencial.',
        },
        {
          id: 'pas-q2',
          prompt: { 'pt-BR': 'Qual é a passiva de いう?', en: 'What is the passive of いう?' },
          options: [ja('いわれる'), ja('いあれる'), ja('いえる'), ja('いわせる')],
          answer: 0,
          explanation: 'Nos verbos em う, o う vira わ: いう → いわれる.',
        },
        {
          id: 'pas-q3',
          prompt: { 'pt-BR': 'Qual é a passiva de する?', en: 'What is the passive of する?' },
          options: [ja('される'), ja('できる'), ja('させる'), ja('しられる')],
          answer: 0,
          explanation: 'する é irregular: される.',
        },
        {
          id: 'pas-q4',
          prompt: { 'pt-BR': 'Complete: “Fui elogiado pelo professor.”', en: 'Fill in: “I was praised by the teacher.”' },
          japanese: 'せんせい＿＿ ほめられました。',
          options: [ja('に'), ja('を'), ja('で'), ja('と')],
          answer: 0,
          explanation: 'Na passiva, quem faz a ação vem com に.',
        },
        {
          id: 'pas-q5',
          prompt: { 'pt-BR': 'Como dizer “Pisaram no meu pé no trem”?', en: 'How do you say “Someone stepped on my foot on the train”?' },
          options: [ja('でんしゃで あしを ふまれました。'), ja('でんしゃで あしを ふみました。'), ja('でんしゃで あしに ふまれました。'), ja('でんしゃで あしを ふませました。')],
          answer: 0,
          explanation: 'A passiva de ふむ é ふまれる, e o pé, que é seu, fica com を.',
        },
        {
          id: 'pas-q6',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'この いえは ひゃくねんまえに たてられました。',
          options: [
            { 'pt-BR': 'Esta casa foi construída há cem anos.', en: 'This house was built a hundred years ago.' },
            { 'pt-BR': 'Esta casa vai ser construída daqui a cem anos.', en: 'This house will be built in a hundred years.' },
            { 'pt-BR': 'Construí esta casa há cem anos.', en: 'I built this house a hundred years ago.' },
            { 'pt-BR': 'Esta casa tem cem quartos.', en: 'This house has a hundred rooms.' },
          ],
          answer: 0,
          explanation: 'たてられました é a passiva de たてる (construir): “foi construída”.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'forma-causativa',
      title: { 'pt-BR': 'A forma causativa: fazer e deixar fazer', en: 'The causative: making and letting someone do' },
      summary: {
        'pt-BR': 'A mãe fez o filho comer verduras; deixe-me pensar; desculpe a demora.',
        en: 'The mother made her son eat vegetables; let me think; sorry to keep you waiting.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'A causativa diz que alguém faz outra pessoa agir, ou deixa que ela aja. O contexto decide qual dos dois.',
        },
        {
          kind: 'table',
          head: ['', 'Como formar', 'Exemplos'],
          rows: [
            ['grupo 1', 'o último som vai para a linha do あ, e entra せる (う vira わ)', 'いく → いかせる · よむ → よませる · まつ → またせる'],
            ['grupo 2', 'tira る, entra させる', 'たべる → たべさせる · かんがえる → かんがえさせる'],
            ['irregulares', 'decore', 'する → させる · くる → こさせる'],
          ],
        },
        {
          kind: 'paragraph',
          text: 'Quem é levado a agir vem com に quando o verbo já tem um objeto com を: こどもに やさいを たべさせる. Com verbos sem objeto, como いく e あそぶ, a pessoa costuma vir com を: こどもを あそばせる.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: '母は 弟に 野菜を 食べさせました。', reading: 'ははは おとうとに やさいを たべさせました。', romaji: 'haha wa otouto ni yasai o tabesasemashita', translation: { 'pt-BR': 'Minha mãe fez meu irmão mais novo comer verduras.', en: 'My mother made my younger brother eat vegetables.' } },
            { japanese: '先生は 学生に 作文を 書かせました。', reading: 'せんせいは がくせいに さくぶんを かかせました。', romaji: 'sensei wa gakusei ni sakubun o kakasemashita', translation: { 'pt-BR': 'O professor fez os alunos escreverem uma redação.', en: 'The teacher had the students write an essay.' } },
            { japanese: '子どもを 公園で 遊ばせました。', reading: 'こどもを こうえんで あそばせました。', romaji: 'kodomo o kouen de asobasemashita', translation: { 'pt-BR': 'Deixei as crianças brincarem no parque.', en: 'I let the children play in the park.' } },
          ],
        },
        {
          kind: 'paragraph',
          text: 'Duas expressões do dia a dia usam a causativa: させて ください, “deixe-me fazer”, e おまたせしました, “desculpe a demora” (ao pé da letra, “fiz você esperar”).',
        },
        {
          kind: 'examples',
          items: [
            { japanese: '少し 考えさせて ください。', reading: 'すこし かんがえさせて ください。', romaji: 'sukoshi kangaesasete kudasai', translation: { 'pt-BR': 'Deixe-me pensar um pouco.', en: 'Let me think about it a little.' } },
            { japanese: 'お待たせしました。', reading: 'おまたせしました。', romaji: 'omatase shimashita', translation: { 'pt-BR': 'Desculpe a demora.', en: 'Sorry to have kept you waiting.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Para pedir permissão',
          text: 'させて ください é um jeito educado de pedir para fazer algo: ここで しゃしんを とらせて ください, “deixe-me tirar uma foto aqui”. É muito usado no trabalho e com quem você não conhece bem.',
        },
      ],
      quiz: [
        {
          id: 'cau-q1',
          prompt: { 'pt-BR': 'Qual é a causativa de いく?', en: 'What is the causative of いく?' },
          options: [ja('いかせる'), ja('いかれる'), ja('いける'), ja('いきさせる')],
          answer: 0,
          explanation: 'Grupo 1: o く vai para か, e entra せる: いかせる. いかれる é a passiva.',
        },
        {
          id: 'cau-q2',
          prompt: { 'pt-BR': 'Qual é a causativa de たべる?', en: 'What is the causative of たべる?' },
          options: [ja('たべさせる'), ja('たべられる'), ja('たべさられる'), ja('たべかせる')],
          answer: 0,
          explanation: 'Grupo 2: tira o る e entra させる.',
        },
        {
          id: 'cau-q3',
          prompt: { 'pt-BR': 'Qual é a causativa de する?', en: 'What is the causative of する?' },
          options: [ja('させる'), ja('される'), ja('しさせる'), ja('できる')],
          answer: 0,
          explanation: 'する é irregular: させる.',
        },
        {
          id: 'cau-q4',
          prompt: { 'pt-BR': 'Complete: “O professor fez os alunos lerem o livro.”', en: 'Fill in: “The teacher had the students read the book.”' },
          japanese: 'せんせいは がくせい＿＿ ほんを よませました。',
          options: [ja('に'), ja('で'), ja('が'), ja('と')],
          answer: 0,
          explanation: 'O verbo já tem objeto (ほんを), então quem é levado a agir vem com に.',
        },
        {
          id: 'cau-q5',
          prompt: { 'pt-BR': 'Complete: “Deixe-me pensar um pouco.”', en: 'Fill in: “Let me think about it a little.”' },
          japanese: 'すこし ＿＿ ください。',
          options: [ja('かんがえさせて'), ja('かんがえられて'), ja('かんがえて'), ja('かんがえさせられて')],
          answer: 0,
          explanation: 'させて ください pede permissão: “deixe-me pensar”. かんがえて ください seria “pense, por favor”.',
        },
        {
          id: 'cau-q6',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'おまたせしました。',
          options: [
            { 'pt-BR': 'Desculpe a demora.', en: 'Sorry to have kept you waiting.' },
            { 'pt-BR': 'Espere um pouco, por favor.', en: 'Please wait a moment.' },
            { 'pt-BR': 'Eu esperei muito.', en: 'I waited a long time.' },
            { 'pt-BR': 'Obrigado por vir.', en: 'Thank you for coming.' },
          ],
          answer: 0,
          explanation: 'É a causativa de まつ: “fiz você esperar”. Diz-se ao chegar atrasado ou ao trazer algo que demorou.',
        },
      ],
    },
    // ---------------------------------------------------------------- forms after て
    {
      kind: 'lesson',
      id: 'shimau-oku',
      title: { 'pt-BR': 'てしまう e ておく: acabar e deixar pronto', en: 'てしまう and ておく: finishing and getting ready' },
      summary: {
        'pt-BR': 'Esqueci o guarda-chuva (que pena), vou reservar antes: o que deu errado e o que fica preparado.',
        en: 'I left my umbrella behind (oh no), I will book it beforehand: what went wrong and what gets prepared.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'てしまう tem dois sentidos. O primeiro é terminar algo por completo. O segundo, mais comum, é lamentar algo que aconteceu sem querer.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: '本を 全部 読んで しまいました。', reading: 'ほんを ぜんぶ よんで しまいました。', romaji: 'hon o zenbu yonde shimaimashita', translation: { 'pt-BR': 'Li o livro inteiro.', en: 'I read the whole book.' } },
            { japanese: '電車に 傘を 忘れて しまいました。', reading: 'でんしゃに かさを わすれて しまいました。', romaji: 'densha ni kasa o wasurete shimaimashita', translation: { 'pt-BR': 'Esqueci o guarda-chuva no trem.', en: 'I left my umbrella on the train.' } },
            { japanese: '財布を なくして しまいました。', reading: 'さいふを なくして しまいました。', romaji: 'saifu o nakushite shimaimashita', translation: { 'pt-BR': 'Perdi a carteira.', en: 'I lost my wallet.' } },
          ],
        },
        {
          kind: 'paragraph',
          text: 'ておく é fazer algo antes, pensando no que vem depois, ou deixar algo como está.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: '旅行の 前に ホテルを 予約して おきます。', reading: 'りょこうの まえに ホテルを よやくして おきます。', romaji: 'ryokou no mae ni hoteru o yoyaku shite okimasu', translation: { 'pt-BR': 'Antes da viagem, vou deixar o hotel reservado.', en: 'I will book the hotel before the trip.' } },
            { japanese: 'パーティーの 前に 飲み物を 買って おきます。', reading: 'パーティーの まえに のみものを かって おきます。', romaji: 'paatii no mae ni nomimono o katte okimasu', translation: { 'pt-BR': 'Vou comprar as bebidas antes da festa.', en: 'I will buy the drinks before the party.' } },
            { japanese: '窓を 開けて おいて ください。', reading: 'まどを あけて おいて ください。', romaji: 'mado o akete oite kudasai', translation: { 'pt-BR': 'Deixe a janela aberta, por favor.', en: 'Please leave the window open.' } },
          ],
        },
        {
          kind: 'table',
          head: ['Forma completa', 'Na conversa'],
          rows: [
            ['わすれて しまった', 'わすれちゃった'],
            ['のんで しまった', 'のんじゃった'],
            ['かって おく', 'かっとく'],
            ['よんで おく', 'よんどく'],
          ],
        },
        {
          kind: 'tip',
          title: 'O jeito da conversa',
          text: 'Entre amigos, てしまう vira ちゃう (でしまう vira じゃう), e ておく vira とく (でおく vira どく). Você vai ouvir isso o tempo todo, mas escreva a forma completa nas provas.',
        },
      ],
      quiz: [
        {
          id: 'shim-q1',
          prompt: { 'pt-BR': 'Complete: “Esqueci o guarda-chuva (que pena).”', en: 'Fill in: “I left my umbrella behind (oh no).”' },
          japanese: 'かさを わすれて ＿＿。',
          options: [ja('しまいました'), ja('おきました'), ja('みました'), ja('あげました')],
          answer: 0,
          explanation: 'Algo que deu errado sem querer: てしまう.',
        },
        {
          id: 'shim-q2',
          prompt: { 'pt-BR': 'Complete: “Antes da viagem, vou reservar o hotel, para já deixar pronto.”', en: 'Fill in: “I will book the hotel beforehand, so it is ready for the trip.”' },
          japanese: 'りょこうの まえに ホテルを よやくして ＿＿。',
          options: [ja('おきます'), ja('ください'), ja('みます'), ja('くれます')],
          answer: 0,
          explanation: 'Fazer antes, pensando no depois: ておく.',
        },
        {
          id: 'shim-q3',
          prompt: { 'pt-BR': 'Como fica わすれて しまった na conversa?', en: 'How does わすれて しまった sound in conversation?' },
          options: [ja('わすれちゃった'), ja('わすれじゃった'), ja('わすれしまった'), ja('わすれてちゃった')],
          answer: 0,
          explanation: 'てしまう vira ちゃう: わすれちゃった.',
        },
        {
          id: 'shim-q4',
          prompt: { 'pt-BR': 'Como fica のんで しまった na conversa?', en: 'How does のんで しまった sound in conversation?' },
          options: [ja('のんじゃった'), ja('のんちゃった'), ja('のみちゃった'), ja('のんでちゃった')],
          answer: 0,
          explanation: 'Quando a forma て termina em で, でしまう vira じゃう: のんじゃった.',
        },
        {
          id: 'shim-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'まどを あけて おいて ください。',
          options: [
            { 'pt-BR': 'Deixe a janela aberta, por favor.', en: 'Please leave the window open.' },
            { 'pt-BR': 'Feche a janela, por favor.', en: 'Please close the window.' },
            { 'pt-BR': 'Não abra a janela, por favor.', en: 'Please do not open the window.' },
            { 'pt-BR': 'Abri a janela sem querer.', en: 'I opened the window by mistake.' },
          ],
          answer: 0,
          explanation: 'ておく também é deixar algo como está: a janela fica aberta.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'miru-koto-ga-aru',
      title: { 'pt-BR': 'てみる e たことがある: experimentar e já ter feito', en: 'てみる and たことがある: trying and having done' },
      summary: {
        'pt-BR': 'Experimentei chá japonês; já comi sushi; nunca fui ao Japão.',
        en: 'I tried Japanese tea; I have eaten sushi; I have never been to Japan.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'Forma て + みる é fazer algo para ver como é: experimentar. みる se conjuga normalmente: みました, みたいです, みて ください.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: '日本の お茶を 飲んで みました。', reading: 'にほんの おちゃを のんで みました。', romaji: 'Nihon no ocha o nonde mimashita', translation: { 'pt-BR': 'Experimentei chá japonês.', en: 'I tried Japanese tea.' } },
            { japanese: '一度 富士山に 登って みたいです。', reading: 'いちど ふじさんに のぼって みたいです。', romaji: 'ichido Fujisan ni nobotte mitai desu', translation: { 'pt-BR': 'Quero tentar subir o monte Fuji uma vez.', en: 'I want to try climbing Mount Fuji once.' } },
            { japanese: 'この ケーキ、食べて みて ください。', reading: 'この ケーキ、たべて みて ください。', romaji: 'kono keeki, tabete mite kudasai', translation: { 'pt-BR': 'Prove este bolo.', en: 'Try this cake.' } },
          ],
        },
        {
          kind: 'paragraph',
          text: 'O passado comum + ことが ある conta uma experiência: “já fiz”. Na negativa, ことが ない (ありません): “nunca fiz”.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'すしを 食べた ことが あります。', reading: 'すしを たべた ことが あります。', romaji: 'sushi o tabeta koto ga arimasu', translation: { 'pt-BR': 'Já comi sushi.', en: 'I have eaten sushi.' } },
            { japanese: '日本へ 行った ことが ありません。', reading: 'にほんへ いった ことが ありません。', romaji: 'Nihon e itta koto ga arimasen', translation: { 'pt-BR': 'Nunca fui ao Japão.', en: 'I have never been to Japan.' } },
            { japanese: '富士山に 登った ことが ありますか。', reading: 'ふじさんに のぼった ことが ありますか。', romaji: 'Fujisan ni nobotta koto ga arimasu ka', translation: { 'pt-BR': 'Você já subiu o monte Fuji?', en: 'Have you ever climbed Mount Fuji?' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Com a forma do dicionário, muda tudo',
          text: 'たべた ことが ある é “já comi”. Mas a forma comum do presente (afirmativa ou negativa) + ことが ある quer dizer “às vezes acontece”: あさごはんを たべない ことが あります, “às vezes não tomo café da manhã”.',
        },
      ],
      quiz: [
        {
          id: 'exp-q1',
          prompt: { 'pt-BR': 'Como dizer “Já comi natto”?', en: 'How do you say “I have eaten natto”?' },
          options: [ja('なっとうを たべた ことが あります。'), ja('なっとうを たべる ことが あります。'), ja('なっとうを たべて ことが あります。'), ja('なっとうを たべた ことを あります。')],
          answer: 0,
          explanation: 'Experiência: passado comum + ことが あります. たべる ことが あります seria “às vezes como”.',
        },
        {
          id: 'exp-q2',
          prompt: { 'pt-BR': 'Como dizer “Nunca fui ao Japão”?', en: 'How do you say “I have never been to Japan”?' },
          options: [ja('にほんへ いった ことが ありません。'), ja('にほんへ いく ことが ありません。'), ja('にほんへ いって ことが ありません。'), ja('にほんへ いった ことが いません。')],
          answer: 0,
          explanation: 'Passado comum + ことが ありません: “nunca fui”.',
        },
        {
          id: 'exp-q3',
          prompt: { 'pt-BR': 'Complete: “Experimentei vestir um quimono.”', en: 'Fill in: “I tried wearing a kimono.”' },
          japanese: 'きものを ＿＿。',
          options: [ja('きて みました'), ja('きた みました'), ja('きて みせました'), ja('きる みました')],
          answer: 0,
          explanation: 'Forma て + みる: きて みました. みせました é “mostrei”.',
        },
        {
          id: 'exp-q4',
          prompt: { 'pt-BR': 'Complete: “Prove, por favor.”', en: 'Fill in: “Please try it.”' },
          japanese: 'どうぞ、たべて ＿＿ ください。',
          options: [ja('みて'), ja('みせて'), ja('みた'), ja('みる')],
          answer: 0,
          explanation: 'みる também vai para a forma て antes de ください: たべて みて ください.',
        },
        {
          id: 'exp-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'あさごはんを たべない ことが あります。',
          options: [
            { 'pt-BR': 'Às vezes não tomo café da manhã.', en: 'Sometimes I skip breakfast.' },
            { 'pt-BR': 'Nunca tomei café da manhã.', en: 'I have never had breakfast.' },
            { 'pt-BR': 'Não pretendo tomar café da manhã.', en: 'I do not plan to have breakfast.' },
            { 'pt-BR': 'Não consigo tomar café da manhã.', en: 'I cannot eat breakfast.' },
          ],
          answer: 0,
          explanation: 'Presente comum (aqui, na negativa: たべない) + ことが ある: “às vezes acontece”.',
        },
      ],
    },
    // ---------------------------------------------------------------- seeming and hearsay
    {
      kind: 'lesson',
      id: 'souda',
      title: { 'pt-BR': 'Os dois そうだ: parece e dizem que', en: 'The two そうだ: looks like and I hear that' },
      summary: {
        'pt-BR': 'Parece gostoso, parece que vai chover, dizem que amanhã chove.',
        en: 'It looks tasty, it looks like rain, I hear it will rain tomorrow.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'そうだ tem dois usos, e a diferença está no que vem antes.',
        },
        {
          kind: 'paragraph',
          text: 'Pelo que se vê: o adjetivo em い sem o い, o adjetivo em な sem o な, ou o verbo na forma ます sem o ます, + そうです. おいしそう é “parece gostoso”; あめが ふりそうです, “parece que vai chover”.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'この ケーキは おいしそうですね。', romaji: 'kono keeki wa oishisou desu ne', translation: { 'pt-BR': 'Este bolo parece gostoso.', en: 'This cake looks delicious.' } },
            { japanese: '雨が 降りそうです。', reading: 'あめが ふりそうです。', romaji: 'ame ga furisou desu', translation: { 'pt-BR': 'Parece que vai chover.', en: 'It looks like it is going to rain.' } },
            { japanese: '田中さんは 元気そうでした。', reading: 'たなかさんは げんきそうでした。', romaji: 'Tanaka-san wa genkisou deshita', translation: { 'pt-BR': 'O Tanaka parecia bem.', en: 'Tanaka looked well.' } },
          ],
        },
        {
          kind: 'paragraph',
          text: 'Pelo que você ouviu: a forma comum inteira + そうです, “dizem que”. Substantivos e adjetivos em な levam だ: あめだそうです.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: '天気予報に よると、明日は 雨だそうです。', reading: 'てんきよほうに よると、あしたは あめだそうです。', romaji: 'tenki yohou ni yoru to, ashita wa ame da sou desu', translation: { 'pt-BR': 'Segundo a previsão do tempo, amanhã vai chover.', en: 'According to the weather forecast, it will rain tomorrow.' } },
            { japanese: '田中さんは 来月 結婚するそうです。', reading: 'たなかさんは らいげつ けっこんするそうです。', romaji: 'Tanaka-san wa raigetsu kekkon suru sou desu', translation: { 'pt-BR': 'Dizem que o Tanaka vai se casar no mês que vem.', en: 'I hear Tanaka is getting married next month.' } },
            { japanese: 'あの 店は おいしいそうです。', reading: 'あの みせは おいしいそうです。', romaji: 'ano mise wa oishii sou desu', translation: { 'pt-BR': 'Dizem que aquele restaurante é bom.', en: 'I hear that restaurant is good.' } },
          ],
        },
        {
          kind: 'table',
          head: ['Parece (pelo que se vê)', 'Dizem que (pelo que ouvi)'],
          rows: [
            ['おいしそうです', 'おいしいそうです'],
            ['あめが ふりそうです', 'あめが ふるそうです'],
            ['げんきそうです', 'げんきだそうです'],
          ],
        },
        {
          kind: 'tip',
          title: 'Duas exceções e uma armadilha',
          text: 'いい e ない ganham さ antes do そう de “parece”: よさそう (parece bom), なさそう (parece que não tem). E かわいそう não quer dizer “parece fofo”: é outra palavra, “coitado”.',
        },
      ],
      quiz: [
        {
          id: 'sou-q1',
          prompt: { 'pt-BR': 'Complete: “Este bolo parece gostoso.”', en: 'Fill in: “This cake looks delicious.”' },
          japanese: 'この ケーキは ＿＿。',
          options: [ja('おいしそうです'), ja('おいしいそうです'), ja('おいしくそうです'), ja('おいしだそうです')],
          answer: 0,
          explanation: 'Pelo que se vê: adjetivo sem o い + そうです. おいしいそうです seria “dizem que é gostoso”.',
        },
        {
          id: 'sou-q2',
          prompt: { 'pt-BR': 'Complete: “Dizem que amanhã vai nevar.”', en: 'Fill in: “I hear it will snow tomorrow.”' },
          japanese: 'あした ゆきが ＿＿。',
          options: [ja('ふるそうです'), ja('ふりそうです'), ja('ふったそうです')],
          answer: 0,
          explanation: 'O que você ouviu: forma comum + そうです. ふりそうです seria “parece que vai nevar”, e ふったそうです, “dizem que nevou”.',
        },
        {
          id: 'sou-q3',
          prompt: { 'pt-BR': '“Parece bom” (pelo que se vê) é:', en: '“Looks good” (from what you see) is:' },
          options: [ja('よさそうです'), ja('いいそうです'), ja('よくそうです'), ja('いさそうです')],
          answer: 0,
          explanation: 'いい ganha さ: よさそう. いいそうです é “dizem que é bom”.',
        },
        {
          id: 'sou-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'たなかさんは らいげつ けっこんするそうです。',
          options: [
            { 'pt-BR': 'Dizem que o Tanaka vai se casar no mês que vem.', en: 'I hear Tanaka is getting married next month.' },
            { 'pt-BR': 'Parece que o Tanaka quer se casar.', en: 'Tanaka seems to want to get married.' },
            { 'pt-BR': 'O Tanaka se casou no mês passado.', en: 'Tanaka got married last month.' },
            { 'pt-BR': 'O Tanaka pretende se casar no mês que vem.', en: 'Tanaka plans to get married next month.' },
          ],
          answer: 0,
          explanation: 'Forma comum (けっこんする) + そうです: algo que você ouviu.',
        },
        {
          id: 'sou-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'にもつが おちそうです。',
          options: [
            { 'pt-BR': 'A bagagem está quase caindo.', en: 'The bag is about to fall.' },
            { 'pt-BR': 'Dizem que a bagagem caiu.', en: 'I hear the bag fell.' },
            { 'pt-BR': 'A bagagem caiu.', en: 'The bag fell.' },
            { 'pt-BR': 'A bagagem é pesada.', en: 'The bag is heavy.' },
          ],
          answer: 0,
          explanation: 'Verbo sem o ます (おち) + そうです: parece que está para acontecer.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'youda-mitai',
      title: { 'pt-BR': 'ようだ e みたい: parece que, como se', en: 'ようだ and みたい: it seems, just like' },
      summary: {
        'pt-BR': 'Parece que não tem ninguém; parece um sonho; fala como uma japonesa.',
        en: 'It seems nobody is in; it is like a dream; she speaks like a Japanese person.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'ようだ e みたいだ dizem o que você conclui a partir de pistas: as luzes estão apagadas, então “parece que não tem ninguém”. みたい é o jeito da conversa; ようだ soa mais formal.',
        },
        {
          kind: 'table',
          head: ['', 'ようだ', 'みたいだ'],
          rows: [
            ['verbo', 'いない ようだ', 'いない みたいだ'],
            ['adjetivo em い', 'さむい ようだ', 'さむい みたいだ'],
            ['adjetivo em な', 'ひまな ようだ', 'ひま みたいだ'],
            ['substantivo', 'ゆめの ようだ', 'ゆめ みたいだ'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '誰も いない ようです。', reading: 'だれも いない ようです。', romaji: 'daremo inai you desu', translation: { 'pt-BR': 'Parece que não tem ninguém.', en: 'It seems nobody is here.' } },
            { japanese: '田中さんは かぜを ひいた ようです。', reading: 'たなかさんは かぜを ひいた ようです。', romaji: 'Tanaka-san wa kaze o hiita you desu', translation: { 'pt-BR': 'Parece que o Tanaka pegou um resfriado.', en: 'It seems Tanaka has caught a cold.' } },
            { japanese: '外は 寒い みたいだよ。', reading: 'そとは さむい みたいだよ。', romaji: 'soto wa samui mitai da yo', translation: { 'pt-BR': 'Parece que lá fora está frio.', en: 'It looks like it is cold outside.' } },
          ],
        },
        {
          kind: 'paragraph',
          text: 'Os dois também comparam: “como”, “parece um”. Antes de um verbo ou adjetivo, viram ように e みたいに.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'まるで 夢の ようです。', reading: 'まるで ゆめの ようです。', romaji: 'marude yume no you desu', translation: { 'pt-BR': 'Parece um sonho.', en: 'It is like a dream.' } },
            { japanese: 'マリアさんは 日本人みたいに 日本語を 話します。', reading: 'マリアさんは にほんじんみたいに にほんごを はなします。', romaji: 'Maria-san wa nihonjin mitai ni nihongo o hanashimasu', translation: { 'pt-BR': 'A Maria fala japonês como uma japonesa.', en: 'Maria speaks Japanese like a Japanese person.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'そうだ, ようだ ou みたい?',
          text: 'O そうだ de “parece” vem do que se vê na hora: おいしそう. ようだ e みたい vêm de uma conclusão a partir de pistas: o restaurante está sempre cheio, então おいしい みたい.',
        },
      ],
      quiz: [
        {
          id: 'you-q1',
          prompt: { 'pt-BR': 'Complete: “Parece um sonho.”', en: 'Fill in: “It is like a dream.”' },
          japanese: 'ゆめ＿＿ ようです。',
          options: [ja('の'), ja('な'), ja('だ'), ja('に')],
          answer: 0,
          explanation: 'Substantivo + の + ようだ: ゆめの ようです.',
        },
        {
          id: 'you-q2',
          prompt: { 'pt-BR': '“Feito criança”, na conversa:', en: '“Like a child”, in conversation:' },
          options: [ja('こどもみたい'), ja('こどものみたい'), ja('こどもなみたい'), ja('こどもだみたい')],
          answer: 0,
          explanation: 'みたい vem direto depois do substantivo, sem の nem だ.',
        },
        {
          id: 'you-q3',
          prompt: { 'pt-BR': 'Complete: “Parece que o Tanaka está livre.”', en: 'Fill in: “It seems Tanaka is free.”' },
          japanese: 'たなかさんは ひま＿＿ ようです。',
          options: [ja('な'), ja('の'), ja('だ'), ja('に')],
          answer: 0,
          explanation: 'Adjetivo em な + な + ようだ: ひまな ようです.',
        },
        {
          id: 'you-q4',
          prompt: { 'pt-BR': 'Complete: “Ela canta como uma cantora profissional.”', en: 'Fill in: “She sings like a professional singer.”' },
          japanese: 'プロの かしゅ＿＿ うたいます。',
          options: [ja('のように'), ja('ように'), ja('なように'), ja('だように')],
          answer: 0,
          explanation: 'Para comparar antes de um verbo: substantivo + の + ように.',
        },
        {
          id: 'you-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'そとは さむい みたいです。',
          options: [
            { 'pt-BR': 'Parece que lá fora está frio.', en: 'It seems cold outside.' },
            { 'pt-BR': 'Lá fora não está frio.', en: 'It is not cold outside.' },
            { 'pt-BR': 'Lá fora vai esfriar.', en: 'It will get cold outside.' },
            { 'pt-BR': 'Quero sair, mesmo com frio.', en: 'I want to go out, even in the cold.' },
          ],
          answer: 0,
          explanation: 'みたい: uma conclusão a partir de pistas, “parece que”.',
        },
      ],
    },
    // ---------------------------------------------------------------- expectation and contrast
    {
      kind: 'lesson',
      id: 'hazu-noni',
      title: { 'pt-BR': 'はずだ e のに: o esperado e o que aconteceu', en: 'はずだ and のに: what should be and what happened' },
      summary: {
        'pt-BR': 'Ele já deve ter chegado; estudei muito e mesmo assim não passei.',
        en: 'He should be home by now; I studied hard and still failed.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'はずだ diz o que você espera com base num motivo: “deve”, “era para”. Vem depois da forma comum; substantivos levam の, e adjetivos em な, な.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: '田中さんは もう 家に 着いた はずです。', reading: 'たなかさんは もう いえに ついた はずです。', romaji: 'Tanaka-san wa mou ie ni tsuita hazu desu', translation: { 'pt-BR': 'O Tanaka já deve ter chegado em casa.', en: 'Tanaka should be home by now.' } },
            { japanese: '今日は 日曜日だから、銀行は 休みの はずです。', reading: 'きょうは にちようびだから、ぎんこうは やすみの はずです。', romaji: 'kyou wa nichiyoubi da kara, ginkou wa yasumi no hazu desu', translation: { 'pt-BR': 'Hoje é domingo, então o banco deve estar fechado.', en: 'Today is Sunday, so the bank should be closed.' } },
            { japanese: '鍵は かばんに 入れた はずなんですが…。', reading: 'かぎは かばんに いれた はずなんですが…。', romaji: 'kagi wa kaban ni ireta hazu nan desu ga…', translation: { 'pt-BR': 'Eu tinha certeza de que pus a chave na bolsa…', en: 'I was sure I put the key in my bag…' } },
          ],
        },
        {
          kind: 'paragraph',
          text: 'のに liga duas partes que não combinam, com um tom de frustração ou surpresa: “e mesmo assim”. Vem depois da forma comum; substantivos e adjetivos em な levam な: にちようびなのに.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'たくさん 勉強したのに、試験に 落ちました。', reading: 'たくさん べんきょうしたのに、しけんに おちました。', romaji: 'takusan benkyou shita noni, shiken ni ochimashita', translation: { 'pt-BR': 'Estudei muito e mesmo assim fui reprovado na prova.', en: 'I studied hard, but I still failed the exam.' } },
            { japanese: '日曜日なのに、会社へ 行かなければ なりません。', reading: 'にちようびなのに、かいしゃへ いかなければ なりません。', romaji: 'nichiyoubi na noni, kaisha e ikanakereba narimasen', translation: { 'pt-BR': 'Mesmo sendo domingo, tenho que ir à empresa.', en: 'Even though it is Sunday, I have to go to the office.' } },
            { japanese: '来る はずなのに、まだ 来ません。', reading: 'くる はずなのに、まだ きません。', romaji: 'kuru hazu na noni, mada kimasen', translation: { 'pt-BR': 'Era para ele vir, e ainda não veio.', en: 'He was supposed to come, but he still has not.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'のに não é só “mas”',
          text: 'のに carrega um sentimento. Para um contraste neutro, use けど ou が. E depois de のに não vem pedido nem convite: ✗ あめなのに、いきましょう.',
        },
      ],
      quiz: [
        {
          id: 'hazu-q1',
          prompt: { 'pt-BR': 'Complete: “Hoje é domingo, então o banco deve estar fechado.”', en: 'Fill in: “Today is Sunday, so the bank should be closed.”' },
          japanese: 'きょうは にちようびだから、ぎんこうは やすみ＿＿ はずです。',
          options: [ja('の'), ja('な'), ja('だ'), ja('に')],
          answer: 0,
          explanation: 'Substantivo + の + はずです.',
        },
        {
          id: 'hazu-q2',
          prompt: { 'pt-BR': 'Complete: “Estudei muito e mesmo assim fui mal.”', en: 'Fill in: “I studied hard and still did badly.”' },
          japanese: 'たくさん べんきょうした＿＿、テストが だめでした。',
          options: [ja('のに'), ja('ので'), ja('から'), ja('ために')],
          answer: 0,
          explanation: 'As duas partes não combinam, e há frustração: のに. ので e から seriam “porque”.',
        },
        {
          id: 'hazu-q3',
          prompt: { 'pt-BR': 'Complete: “Mesmo sendo domingo, tenho trabalho.”', en: 'Fill in: “Even though it is Sunday, I have work.”' },
          japanese: 'にちようび＿＿、しごとが あります。',
          options: [ja('なのに'), ja('のに'), ja('でのに'), ja('ではのに')],
          answer: 0,
          explanation: 'Substantivo + な + のに: にちようびなのに.',
        },
        {
          id: 'hazu-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'たなかさんは もう ついた はずです。',
          options: [
            { 'pt-BR': 'O Tanaka já deve ter chegado.', en: 'Tanaka should have arrived by now.' },
            { 'pt-BR': 'O Tanaka precisa chegar logo.', en: 'Tanaka needs to arrive soon.' },
            { 'pt-BR': 'O Tanaka pretende chegar cedo.', en: 'Tanaka plans to arrive early.' },
            { 'pt-BR': 'Dizem que o Tanaka já chegou.', en: 'I hear Tanaka has already arrived.' },
          ],
          answer: 0,
          explanation: 'はずです: o que você espera, com base num motivo.',
        },
        {
          id: 'hazu-q5',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('あめなのに、いきましょう。'), ja('やくそくしたのに、こなかった。'), ja('さむいのに、Tシャツで でかけた。'), ja('にちようびなのに、しごとが ある。')],
          answer: 0,
          explanation: 'Depois de のに não vem convite. Para “mesmo com chuva, vamos”, diga あめでも、いきましょう.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'nagara-shi',
      title: { 'pt-BR': 'ながら e し: ao mesmo tempo, e além disso', en: 'ながら and し: at the same time, and what is more' },
      summary: {
        'pt-BR': 'Estudo ouvindo música; é barato, é gostoso, então venho sempre.',
        en: 'I study while listening to music; it is cheap, it is tasty, so I come often.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'O verbo na forma ます sem o ます + ながら diz que a mesma pessoa faz duas coisas ao mesmo tempo. A ação principal é a do fim da frase.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: '音楽を 聞きながら 勉強します。', reading: 'おんがくを ききながら べんきょうします。', romaji: 'ongaku o kikinagara benkyou shimasu', translation: { 'pt-BR': 'Estudo ouvindo música.', en: 'I study while listening to music.' } },
            { japanese: 'テレビを 見ながら ご飯を 食べます。', reading: 'テレビを みながら ごはんを たべます。', romaji: 'terebi o minagara gohan o tabemasu', translation: { 'pt-BR': 'Como vendo TV.', en: 'I eat while watching TV.' } },
            { japanese: '歩きながら スマホを 見ないで ください。', reading: 'あるきながら スマホを みないで ください。', romaji: 'arukinagara sumaho o minaide kudasai', translation: { 'pt-BR': 'Não fique olhando o celular enquanto anda.', en: 'Please do not look at your phone while walking.' } },
          ],
        },
        {
          kind: 'paragraph',
          text: 'し, depois da forma comum, junta motivos: “é isso, é aquilo, e por isso…”. Substantivos e adjetivos em な levam だ: しんせつだし. Muitas vezes vem com も.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'この 店は 安いし、おいしいし、よく 来ます。', reading: 'この みせは やすいし、おいしいし、よく きます。', romaji: 'kono mise wa yasui shi, oishii shi, yoku kimasu', translation: { 'pt-BR': 'Este restaurante é barato e gostoso, por isso venho sempre.', en: 'This restaurant is cheap and good, so I come here often.' } },
            { japanese: '雨も 降って いるし、今日は 家に います。', reading: 'あめも ふって いるし、きょうは いえに います。', romaji: 'ame mo futte iru shi, kyou wa ie ni imasu', translation: { 'pt-BR': 'Está chovendo, entre outras coisas, então hoje vou ficar em casa.', en: 'It is raining, among other things, so I am staying home today.' } },
            { japanese: '田中さんは 親切だし、おもしろいです。', reading: 'たなかさんは しんせつだし、おもしろいです。', romaji: 'Tanaka-san wa shinsetsu da shi, omoshiroi desu', translation: { 'pt-BR': 'O Tanaka é gentil e ainda por cima divertido.', en: 'Tanaka is kind, and funny too.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Uma pessoa só',
          text: 'ながら é para uma pessoa fazendo duas coisas. Com duas pessoas não funciona: ✗ わたしが りょうりを つくりながら、ははが テレビを みました. Para isso existem outras estruturas, como あいだ.',
        },
      ],
      quiz: [
        {
          id: 'nag-q1',
          prompt: { 'pt-BR': 'Complete: “Estudo ouvindo música.”', en: 'Fill in: “I study while listening to music.”' },
          japanese: 'おんがくを ＿＿ べんきょうします。',
          options: [ja('ききながら'), ja('きくながら'), ja('きいてながら'), ja('きいたながら')],
          answer: 0,
          explanation: 'Forma ます sem o ます (きき) + ながら.',
        },
        {
          id: 'nag-q2',
          prompt: { 'pt-BR': 'Qual frase significa “Como vendo TV”?', en: 'Which sentence means “I eat while watching TV”?' },
          options: [ja('テレビを みながら ごはんを たべます。'), ja('ごはんを たべながら テレビを みます。'), ja('テレビを みて ごはんを たべながら。')],
          answer: 0,
          explanation: 'A ação principal (comer) vai no fim; a que acompanha (ver TV) leva ながら.',
        },
        {
          id: 'nag-q3',
          prompt: { 'pt-BR': 'Complete: “O Tanaka é gentil, e além disso…”', en: 'Fill in: “Tanaka is kind, and what is more…”' },
          japanese: 'たなかさんは しんせつ＿＿、',
          options: [ja('だし'), ja('し'), ja('なし'), ja('のし')],
          answer: 0,
          explanation: 'Adjetivo em な + だ + し: しんせつだし.',
        },
        {
          id: 'nag-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'やすいし、ちかいし、この みせが すきです。',
          options: [
            { 'pt-BR': 'Gosto desta loja porque é barata e perto.', en: 'I like this shop because it is cheap and close.' },
            { 'pt-BR': 'Esta loja é barata, mas é longe.', en: 'This shop is cheap, but it is far.' },
            { 'pt-BR': 'Quero uma loja barata e perto.', en: 'I want a cheap shop nearby.' },
            { 'pt-BR': 'Esta loja era barata e perto.', en: 'This shop used to be cheap and close.' },
          ],
          answer: 0,
          explanation: 'し junta motivos: barata, perto, e por isso você gosta.',
        },
        {
          id: 'nag-q5',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('わたしが りょうりを つくりながら、ははが テレビを みました。'), ja('おんがくを ききながら はしります。'), ja('コーヒーを のみながら はなしましょう。'), ja('あるきながら たべないで ください。')],
          answer: 0,
          explanation: 'Com ながら, a mesma pessoa faz as duas coisas.',
        },
      ],
    },
  ],
};
