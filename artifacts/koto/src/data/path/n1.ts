import type { PathLevel } from '../../types/path';
// .ts extensions let the content check import this file under plain Node.
import { sameInEveryLocale as ja } from '../../strings/locale.ts';

/**
 * N1: the grammar of the last JLPT level, after N2. Almost all of it belongs to writing and very formal
 * speech, and the lessons say so. Examples are in normal script; every example with kanji carries its
 * kana reading. Tables and quizzes stay in kana, as in N2.
 */
export const n1: PathLevel = {
  id: 'n1',
  badge: 'N1',
  title: { 'pt-BR': 'JLPT N1', en: 'JLPT N1' },
  summary: {
    'pt-BR': 'A gramática do último nível, quase toda da escrita e da fala muito formal: “assim que”, “uma vez que”, concessões formais, sentimentos que não se contêm, extremos, finalidade e proibição, contrastes, tendências, causa e as expressões de discursos, avisos e notícias. Boa parte dela você vai mais ler do que dizer.',
    en: 'The grammar of the last level, nearly all of it written or very formal: “as soon as”, “once…”, formal concession, feelings that cannot be held back, extremes, purpose and prohibition, contrast, tendencies, cause, and the expressions of speeches, notices and news. You will read much of it more often than you say it.',
  },
  tools: [
    { href: '/vocabulario/jlpt/n1', label: { 'pt-BR': 'Estude o vocabulário do N1', en: 'Study the N1 vocabulary' } },
    { href: '/vocabulario/jlpt/n1/estudar', label: { 'pt-BR': 'Revisão espaçada do N1', en: 'N1 spaced review' } },
    { href: '/kanji/treinar', label: { 'pt-BR': 'Treino de kanji', en: 'Kanji practice' } },
    { href: '/vocabulario', label: { 'pt-BR': 'Vocabulário', en: 'Vocabulary' } },
    { href: '/simulados/jlpt-n1-mini', label: { 'pt-BR': 'Simulado N1', en: 'N1 mock exam' } },
  ],
  steps: [
    // ---------------------------------------------------------------- time: as soon as, once, from then on
    {
      kind: 'lesson',
      id: 'nari-ya-inaya',
      title: { 'pt-BR': 'なり, やいなや e がはやいか: assim que', en: 'なり, やいなや and がはやいか: as soon as' },
      summary: {
        'pt-BR': 'Assim que me viu, minha filha começou a chorar; mal o sinal tocou, os alunos saíram correndo; mal se deitou, ele já roncava.',
        en: 'The moment she saw me, my daughter burst into tears; the bell had barely rung when the pupils rushed out; no sooner had he lain down than he was snoring.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'As três formas contam que uma coisa aconteceu logo depois da outra, quase ao mesmo tempo: “assim que”, “mal… e já”. Vêm depois do verbo na forma do dicionário (o が はやいか também aceita a forma た), e todas contam algo que já aconteceu: a segunda parte nunca é um plano, um pedido ou uma ordem. Na conversa, o mais comum é a forma た + とたん(に), com o mesmo sentido.',
        },
        {
          kind: 'paragraph',
          text: 'なり aparece na escrita e também quando alguém narra um fato. As duas ações costumam ser da mesma pessoa, e essa pessoa quase nunca é quem está falando. A segunda ação muitas vezes surpreende: かおを みるなり、なきだした. Por isso, なり não serve para o que você mesmo pretende fazer.',
        },
        {
          kind: 'paragraph',
          text: 'やいなや (ou só や) é da escrita formal, de romances e notícias, e as duas partes podem ter sujeitos diferentes: ベルが なるやいなや、せいとたちが とびだした. が はやいか também é da escrita e realça a pressa; além da forma do dicionário, aceita a forma た. Você vai encontrar essas duas mais na leitura do que na fala.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Registro', 'Observação'],
          rows: [
            ['verbo + なり', 'escrita e narração', 'a mesma pessoa faz as duas ações, e raramente é quem fala'],
            ['verbo + やいなや', 'escrita formal', 'os sujeitos podem ser diferentes'],
            ['verbo + が はやいか', 'escrita', 'realça a pressa; aceita a forma た'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '娘は 私の 顔を 見るなり、泣き出した。', reading: 'むすめは わたしの かおを みるなり、なきだした。', romaji: 'musume wa watashi no kao o miru nari, nakidashita', translation: { 'pt-BR': 'Assim que me viu, minha filha começou a chorar.', en: 'The moment she saw me, my daughter burst into tears.' } },
            { japanese: '父は 帰宅するなり、何も 言わずに 自分の 部屋に こもった。', reading: 'ちちは きたくするなり、なにも いわずに じぶんの へやに こもった。', romaji: 'chichi wa kitaku suru nari, nani mo iwazu ni jibun no heya ni komotta', translation: { 'pt-BR': 'Assim que chegou em casa, meu pai se trancou no quarto sem dizer nada.', en: 'As soon as he got home, my father shut himself in his room without a word.' } },
            { japanese: 'ベルが 鳴るやいなや、生徒たちは 教室を 飛び出した。', reading: 'ベルが なるやいなや、せいとたちは きょうしつを とびだした。', romaji: 'beru ga naru ya ina ya, seitotachi wa kyoushitsu o tobidashita', translation: { 'pt-BR': 'Mal o sinal tocou, os alunos saíram correndo da sala.', en: 'The moment the bell rang, the pupils dashed out of the classroom.' } },
            { japanese: '限定商品は 発売されるやいなや、売り切れた。', reading: 'げんていしょうひんは はつばいされるやいなや、うりきれた。', romaji: 'gentei shouhin wa hatsubai sareru ya ina ya, urikireta', translation: { 'pt-BR': 'O produto de edição limitada esgotou assim que foi lançado.', en: 'The limited-edition product sold out the moment it went on sale.' } },
            { japanese: '彼は 布団に 入るが 早いか、いびきを かき始めた。', reading: 'かれは ふとんに はいるが はやいか、いびきを かきはじめた。', romaji: 'kare wa futon ni hairu ga hayai ka, ibiki o kakihajimeta', translation: { 'pt-BR': 'Mal se deitou, ele já começou a roncar.', en: 'No sooner had he got into bed than he started snoring.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'なり não é para os seus planos',
          text: 'なり conta um fato que já aconteceu, quase sempre com outra pessoa. Para o que você mesmo vai fazer, use たら すぐ: ✗ いえに つくなり、でんわします. O certo é いえに ついたら、すぐ でんわします.',
        },
      ],
      quiz: [
        {
          id: 'nari-q1',
          prompt: { 'pt-BR': 'Complete: “Assim que viu a mãe, a criança começou a chorar.”', en: 'Fill in: “As soon as the child saw its mother, it started crying.”' },
          japanese: 'こどもは ははおやの かおを みる＿＿、なきだした。',
          options: [ja('なり'), ja('ついでに'), ja('ものの')],
          answer: 0,
          explanation: 'Uma ação logo depois da outra, com o mesmo sujeito: なり. ついでに é “aproveitando que”, e ものの é “embora”.',
        },
        {
          id: 'nari-q2',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('わたしは いえに つくなり、ははに でんわします。'), ja('かれは へやに はいるなり、まどを あけた。'), ja('ベルが なるやいなや、せいとたちは きょうしつを とびだした。'), ja('かのじょは てがみを よむなり、わらいだした。')],
          answer: 0,
          explanation: 'なり conta um fato que já aconteceu, não um plano de quem fala. Aqui, use いえに ついたら、すぐ でんわします.',
        },
        {
          id: 'nari-q3',
          prompt: { 'pt-BR': 'Complete: “Mal se deitou, ele já começou a roncar.”', en: 'Fill in: “No sooner had he lain down than he started snoring.”' },
          japanese: 'かれは ふとんに はいる＿＿、いびきを かきはじめた。',
          options: [ja('が はやいか'), ja('ために'), ja('ほど')],
          answer: 0,
          explanation: 'Uma ação logo depois da outra, com destaque para a pressa: が はやいか.',
        },
        {
          id: 'nari-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'むすめは わたしの かおを みるなり、なきだした。',
          options: [
            { 'pt-BR': 'Assim que me viu, minha filha começou a chorar.', en: 'The moment she saw me, my daughter burst into tears.' },
            { 'pt-BR': 'Minha filha chorou o tempo todo enquanto olhava para mim.', en: 'My daughter cried the whole time she was looking at me.' },
            { 'pt-BR': 'Minha filha parou de chorar quando me viu.', en: 'My daughter stopped crying when she saw me.' },
            { 'pt-BR': 'Se me visse, minha filha choraria.', en: 'If she saw me, my daughter would cry.' },
          ],
          answer: 0,
          explanation: 'なり: logo depois de me ver, ela começou a chorar.',
        },
        {
          id: 'nari-q5',
          prompt: { 'pt-BR': 'Complete: “O produto novo esgotou assim que foi lançado.”', en: 'Fill in: “The new product sold out the moment it went on sale.”' },
          japanese: 'しんしょうひんは はつばいされる＿＿、うりきれた。',
          options: [ja('やいなや'), ja('からには'), ja('うえで')],
          answer: 0,
          explanation: 'No momento em que foi lançado, esgotou: やいなや, da escrita formal.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'ga-saigo',
      title: { 'pt-BR': 'がさいご, たらさいご e をさかいに: depois disso, não tem volta', en: 'がさいご, たらさいご and をさかいに: once it happens, there is no going back' },
      summary: {
        'pt-BR': 'Quem se perde nesta floresta não sai mais; quando meu pai começa a falar de pesca, não para; depois daquele dia, ela passou a correr toda manhã.',
        en: 'Once you get lost in this forest, you never get out; once my father starts talking about fishing, he does not stop; from that day on, she started running every morning.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'が さいご e たら さいご querem dizer “uma vez que…, já era”: feito aquilo, vem uma situação que não tem volta ou foge do controle, quase sempre ruim. As duas vêm depois do verbo na forma た: いったが さいご, いったら さいご. が さいご é mais da escrita; たら さいご aparece também na conversa.',
        },
        {
          kind: 'paragraph',
          text: 'A segunda parte costuma vir com palavras fortes, como にどと, ぜったい e ない: いちど はじめたら さいご、やめられない.',
        },
        {
          kind: 'paragraph',
          text: 'を さかいに vem depois de um substantivo, um ponto no tempo ou um acontecimento, e diz que dali em diante algo mudou: その ひを さかいに, じこを さかいに. Também se diz を さかいに して. É um pouco formal e aparece muito em relatos e notícias.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Exemplo'],
          rows: [
            ['verbo た + が さいご', 'uma vez que…, não tem volta (escrita)', 'まよいこんだが さいご'],
            ['verbo た + ら さいご', 'o mesmo, mais comum na conversa', 'はじめたら さいご'],
            ['substantivo + を さかいに', 'dali em diante (uma mudança)', 'その ひを さかいに'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'この 森は 一度 迷い込んだが 最後、二度と 出られないと 言われて いる。', reading: 'この もりは いちど まよいこんだが さいご、にどと でられないと いわれて いる。', romaji: 'kono mori wa ichido mayoikonda ga saigo, nido to derarenai to iwarete iru', translation: { 'pt-BR': 'Dizem que quem se perde nesta floresta nunca mais consegue sair.', en: 'They say that once you get lost in this forest, you can never get out again.' } },
            { japanese: '父は 釣りの 話を 始めたら 最後、何時間でも 止まらない。', reading: 'ちちは つりの はなしを はじめたら さいご、なんじかんでも とまらない。', romaji: 'chichi wa tsuri no hanashi o hajimetara saigo, nanjikan demo tomaranai', translation: { 'pt-BR': 'Quando meu pai começa a falar de pesca, fica horas sem parar.', en: 'Once my father starts talking about fishing, he goes on for hours.' } },
            { japanese: 'ネットに 一度 写真を 載せたが 最後、完全に 消す ことは できない。', reading: 'ネットに いちど しゃしんを のせたが さいご、かんぜんに けす ことは できない。', romaji: 'netto ni ichido shashin o noseta ga saigo, kanzen ni kesu koto wa dekinai', translation: { 'pt-BR': 'Depois que você posta uma foto na internet, nunca mais consegue apagá-la por completo.', en: 'Once you post a photo online, you can never delete it completely.' } },
            { japanese: 'その 日を 境に、彼女は 毎朝 走る ように なった。', reading: 'その ひを さかいに、かのじょは まいあさ はしる ように なった。', romaji: 'sono hi o sakai ni, kanojo wa maiasa hashiru you ni natta', translation: { 'pt-BR': 'A partir daquele dia, ela passou a correr toda manhã.', en: 'From that day on, she started running every morning.' } },
            { japanese: '彼は その 事故を 境に、車の 運転を やめた。', reading: 'かれは その じこを さかいに、くるまの うんてんを やめた。', romaji: 'kare wa sono jiko o sakai ni, kuruma no unten o yameta', translation: { 'pt-BR': 'Depois daquele acidente, ele parou de dirigir.', en: 'After that accident, he gave up driving.' } },
            { japanese: '駅の 開業を 境に、町の 様子は 大きく 変わった。', reading: 'えきの かいぎょうを さかいに、まちの ようすは おおきく かわった。', romaji: 'eki no kaigyou o sakai ni, machi no yousu wa ookiku kawatta', translation: { 'pt-BR': 'Com a inauguração da estação, a cidade mudou muito.', en: 'With the opening of the station, the town changed a great deal.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Sempre com a forma た',
          text: 'が さいご e たら さいご pedem o verbo na forma た, mesmo quando a frase fala do que ainda pode acontecer: ✗ いうが さいご. O certo é いったが さいご, “depois que você diz, não tem volta”.',
        },
      ],
      quiz: [
        {
          id: 'saigo-q1',
          prompt: { 'pt-BR': 'Complete: “Quem entra nesta floresta nunca mais sai.”', en: 'Fill in: “Once you enter this forest, you never get out again.”' },
          japanese: 'この もりは いちど はいった＿＿、にどと でられない。',
          options: [ja('が さいご'), ja('ついでに'), ja('わりに')],
          answer: 0,
          explanation: 'Uma vez feito, não tem volta: forma た + が さいご.',
        },
        {
          id: 'saigo-q2',
          prompt: { 'pt-BR': 'Complete: “Quando meu pai começa a falar de pesca, não para mais.”', en: 'Fill in: “Once my father starts talking about fishing, he does not stop.”' },
          japanese: 'ちちは つりの はなしを ＿＿ さいご、なんじかんでも とまらない。',
          options: [ja('はじめたら'), ja('はじめると'), ja('はじめれば'), ja('はじめる')],
          answer: 0,
          explanation: 'A forma é fixa: たら さいご. Com と, ば ou a forma do dicionário, não funciona.',
        },
        {
          id: 'saigo-q3',
          prompt: { 'pt-BR': 'Complete: “A partir daquele dia, ela passou a correr toda manhã.”', en: 'Fill in: “From that day on, she started running every morning.”' },
          japanese: 'その ひ＿＿、かのじょは まいあさ はしる ように なった。',
          options: [ja('を さかいに'), ja('を めぐって'), ja('に かんして')],
          answer: 0,
          explanation: 'Um ponto no tempo, e uma mudança a partir dele: を さかいに.',
        },
        {
          id: 'saigo-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'かれは その じこを さかいに、くるまを うんてんしなく なった。',
          options: [
            { 'pt-BR': 'Depois daquele acidente, ele deixou de dirigir.', en: 'After that accident, he stopped driving.' },
            { 'pt-BR': 'Pouco antes do acidente, ele tinha parado de dirigir.', en: 'Shortly before the accident, he had stopped driving.' },
            { 'pt-BR': 'Ele sofreu o acidente porque dirigia mal.', en: 'He had the accident because he drove badly.' },
            { 'pt-BR': 'Mesmo depois do acidente, ele continua dirigindo.', en: 'Even after the accident, he still drives.' },
          ],
          answer: 0,
          explanation: 'を さかいに: a partir do acidente, algo mudou.',
        },
        {
          id: 'saigo-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'いちど うそを ついたが さいご、もう しんじて もらえない。',
          options: [
            { 'pt-BR': 'Depois que você mente uma vez, ninguém mais acredita em você.', en: 'Once you have lied, nobody believes you any more.' },
            { 'pt-BR': 'Se mentir só uma vez, tudo bem.', en: 'Lying just once is fine.' },
            { 'pt-BR': 'A última mentira foi a pior de todas.', en: 'The last lie was the worst of all.' },
            { 'pt-BR': 'Por fim, ele parou de mentir.', en: 'In the end, he stopped lying.' },
          ],
          answer: 0,
          explanation: 'が さいご: feito aquilo (mentir), não tem volta. さいご aqui não é “a última vez”.',
        },
      ],
    },
    // ---------------------------------------------------------------- limits and concession
    {
      kind: 'lesson',
      id: 'made-mo-nai',
      title: { 'pt-BR': 'までもない, ないまでも e までだ: nem precisa, pelo menos, é só', en: 'までもない, ないまでも and までだ: no need, at least, simply' },
      summary: {
        'pt-BR': 'Nem é preciso dizer que a saúde vem primeiro; não precisa ser todo dia, mas pelo menos uma vez por semana; se o trem não andar, é só voltar a pé.',
        en: 'Needless to say, health comes first; not every day, but at least once a week; if the trains are not running, I will simply walk home.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'までも ない vem depois do verbo na forma do dicionário e diz que algo é tão óbvio ou tão pequeno que nem é preciso fazer: “nem precisa”. いうまでも ない, “nem é preciso dizer”, é a mais comum; no começo da frase, vira いうまでも なく. É formal, mas いうまでも ない também aparece na conversa.',
        },
        {
          kind: 'paragraph',
          text: 'ないまでも vem depois da forma ない: “mesmo sem chegar a…, pelo menos…”. Primeiro um nível alto, que você desiste de exigir; depois um nível mais baixo, que você ainda quer: まいにちとは いわないまでも、しゅうに いちどは. A segunda parte costuma ter せめて, すくなくとも ou 〜は, e terminar num desejo, conselho ou obrigação. É da escrita e da fala cuidadosa.',
        },
        {
          kind: 'paragraph',
          text: 'までだ (ou までの ことだ) tem dois usos. Com a forma do dicionário, é uma decisão firme: “é só fazer isso, não há outro jeito”, muitas vezes depois de なら ou ても: だめなら、もう いちど やるまでだ. Com a forma た, diminui o que se fez: “só fiz isso, nada mais”: きかれたから こたえたまでです. Soa firme e um pouco formal.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Exemplo'],
          rows: [
            ['る + までも ない', 'nem precisa (é óbvio, é pouco)', 'いうまでも ない'],
            ['ない + までも', 'mesmo sem chegar a…, pelo menos', 'まいにちとは いわないまでも'],
            ['る + までだ', 'é só fazer isso (decisão)', 'あるいて かえるまでだ'],
            ['た + までだ', 'só fiz isso, nada mais', 'こたえたまでです'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '言うまでも なく、健康は 何よりも 大切だ。', reading: 'いうまでも なく、けんこうは なによりも たいせつだ。', romaji: 'iu made mo naku, kenkou wa nani yori mo taisetsu da', translation: { 'pt-BR': 'Nem é preciso dizer: a saúde é o mais importante de tudo.', en: 'Needless to say, health matters more than anything.' } },
            { japanese: 'この 程度の 傷なら、病院に 行くまでも ない。', reading: 'この ていどの きずなら、びょういんに いくまでも ない。', romaji: 'kono teido no kizu nara, byouin ni iku made mo nai', translation: { 'pt-BR': 'Um machucado desses nem precisa de hospital.', en: 'A cut like this does not even need a trip to the hospital.' } },
            { japanese: '毎日とは 言わないまでも、週に 一度は 運動した ほうが いい。', reading: 'まいにちとは いわないまでも、しゅうに いちどは うんどうした ほうが いい。', romaji: 'mainichi to wa iwanai made mo, shuu ni ichido wa undou shita hou ga ii', translation: { 'pt-BR': 'Não digo todo dia, mas é bom se exercitar pelo menos uma vez por semana.', en: 'Maybe not every day, but you should exercise at least once a week.' } },
            { japanese: '優勝は できないまでも、決勝には 進みたい。', reading: 'ゆうしょうは できないまでも、けっしょうには すすみたい。', romaji: 'yuushou wa dekinai made mo, kesshou ni wa susumitai', translation: { 'pt-BR': 'Mesmo que não dê para ser campeão, quero pelo menos chegar à final.', en: 'Even if we cannot win the title, I want to at least reach the final.' } },
            { japanese: '電車が 動かないなら、歩いて 帰るまでだ。', reading: 'でんしゃが うごかないなら、あるいて かえるまでだ。', romaji: 'densha ga ugokanai nara, aruite kaeru made da', translation: { 'pt-BR': 'Se o trem não andar, é só voltar a pé.', en: 'If the trains are not running, I will simply walk home.' } },
            { japanese: '聞かれたから 答えたまでの ことです。', reading: 'きかれたから こたえたまでの ことです。', romaji: 'kikareta kara kotaeta made no koto desu', translation: { 'pt-BR': 'Só respondi porque me perguntaram, nada mais.', en: 'I only answered because I was asked, that is all.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'までも ない ou ないまでも?',
          text: 'As duas têm まで, も e ない, mas em ordem diferente, e o verbo muda de forma. いうまでも ない é “nem é preciso dizer”. いわないまでも é “sem chegar a dizer”: まいにちとは いわないまでも, “não digo todo dia, mas…”.',
        },
      ],
      quiz: [
        {
          id: 'made-q1',
          prompt: { 'pt-BR': 'Complete: “Nem é preciso dizer: a saúde é o mais importante.”', en: 'Fill in: “Needless to say, health is what matters most.”' },
          japanese: 'いう＿＿、けんこうは なによりも たいせつだ。',
          options: [ja('までも なく'), ja('ばかりか'), ja('からには')],
          answer: 0,
          explanation: 'いうまでも なく: “nem é preciso dizer”, no começo da frase.',
        },
        {
          id: 'made-q2',
          prompt: { 'pt-BR': 'Complete: “Não precisa ser todo dia, mas dê notícias pelo menos uma vez por semana.”', en: 'Fill in: “Not necessarily every day, but get in touch at least once a week.”' },
          japanese: 'まいにちとは いわ＿＿、しゅうに いちどは れんらくして ほしい。',
          options: [ja('ないまでも'), ja('ないうちに'), ja('なければ')],
          answer: 0,
          explanation: 'Desisto do nível alto (todo dia) e peço um mais baixo: ないまでも.',
        },
        {
          id: 'made-q3',
          prompt: { 'pt-BR': 'Complete: “Se o trem não andar, é só voltar a pé.”', en: 'Fill in: “If the trains are not running, I will simply walk home.”' },
          japanese: 'でんしゃが うごかないなら、あるいて かえる＿＿。',
          options: [ja('までだ'), ja('までも ない'), ja('ものか')],
          answer: 0,
          explanation: 'Uma decisão firme, sem outra saída: forma do dicionário + までだ. までも ない seria “nem precisa voltar a pé”.',
        },
        {
          id: 'made-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'きかれたから こたえたまでです。',
          options: [
            { 'pt-BR': 'Só respondi porque me perguntaram, nada mais.', en: 'I only answered because I was asked, that is all.' },
            { 'pt-BR': 'Respondi só até onde me perguntaram.', en: 'I answered only as far as I was asked.' },
            { 'pt-BR': 'Não foi preciso responder.', en: 'There was no need to answer.' },
            { 'pt-BR': 'Vou responder quando me perguntarem.', en: 'I will answer when I am asked.' },
          ],
          answer: 0,
          explanation: 'Forma た + までだ: só fiz isso, sem outra intenção.',
        },
        {
          id: 'made-q5',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('いったまでも なく、けんこうは たいせつだ。'), ja('この ていどの きずなら、びょういんに いくまでも ない。'), ja('ゆうしょうは できないまでも、けっしょうには すすみたい。'), ja('だめなら、もう いちど やるまでだ。')],
          answer: 0,
          explanation: 'までも ない vem depois da forma do dicionário: いうまでも なく.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'to-ie-domo',
      title: { 'pt-BR': 'といえども, とはいえ e たところで: mesmo sendo, ainda assim, não adianta', en: 'といえども, とはいえ and たところで: even, that said, it would be no use' },
      summary: {
        'pt-BR': 'Mesmo criança tem que seguir as regras; já é primavera, mas ainda faz frio; mesmo correndo agora, não dá tempo.',
        en: 'Even children must follow the rules; it is spring, but still cold; even if you hurried now, you would not make it.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'と いえども é “mesmo sendo”, “por mais que seja”. O que vem antes pareceria uma exceção, e a segunda parte diz que a regra vale assim mesmo: こどもと いえども、ルールは まもらなければ ならない. Vem depois de substantivo, sem だ, ou da forma comum. É muito formal: textos, discursos, regulamentos.',
        },
        {
          kind: 'paragraph',
          text: 'とは いえ é “embora seja”, “dito isso”: você admite o que vem antes, mas a realidade não acompanha. Vem depois da forma comum; substantivo e adjetivo em な entram direto ou com だ: はるとは いえ, はるだとは いえ. Também abre uma frase, sozinho: とは いえ、… É um pouco formal e aparece muito em textos e na fala cuidadosa.',
        },
        {
          kind: 'paragraph',
          text: 'た ところで vem depois do verbo na forma た: “mesmo que você fizesse isso, não adiantaria”. A segunda parte é um julgamento negativo, com ない, むだだ ou だろう, e muitas vezes a frase começa com いくら ou どんなに. Ao contrário das outras duas, é comum também na conversa.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Registro'],
          rows: [
            ['と いえども', 'mesmo sendo (a regra vale)', 'muito formal'],
            ['とは いえ', 'embora, dito isso', 'um pouco formal'],
            ['た ところで', 'mesmo que fizesse, não adiantaria', 'conversa e escrita'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '子どもと いえども、ルールは 守らなければ ならない。', reading: 'こどもと いえども、ルールは まもらなければ ならない。', romaji: 'kodomo to iedomo, ruuru wa mamoranakereba naranai', translation: { 'pt-BR': 'Mesmo sendo criança, tem que seguir as regras.', en: 'Even a child has to follow the rules.' } },
            { japanese: 'プロと いえども、緊張する ことは ある。', reading: 'プロと いえども、きんちょうする ことは ある。', romaji: 'puro to iedomo, kinchou suru koto wa aru', translation: { 'pt-BR': 'Até um profissional fica nervoso às vezes.', en: 'Even professionals get nervous sometimes.' } },
            { japanese: '春とは いえ、朝晩は まだ 寒い。', reading: 'はるとは いえ、あさばんは まだ さむい。', romaji: 'haru to wa ie, asaban wa mada samui', translation: { 'pt-BR': 'Já é primavera, mas de manhã e à noite ainda faz frio.', en: 'It may be spring, but mornings and evenings are still cold.' } },
            { japanese: '計画は 順調だ。とは いえ、油断は できない。', reading: 'けいかくは じゅんちょうだ。とは いえ、ゆだんは できない。', romaji: 'keikaku wa junchou da. to wa ie, yudan wa dekinai', translation: { 'pt-BR': 'O plano vai bem. Ainda assim, não dá para relaxar.', en: 'The plan is on track. That said, we cannot let our guard down.' } },
            { japanese: '今から 急いだ ところで、もう 間に合わない。', reading: 'いまから いそいだ ところで、もう まにあわない。', romaji: 'ima kara isoida tokoro de, mou maniawanai', translation: { 'pt-BR': 'Mesmo que você se apresse agora, já não dá tempo.', en: 'Even if you hurry now, you will not make it.' } },
            { japanese: 'いくら 説明した ところで、彼は 納得しないだろう。', reading: 'いくら せつめいした ところで、かれは なっとくしないだろう。', romaji: 'ikura setsumei shita tokoro de, kare wa nattoku shinai darou', translation: { 'pt-BR': 'Por mais que você explique, ele não vai se convencer.', en: 'No matter how much you explain, he will not be convinced.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'た ところで não conta sucesso',
          text: 'A segunda parte de た ところで diz que não adianta. Para um resultado que deu certo, não serve: ✗ いそいだ ところで、まにあった. O certo é いそいだので、まにあった.',
        },
      ],
      quiz: [
        {
          id: 'iedomo-q1',
          prompt: { 'pt-BR': 'Complete: “Mesmo sendo criança, tem que seguir as regras.”', en: 'Fill in: “Even a child has to follow the rules.”' },
          japanese: 'こども＿＿、ルールは まもらなければ ならない。',
          options: [ja('と いえども'), ja('の わりに'), ja('ついでに')],
          answer: 0,
          explanation: 'Algo que pareceria exceção, mas a regra vale: と いえども.',
        },
        {
          id: 'iedomo-q2',
          prompt: { 'pt-BR': 'Complete: “Já é primavera, mas ainda faz frio.”', en: 'Fill in: “It may be spring, but it is still cold.”' },
          japanese: 'はる＿＿、まだ さむい。',
          options: [ja('とは いえ'), ja('と して'), ja('に そって')],
          answer: 0,
          explanation: 'Admito que é primavera, mas a realidade não acompanha: とは いえ.',
        },
        {
          id: 'iedomo-q3',
          prompt: { 'pt-BR': 'Complete: “Mesmo que você se apresse agora, não dá tempo.”', en: 'Fill in: “Even if you hurry now, you will not make it.”' },
          japanese: 'いまから ＿＿ ところで、まにあわない。',
          options: [ja('いそいだ'), ja('いそぐ'), ja('いそいで'), ja('いそげば')],
          answer: 0,
          explanation: 'た ところで pede a forma た: いそいだ ところで.',
        },
        {
          id: 'iedomo-q4',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('いそいだ ところで、まにあった。'), ja('いまから いそいだ ところで、まにあわない。'), ja('プロと いえども、ミスを する ことは ある。'), ja('きゅうじつとは いえ、しごとの メールが きに なる。')],
          answer: 0,
          explanation: 'た ところで é para o que não adiantaria. Para um resultado bom, use ので: いそいだので、まにあった.',
        },
        {
          id: 'iedomo-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'けいかくは じゅんちょうだ。とは いえ、ゆだんは できない。',
          options: [
            { 'pt-BR': 'O plano vai bem. Ainda assim, não dá para relaxar.', en: 'The plan is on track. That said, we cannot relax.' },
            { 'pt-BR': 'Como o plano vai bem, podemos relaxar.', en: 'Since the plan is on track, we can relax.' },
            { 'pt-BR': 'Dizem que o plano vai bem, mas é mentira.', en: 'They say the plan is on track, but it is a lie.' },
            { 'pt-BR': 'O plano não vai bem, então estamos preocupados.', en: 'The plan is not going well, so we are worried.' },
          ],
          answer: 0,
          explanation: 'とは いえ no começo da frase: “dito isso”, “ainda assim”.',
        },
      ],
    },
    // ---------------------------------------------------------------- feelings and extremes
    {
      kind: 'lesson',
      id: 'te-yamanai',
      title: { 'pt-BR': 'てやまない, をきんじえない e ずにはおかない: sentimentos que não se contêm', en: 'てやまない, をきんじえない and ずにはおかない: feelings that cannot be held back' },
      summary: {
        'pt-BR': 'Desejo de coração o sucesso de todos; não pude conter a compaixão; este filme vai emocionar quem o assistir.',
        en: 'I sincerely wish you all success; I could not help feeling for them; this film is bound to move anyone who sees it.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'て やまない vem depois da forma て de verbos de sentimento, como ねがう, いのる, あいする e きたいする: “nunca deixar de desejar, de amar”. É da escrita e de discursos e cartas formais, muitas vezes no final: ねがって やみません. Também descreve um sentimento profundo e duradouro de alguém: かれが あいして やまない まち.',
        },
        {
          kind: 'paragraph',
          text: 'を きんじえない vem depois de um substantivo de emoção, como どうじょう, いかり, おどろき ou なみだ: “não consigo conter”. きんじる é “proibir”, e えない é “não conseguir”: não consigo me proibir de sentir. É muito formal e quase só aparece na escrita.',
        },
        {
          kind: 'paragraph',
          text: 'ずには おかない vem depois da forma ない sem o ない (する vira せずには おかない) e tem dois usos. Algo vai com certeza provocar uma reação, e aí o sujeito costuma ser uma obra, uma fala ou um fato: みる ひとを かんどうさせずには おかない. Ou alguém está decidido a fazer algo custe o que custar: こんどこそ、ほんとうの ことを いわせずには おかない. ないでは おかない quer dizer o mesmo. É da escrita.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Exemplo'],
          rows: [
            ['verbo て + やまない', 'nunca deixar de (desejar, amar)', 'ねがって やみません'],
            ['substantivo + を きんじえない', 'não conseguir conter (uma emoção)', 'どうじょうを きんじえない'],
            ['ず + には おかない', 'com certeza provoca; não deixa de fazer', 'かんどうさせずには おかない'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '皆様の ご健康と ご活躍を 心から 願って やみません。', reading: 'みなさまの ごけんこうと ごかつやくを こころから ねがって やみません。', romaji: 'minasama no gokenkou to gokatsuyaku o kokoro kara negatte yamimasen', translation: { 'pt-BR': 'Desejo de coração saúde e sucesso a todos vocês.', en: 'I sincerely wish you all good health and every success.' } },
            { japanese: '彼は 生涯、故郷の 海を 愛して やまなかった。', reading: 'かれは しょうがい、こきょうの うみを あいして やまなかった。', romaji: 'kare wa shougai, kokyou no umi o aishite yamanakatta', translation: { 'pt-BR': 'Ele nunca deixou de amar o mar de sua terra natal, a vida inteira.', en: 'All his life, he never stopped loving the sea of his hometown.' } },
            { japanese: '被害者の 話を 聞き、同情を 禁じ得なかった。', reading: 'ひがいしゃの はなしを きき、どうじょうを きんじえなかった。', romaji: 'higaisha no hanashi o kiki, doujou o kinjienakatta', translation: { 'pt-BR': 'Ao ouvir o relato das vítimas, não pude conter a compaixão.', en: 'Hearing the victims’ story, I could not help feeling for them.' } },
            { japanese: '行政の 対応の 遅さには、怒りを 禁じ得ない。', reading: 'ぎょうせいの たいおうの おそさには、いかりを きんじえない。', romaji: 'gyousei no taiou no ososa ni wa, ikari o kinjienai', translation: { 'pt-BR': 'Não consigo conter a raiva diante da lentidão das autoridades.', en: 'I cannot help feeling angry at how slowly the authorities have responded.' } },
            { japanese: 'この 作品は 見る 人を 感動させずには おかないだろう。', reading: 'この さくひんは みる ひとを かんどうさせずには おかないだろう。', romaji: 'kono sakuhin wa miru hito o kandou sasezu ni wa okanai darou', translation: { 'pt-BR': 'Esta obra com certeza vai emocionar quem a vir.', en: 'This work is bound to move everyone who sees it.' } },
            { japanese: '彼の 無責任な 発言は、国民の 反発を 招かずには おかないだろう。', reading: 'かれの むせきにんな はつげんは、こくみんの はんぱつを まねかずには おかないだろう。', romaji: 'kare no musekinin na hatsugen wa, kokumin no hanpatsu o manekazu ni wa okanai darou', translation: { 'pt-BR': 'Essa declaração irresponsável dele com certeza vai provocar a revolta da população.', en: 'His irresponsible remark is bound to provoke a public backlash.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'ずには おかない ou ずには いられない?',
          text: 'ずには いられない é o que você mesmo não consegue deixar de fazer: わらわずには いられなかった, “não consegui segurar o riso”. ずには おかない é o que algo provoca nos outros, ou uma decisão firme. Para a sua própria vontade, não serve: ✗ おかしくて、わらわずには おかなかった.',
        },
      ],
      quiz: [
        {
          id: 'yama-q1',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'かれは こきょうの うみを あいして やまなかった。',
          options: [
            { 'pt-BR': 'Ele nunca deixou de amar o mar de sua terra.', en: 'He never stopped loving the sea of his hometown.' },
            { 'pt-BR': 'Ele deixou de amar o mar de sua terra.', en: 'He stopped loving the sea of his hometown.' },
            { 'pt-BR': 'Ele nunca amou o mar de sua terra.', en: 'He never loved the sea of his hometown.' },
            { 'pt-BR': 'O mar de sua terra nunca ficava calmo.', en: 'The sea of his hometown was never calm.' },
          ],
          answer: 0,
          explanation: 'て やまない: o sentimento não para nunca.',
        },
        {
          id: 'yama-q2',
          prompt: { 'pt-BR': 'Complete: “Ao ouvir a história, não pude conter a compaixão.”', en: 'Fill in: “Hearing the story, I could not help feeling sympathy.”' },
          japanese: 'はなしを きいて、どうじょう＿＿ きんじえなかった。',
          options: [ja('を'), ja('が'), ja('に'), ja('で')],
          answer: 0,
          explanation: 'O substantivo de emoção leva を: どうじょうを きんじえない.',
        },
        {
          id: 'yama-q3',
          prompt: { 'pt-BR': 'Complete: “Este filme com certeza vai emocionar quem o assistir.”', en: 'Fill in: “This film is bound to move anyone who sees it.”' },
          japanese: 'この えいがは みる ひとを かんどうさせ＿＿だろう。',
          options: [ja('ずには おかない'), ja('ても かまわない'), ja('ては いけない')],
          answer: 0,
          explanation: 'Uma obra que com certeza provoca uma reação: ずには おかない.',
        },
        {
          id: 'yama-q4',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('わたしは おかしくて、わらわずには おかなかった。'), ja('わたしは おかしくて、わらわずには いられなかった。'), ja('この えいがは みる ひとを かんどうさせずには おかない。'), ja('みなさまの ごけんこうを いのって やみません。')],
          answer: 0,
          explanation: 'Para o que você mesmo não consegue evitar, use ずには いられない. ずには おかない é o que algo provoca, ou uma decisão.',
        },
        {
          id: 'yama-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'かれの はなしを きいて、なみだを きんじえなかった。',
          options: [
            { 'pt-BR': 'Ao ouvir a história dele, não consegui segurar as lágrimas.', en: 'Hearing his story, I could not hold back my tears.' },
            { 'pt-BR': 'Ao ouvir a história dele, eu me proibi de chorar.', en: 'Hearing his story, I forbade myself to cry.' },
            { 'pt-BR': 'Ele me proibiu de chorar enquanto falava.', en: 'He forbade me to cry while he was talking.' },
            { 'pt-BR': 'Ouvi a história dele sem derramar uma lágrima.', en: 'I heard his story without shedding a tear.' },
          ],
          answer: 0,
          explanation: 'を きんじえない: não consegui conter a emoção (aqui, as lágrimas).',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'kiwamari-nai',
      title: { 'pt-BR': 'きわまりない, のきわみ e のいたり: ao extremo', en: 'きわまりない, のきわみ and のいたり: to the extreme' },
      summary: {
        'pt-BR': 'Música alta de madrugada é um incômodo sem tamanho; sushi feito na sua frente é o máximo do luxo; receber este prêmio é uma enorme honra.',
        en: 'Loud music in the middle of the night is a nuisance in the extreme; sushi made right in front of you is the height of luxury; receiving this award is a great honour.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'きわまりない e きわまる querem dizer “ao extremo”, “sem tamanho”. Apesar do ない, as duas dizem a mesma coisa: きわまりない é “sem limite”, e きわまる é “chegar ao limite”. Vêm depois de adjetivo em な, sem o な: きけんきわまりない, しつれいきわまりない. Quase sempre fazem um julgamento negativo e são da escrita formal; as duas também vão antes de substantivo: きけんきわまりない うんてん, ぶれいきわまる たいど.',
        },
        {
          kind: 'paragraph',
          text: 'の きわみ vem depois de um substantivo: “o auge”, “o máximo de”. ぜいたくの きわみ é “o máximo do luxo”; つうこんの きわみ, “um arrependimento profundo”, aparece em pedidos de desculpas formais.',
        },
        {
          kind: 'paragraph',
          text: 'の いたり também é “o auge”, mas vive em expressões fixas, sobretudo sobre os sentimentos de quem fala, em discursos e cartas: こうえいの いたり (uma enorme honra), かんげきの いたり (profundamente emocionado). わかげの いたり, “coisa de quem era jovem”, é a mais comum na conversa.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Exemplo'],
          rows: [
            ['adjetivo em な + きわまりない', 'ao extremo (julgamento negativo)', 'きけんきわまりない'],
            ['adjetivo em な + きわまる', 'o mesmo (as duas vão antes de substantivo)', 'ぶれいきわまる たいど'],
            ['substantivo + の きわみ', 'o auge, o máximo de', 'ぜいたくの きわみ'],
            ['substantivo + の いたり', 'o auge (expressões fixas)', 'こうえいの いたり'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '夜中に 大音量で 音楽を 流すとは、迷惑極まりない。', reading: 'よなかに だいおんりょうで おんがくを ながすとは、めいわくきわまりない。', romaji: 'yonaka ni daionryou de ongaku o nagasu to wa, meiwaku kiwamarinai', translation: { 'pt-BR': 'Tocar música no volume máximo de madrugada é um incômodo sem tamanho.', en: 'Playing music at full volume in the middle of the night is a nuisance in the extreme.' } },
            { japanese: '雨の 日に この 山道を 車で 走るのは、危険極まりない。', reading: 'あめの ひに この やまみちを くるまで はしるのは、きけんきわまりない。', romaji: 'ame no hi ni kono yamamichi o kuruma de hashiru no wa, kiken kiwamarinai', translation: { 'pt-BR': 'Dirigir por esta estrada de montanha num dia de chuva é perigosíssimo.', en: 'Driving this mountain road on a rainy day is extremely dangerous.' } },
            { japanese: '無礼極まる 態度に、会場は 静まり返った。', reading: 'ぶれいきわまる たいどに、かいじょうは しずまりかえった。', romaji: 'burei kiwamaru taido ni, kaijou wa shizumarikaetta', translation: { 'pt-BR': 'Diante de uma atitude tão grosseira, o salão ficou em silêncio.', en: 'At such an utterly rude attitude, the hall fell silent.' } },
            { japanese: '一流の 料理人が 目の前で 握る すしは、まさに ぜいたくの 極みだ。', reading: 'いちりゅうの りょうりにんが めのまえで にぎる すしは、まさに ぜいたくの きわみだ。', romaji: 'ichiryuu no ryourinin ga me no mae de nigiru sushi wa, masa ni zeitaku no kiwami da', translation: { 'pt-BR': 'Sushi feito na sua frente por um grande chef é o máximo do luxo.', en: 'Sushi made right in front of you by a top chef is the height of luxury.' } },
            { japanese: 'この ような 賞を いただき、光栄の 至りです。', reading: 'この ような しょうを いただき、こうえいの いたりです。', romaji: 'kono you na shou o itadaki, kouei no itari desu', translation: { 'pt-BR': 'Receber um prêmio como este é uma enorme honra.', en: 'It is a great honour to receive an award like this.' } },
            { japanese: '学生時代の 無茶は、若気の 至りだった。', reading: 'がくせいじだいの むちゃは、わかげの いたりだった。', romaji: 'gakusei jidai no mucha wa, wakage no itari datta', translation: { 'pt-BR': 'As loucuras da época de estudante foram coisa de quem era jovem.', en: 'The reckless things I did as a student were youthful folly.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Só com adjetivo em な',
          text: 'きわまりない e きわまる entram depois de adjetivos em な, em geral palavras de origem chinesa. Com adjetivo em い, não: ✗ あぶない きわまりない. O certo é きけんきわまりない, ou simplesmente とても あぶない.',
        },
      ],
      quiz: [
        {
          id: 'kiwa-q1',
          prompt: { 'pt-BR': 'Complete: “Dirigir por esta estrada na chuva é perigosíssimo.”', en: 'Fill in: “Driving this road in the rain is extremely dangerous.”' },
          japanese: 'あめの ひに この みちを はしるのは、きけん＿＿。',
          options: [ja('きわまりない'), ja('の いたりだ'), ja('に すぎない')],
          answer: 0,
          explanation: 'Adjetivo em な + きわまりない: “ao extremo”. の いたり só aparece em expressões fixas, como こうえいの いたり.',
        },
        {
          id: 'kiwa-q2',
          prompt: { 'pt-BR': 'Complete: “Receber um prêmio como este é uma enorme honra.”', en: 'Fill in: “It is a great honour to receive an award like this.”' },
          japanese: 'この ような しょうを いただき、こうえいの ＿＿です。',
          options: [ja('いたり'), ja('きわまり'), ja('ため')],
          answer: 0,
          explanation: 'Expressão fixa de discursos: こうえいの いたり.',
        },
        {
          id: 'kiwa-q3',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'まいにち おんせんに はいれるなんて、ぜいたくの きわみだ。',
          options: [
            { 'pt-BR': 'Poder entrar numa fonte termal todo dia é o máximo do luxo.', en: 'Being able to bathe in a hot spring every day is the height of luxury.' },
            { 'pt-BR': 'Não dá para ir à fonte termal todo dia: é caro demais.', en: 'You cannot go to a hot spring every day: it costs too much.' },
            { 'pt-BR': 'Ir à fonte termal todo dia cansa.', en: 'Going to a hot spring every day is tiring.' },
            { 'pt-BR': 'Um dia, quero ter dinheiro para ir a uma fonte termal.', en: 'One day, I want to have the money to go to a hot spring.' },
          ],
          answer: 0,
          explanation: 'の きわみ: o auge, o máximo de (aqui, do luxo).',
        },
        {
          id: 'kiwa-q4',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('この みちは あぶない きわまりない。'), ja('この みちは きけんきわまりない。'), ja('しつれいきわまりない たいどだ。'), ja('この ような しょうを いただき、こうえいの いたりです。')],
          answer: 0,
          explanation: 'きわまりない vem depois de adjetivo em な. Com あぶない, diga とても あぶない.',
        },
        {
          id: 'kiwa-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'あの ころの むちゃは、わかげの いたりでした。',
          options: [
            { 'pt-BR': 'As loucuras daquela época foram coisa de quem era jovem.', en: 'The reckless things I did back then were youthful folly.' },
            { 'pt-BR': 'Naquela época, eu era jovem demais para arriscar.', en: 'Back then, I was too young to take risks.' },
            { 'pt-BR': 'Aquelas loucuras me trouxeram muita honra.', en: 'Those reckless acts brought me great honour.' },
            { 'pt-BR': 'Naquela época, eu vivia no luxo.', en: 'Back then, I lived in luxury.' },
          ],
          answer: 0,
          explanation: 'わかげの いたり: um erro ou uma loucura da juventude.',
        },
      ],
    },
    // ---------------------------------------------------------------- purpose, prohibition and circumstances
    {
      kind: 'lesson',
      id: 'beku-bekarazu',
      title: { 'pt-BR': 'べく, べからず e べくもない: para, proibido, nem pensar', en: 'べく, べからず and べくもない: in order to, must not, out of the question' },
      summary: {
        'pt-BR': 'O repórter foi ao local para checar os fatos; proibida a entrada de pessoas não autorizadas; um carro desses nem dá para sonhar.',
        en: 'The reporter went to the scene to check the facts; no entry for unauthorised persons; a car like that is out of the question.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'As três são parentes de べき (“deve”), formas antigas do mesmo auxiliar, e entram depois do verbo na forma do dicionário. する pode virar す: すべく, すべからず, すべくも ない (するべく também está certo). São da escrita; você vai lê-las muito mais do que dizê-las.',
        },
        {
          kind: 'paragraph',
          text: 'べく é “para”, “com o objetivo de”, num estilo de notícia ou relatório: じじつを たしかめるべく、げんちへ むかった. A segunda parte é uma ação que alguém fez ou faz com esse objetivo. Pedidos e ordens não vêm depois de べく.',
        },
        {
          kind: 'paragraph',
          text: 'べからず é uma proibição seca, de placas, regulamentos e máximas: たちいるべからず, “proibido entrar”. べくも ない é “não há como”, com poucos verbos, como のぞむ, しる e くらべる: のぞむべくも ない, “nem dá para sonhar”; くらべるべくも ない, “nem se compara”.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Onde aparece'],
          rows: [
            ['る + べく', 'para, a fim de', 'notícias, relatórios'],
            ['る + べからず', 'é proibido', 'placas, regulamentos'],
            ['る + べくも ない', 'não há como', 'textos, ensaios'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '事実を 確かめるべく、記者は 現地へ 向かった。', reading: 'じじつを たしかめるべく、きしゃは げんちへ むかった。', romaji: 'jijitsu o tashikameru beku, kisha wa genchi e mukatta', translation: { 'pt-BR': 'Para checar os fatos, o repórter foi até o local.', en: 'To check the facts, the reporter headed to the scene.' } },
            { japanese: '彼は 夢を かなえるべく、毎日 努力を 続けて いる。', reading: 'かれは ゆめを かなえるべく、まいにち どりょくを つづけて いる。', romaji: 'kare wa yume o kanaeru beku, mainichi doryoku o tsuzukete iru', translation: { 'pt-BR': 'Para realizar o sonho, ele se esforça todos os dias.', en: 'He keeps working hard every day to make his dream come true.' } },
            { japanese: '新しい 市場を 開拓すべく、海外に 支社を 設けた。', reading: 'あたらしい しじょうを かいたくすべく、かいがいに ししゃを もうけた。', romaji: 'atarashii shijou o kaitaku subeku, kaigai ni shisha o mouketa', translation: { 'pt-BR': 'Para abrir novos mercados, a empresa montou uma filial no exterior.', en: 'To open up new markets, the company set up a branch overseas.' } },
            { japanese: '関係者以外 立ち入るべからず。', reading: 'かんけいしゃいがい たちいるべからず。', romaji: 'kankeisha igai tachiiru bekarazu', translation: { 'pt-BR': 'Proibida a entrada de pessoas não autorizadas.', en: 'No entry for unauthorised persons.' } },
            { japanese: '普通の 会社員には、そんな 高級車は 望むべくも ない。', reading: 'ふつうの かいしゃいんには、そんな こうきゅうしゃは のぞむべくも ない。', romaji: 'futsuu no kaishain ni wa, sonna koukyuusha wa nozomu beku mo nai', translation: { 'pt-BR': 'Para um assalariado comum, um carro de luxo desses nem dá para sonhar.', en: 'For an ordinary office worker, a luxury car like that is out of the question.' } },
            { japanese: '当時の 製品は、今の ものとは 比べるべくも ない。', reading: 'とうじの せいひんは、いまの ものとは くらべるべくも ない。', romaji: 'touji no seihin wa, ima no mono to wa kuraberu beku mo nai', translation: { 'pt-BR': 'Os produtos daquela época nem se comparam aos de hoje.', en: 'The products of that time cannot even be compared with today’s.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'べく não pede nada',
          text: 'Depois de べく vem uma ação feita com aquele objetivo, não um pedido: ✗ まにあうべく、いそいで ください. Para pedir, use ように: まにあう ように いそいで ください.',
        },
      ],
      quiz: [
        {
          id: 'beku-q1',
          prompt: { 'pt-BR': 'Complete: “Para checar os fatos, o repórter foi até o local.”', en: 'Fill in: “To check the facts, the reporter headed to the scene.”' },
          japanese: 'じじつを たしかめる＿＿、きしゃは げんちへ むかった。',
          options: [ja('べく'), ja('べからず'), ja('ばかりに')],
          answer: 0,
          explanation: 'Objetivo, no estilo escrito: べく.',
        },
        {
          id: 'beku-q2',
          prompt: { 'pt-BR': 'Complete: “Para abrir novos mercados, a empresa montou uma filial no exterior.”', en: 'Fill in: “To open up new markets, the company set up a branch overseas.”' },
          japanese: 'あたらしい しじょうを かいたく＿＿、かいがいに ししゃを もうけた。',
          options: [ja('すべく'), ja('しべく'), ja('すべき')],
          answer: 0,
          explanation: 'する + べく pode virar すべく (ou するべく). すべき é “deve”, e não liga duas orações assim.',
        },
        {
          id: 'beku-q3',
          prompt: { 'pt-BR': 'O que significa esta placa?', en: 'What does this sign mean?' },
          japanese: 'しばふに はいるべからず。',
          options: [
            { 'pt-BR': 'Proibido pisar na grama.', en: 'Keep off the grass.' },
            { 'pt-BR': 'Pode pisar na grama à vontade.', en: 'Feel free to walk on the grass.' },
            { 'pt-BR': 'Para entrar na grama, siga as regras.', en: 'Follow the rules to go on the grass.' },
            { 'pt-BR': 'Não há como entrar na grama.', en: 'There is no way onto the grass.' },
          ],
          answer: 0,
          explanation: 'べからず: proibição, típica de placas.',
        },
        {
          id: 'beku-q4',
          prompt: { 'pt-BR': 'Complete: “Para um assalariado comum, um carro de luxo daqueles está fora de alcance.”', en: 'Fill in: “For an ordinary office worker, a luxury car like that is out of reach.”' },
          japanese: 'ふつうの かいしゃいんには、あんな こうきゅうしゃは のぞむ＿＿。',
          options: [ja('べくも ない'), ja('べきだ'), ja('ことが できる')],
          answer: 0,
          explanation: 'Não há como: のぞむべくも ない.',
        },
        {
          id: 'beku-q5',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('まにあうべく、いそいで ください。'), ja('じじつを たしかめるべく、げんちへ むかった。'), ja('かんけいしゃいがい たちいるべからず。'), ja('そんな ぜいたくは のぞむべくも ない。')],
          answer: 0,
          explanation: 'Depois de べく não vem pedido. Use まにあう ように いそいで ください.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'to-atte',
      title: { 'pt-BR': 'とあって, とあれば e ともなると: por ser, se for por, quando se chega a', en: 'とあって, とあれば and ともなると: since it is, if it is for, once it gets to' },
      summary: {
        'pt-BR': 'Por ser feriado prolongado, os pontos turísticos lotaram; pelos filhos, não meço esforços; quando se chega à faculdade, é preciso decidir sozinho.',
        en: 'It being a long holiday, the tourist spots were packed; for my children, I would spare no effort; once you are at university, you have to decide for yourself.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'と あって é “por ser”, “como se trata de”: uma situação especial explica o que se vê. れんきゅうと あって、どこも こんで いる. Vem depois de substantivo, sem だ, ou da forma comum. É da escrita e das notícias, e a segunda parte descreve um fato; não traz a vontade de quem fala.',
        },
        {
          kind: 'paragraph',
          text: 'と あれば é “se for por”, “se for para”: diante de um motivo especial, a pessoa aceita fazer até o que não faria. こどもの ためと あれば, ひつようと あれば. Também vem depois de substantivo ou da forma comum, e aparece tanto na fala cuidadosa quanto na escrita.',
        },
        {
          kind: 'paragraph',
          text: 'とも なると e とも なれば querem dizer “quando se chega a”: ao atingir um nível, uma posição ou uma época, algo muda naturalmente. だいがくせいとも なると, ねんまつとも なれば. Vêm depois de substantivo (às vezes, do verbo na forma do dicionário) e são um pouco formais.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Exemplo'],
          rows: [
            ['と あって', 'por ser (situação especial)', 'れんきゅうと あって'],
            ['と あれば', 'se for por, se for para', 'こどもの ためと あれば'],
            ['とも なると / とも なれば', 'quando se chega a (um nível)', 'だいがくせいとも なると'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '連休と あって、観光地は どこも 人で いっぱいだった。', reading: 'れんきゅうと あって、かんこうちは どこも ひとで いっぱいだった。', romaji: 'renkyuu to atte, kankouchi wa doko mo hito de ippai datta', translation: { 'pt-BR': 'Por ser feriado prolongado, os pontos turísticos estavam todos lotados.', en: 'It being a long holiday, every tourist spot was packed.' } },
            { japanese: '人気歌手が 来ると あって、会場には 朝から 長い 列が できた。', reading: 'にんきかしゅが くると あって、かいじょうには あさから ながい れつが できた。', romaji: 'ninki kashu ga kuru to atte, kaijou ni wa asa kara nagai retsu ga dekita', translation: { 'pt-BR': 'Como um cantor famoso viria, formou-se uma longa fila no local desde cedo.', en: 'With a popular singer coming, a long queue formed at the venue from the morning.' } },
            { japanese: '子どもの ためと あれば、どんな 苦労も 惜しまない。', reading: 'こどもの ためと あれば、どんな くろうも おしまない。', romaji: 'kodomo no tame to areba, donna kurou mo oshimanai', translation: { 'pt-BR': 'Se for pelos meus filhos, não meço esforços.', en: 'If it is for my children, I will spare no effort.' } },
            { japanese: '必要と あれば、いつでも ご連絡ください。', reading: 'ひつようと あれば、いつでも ごれんらくください。', romaji: 'hitsuyou to areba, itsu demo gorenraku kudasai', translation: { 'pt-BR': 'Se for necessário, entre em contato quando quiser.', en: 'Should it be necessary, please contact us at any time.' } },
            { japanese: '大学生とも なると、自分の ことは 自分で 決めなければ ならない。', reading: 'だいがくせいとも なると、じぶんの ことは じぶんで きめなければ ならない。', romaji: 'daigakusei to mo naru to, jibun no koto wa jibun de kimenakereba naranai', translation: { 'pt-BR': 'Quando se chega à faculdade, é preciso decidir as próprias coisas sozinho.', en: 'Once you are a university student, you have to make your own decisions.' } },
            { japanese: '年末とも なれば、どの 店も 買い物客で 混み合う。', reading: 'ねんまつとも なれば、どの みせも かいものきゃくで こみあう。', romaji: 'nenmatsu to mo nareba, dono mise mo kaimonokyaku de komiau', translation: { 'pt-BR': 'Quando chega o fim do ano, todas as lojas ficam cheias de gente fazendo compras.', en: 'When the end of the year comes, every shop is crowded with shoppers.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'と あって descreve, não decide',
          text: 'A segunda parte de と あって é o que se vê ou o que aconteceu, não um plano de quem fala: ✗ れんきゅうと あって、りょこうに いこう. O certo é れんきゅうだから、りょこうに いこう.',
        },
      ],
      quiz: [
        {
          id: 'atte-q1',
          prompt: { 'pt-BR': 'Complete: “Na semana passada, por ser feriado prolongado, os pontos turísticos estavam lotados.”', en: 'Fill in: “Last week, it being a long holiday, the tourist spots were packed.”' },
          japanese: 'せんしゅうは れんきゅう＿＿、かんこうちは どこも こんで いた。',
          options: [ja('と あって'), ja('と あれば'), ja('を こめて')],
          answer: 0,
          explanation: 'Uma situação especial que explica o que se viu: と あって. と あれば é uma condição (“se for por”) e não explica um fato que aconteceu uma vez.',
        },
        {
          id: 'atte-q2',
          prompt: { 'pt-BR': 'Complete: “Se for pelos meus filhos, não meço esforços.”', en: 'Fill in: “If it is for my children, I will spare no effort.”' },
          japanese: 'こどもの ため＿＿、どんな くろうも おしまない。',
          options: [ja('と あれば'), ja('に しては'), ja('ものの')],
          answer: 0,
          explanation: '“Se for por”: と あれば.',
        },
        {
          id: 'atte-q3',
          prompt: { 'pt-BR': 'Complete: “Quando se chega à faculdade, é preciso decidir sozinho.”', en: 'Fill in: “Once you are at university, you have to decide for yourself.”' },
          japanese: 'だいがくせい＿＿、じぶんの ことは じぶんで きめなければ ならない。',
          options: [ja('とも なると'), ja('の くせに'), ja('と いうより')],
          answer: 0,
          explanation: 'Ao chegar a um nível, algo muda naturalmente: とも なると.',
        },
        {
          id: 'atte-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'にんきかしゅが くると あって、かいじょうには あさから ながい れつが できた。',
          options: [
            { 'pt-BR': 'Como um cantor famoso viria, formou-se uma longa fila desde cedo.', en: 'With a popular singer coming, a long queue formed from the morning.' },
            { 'pt-BR': 'Se um cantor famoso viesse, haveria fila desde cedo.', en: 'If a popular singer came, there would be a queue from the morning.' },
            { 'pt-BR': 'Embora um cantor famoso viesse, ninguém fez fila.', en: 'Although a popular singer was coming, nobody queued.' },
            { 'pt-BR': 'Dizem que um cantor famoso vem, mas a fila é pequena.', en: 'They say a popular singer is coming, but the queue is short.' },
          ],
          answer: 0,
          explanation: 'と あって: a situação especial (a vinda do cantor) explica a fila.',
        },
        {
          id: 'atte-q5',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('れんきゅうと あって、りょこうに いこう。'), ja('れんきゅうと あって、どこも こんで いる。'), ja('ひつようと あれば、いつでも れんらくして ください。'), ja('ねんまつとも なれば、どの みせも こみあう。')],
          answer: 0,
          explanation: 'Depois de と あって vem um fato, não um convite. Use れんきゅうだから.',
        },
      ],
    },
    // ---------------------------------------------------------------- contrast and emphasis
    {
      kind: 'lesson',
      id: 'ni-hikikae',
      title: { 'pt-BR': 'にひきかえ, にもまして, をよそに e をものともせず: contraste, mais ainda, sem se importar', en: 'にひきかえ, にもまして, をよそに and をものともせず: contrast, even more, regardless' },
      summary: {
        'pt-BR': 'A irmã mais velha é extrovertida, a mais nova não; este ano está ainda mais quente; ele viajou sem ligar para a preocupação dos pais; ela correu até o fim apesar da lesão.',
        en: 'The older sister is outgoing, the younger one is not; this year is even hotter; he set off regardless of his parents’ worries; she ran to the end despite her injury.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'に ひきかえ põe duas coisas lado a lado para contrastar, quase sempre com uma avaliação: uma é boa, a outra não. Vem direto depois de um substantivo. Depois de um verbo ou de um adjetivo em い, entra の: のに ひきかえ. Depois de um adjetivo em な, entra なの: なのに ひきかえ. É um pouco formal.',
        },
        {
          kind: 'paragraph',
          text: 'にも まして é “mais ainda do que”: きょねんにも まして, “ainda mais que no ano passado”. なににも まして é “acima de tudo”. Vem depois de substantivo e é da escrita.',
        },
        {
          kind: 'paragraph',
          text: 'を よそに é “sem ligar para” a preocupação, a oposição ou a expectativa dos outros: おやの しんぱいを よそに. を ものともせず é “sem se deixar abater por” uma dificuldade, como けが, こんなん ou あらし, e costuma elogiar a coragem de outra pessoa. As duas vêm depois de substantivo e são da escrita.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Exemplo'],
          rows: [
            ['に ひきかえ', 'ao contrário de (com avaliação)', 'きょねんに ひきかえ'],
            ['にも まして', 'mais ainda do que', 'れいねんにも まして'],
            ['を よそに', 'sem ligar para (o que os outros sentem)', 'おやの しんぱいを よそに'],
            ['を ものともせず', 'sem se abater por (uma dificuldade)', 'けがを ものともせず'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '姉が 社交的なのに ひきかえ、妹は 人前で 話すのが 苦手だ。', reading: 'あねが しゃこうてきなのに ひきかえ、いもうとは ひとまえで はなすのが にがてだ。', romaji: 'ane ga shakouteki na no ni hikikae, imouto wa hitomae de hanasu no ga nigate da', translation: { 'pt-BR': 'A irmã mais velha é extrovertida; já a mais nova tem dificuldade para falar em público.', en: 'Unlike her outgoing older sister, the younger one finds it hard to speak in front of people.' } },
            { japanese: '去年に ひきかえ、今年の 夏は 涼しい 日が 多い。', reading: 'きょねんに ひきかえ、ことしの なつは すずしい ひが おおい。', romaji: 'kyonen ni hikikae, kotoshi no natsu wa suzushii hi ga ooi', translation: { 'pt-BR': 'Ao contrário do ano passado, este verão tem muitos dias frescos.', en: 'Unlike last year, this summer has had many cool days.' } },
            { japanese: '今年は 例年にも まして 暑さが 厳しい。', reading: 'ことしは れいねんにも まして あつさが きびしい。', romaji: 'kotoshi wa reinen ni mo mashite atsusa ga kibishii', translation: { 'pt-BR': 'Este ano o calor está ainda mais forte que nos outros anos.', en: 'This year the heat is even fiercer than usual.' } },
            { japanese: '何にも まして 大切なのは、家族の 健康だ。', reading: 'なににも まして たいせつなのは、かぞくの けんこうだ。', romaji: 'nani ni mo mashite taisetsu na no wa, kazoku no kenkou da', translation: { 'pt-BR': 'O que importa acima de tudo é a saúde da família.', en: 'What matters above all is my family’s health.' } },
            { japanese: '親の 心配を よそに、彼は 一人で 世界一周の 旅に 出た。', reading: 'おやの しんぱいを よそに、かれは ひとりで せかいいっしゅうの たびに でた。', romaji: 'oya no shinpai o yoso ni, kare wa hitori de sekai isshuu no tabi ni deta', translation: { 'pt-BR': 'Sem ligar para a preocupação dos pais, ele partiu sozinho numa viagem ao redor do mundo.', en: 'Despite his parents’ worries, he set off alone on a trip around the world.' } },
            { japanese: '彼女は 足の けがを ものともせず、最後まで 走り抜いた。', reading: 'かのじょは あしの けがを ものともせず、さいごまで はしりぬいた。', romaji: 'kanojo wa ashi no kega o mono to mo sezu, saigo made hashirinuita', translation: { 'pt-BR': 'Sem se deixar abater pela lesão na perna, ela correu até o fim.', en: 'Undaunted by her leg injury, she ran all the way to the finish.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Adjetivo em な pede なのに',
          text: 'Antes de に ひきかえ, um adjetivo em な ou um substantivo no fim da oração precisam de なの: ✗ あにが まじめに ひきかえ. O certo é あにが まじめなのに ひきかえ. Um substantivo sozinho entra direto: きょねんに ひきかえ.',
        },
      ],
      quiz: [
        {
          id: 'hiki-q1',
          prompt: { 'pt-BR': 'Complete: “Ao contrário do ano passado, este verão tem muitos dias frescos.”', en: 'Fill in: “Unlike last year, this summer has had many cool days.”' },
          japanese: 'きょねん＿＿、ことしの なつは すずしい ひが おおい。',
          options: [ja('に ひきかえ'), ja('を よそに'), ja('を ものともせず')],
          answer: 0,
          explanation: 'Contraste entre duas coisas: に ひきかえ.',
        },
        {
          id: 'hiki-q2',
          prompt: { 'pt-BR': 'Complete: “Este ano o calor está ainda mais forte que nos outros anos.”', en: 'Fill in: “This year the heat is even fiercer than usual.”' },
          japanese: 'ことしは れいねん＿＿ あつさが きびしい。',
          options: [ja('にも まして'), ja('を よそに'), ja('を ものともせず')],
          answer: 0,
          explanation: '“Mais ainda do que”: にも まして.',
        },
        {
          id: 'hiki-q3',
          prompt: { 'pt-BR': 'Complete: “Sem ligar para a preocupação dos pais, ele partiu sozinho.”', en: 'Fill in: “Regardless of his parents’ worries, he set off alone.”' },
          japanese: 'おやの しんぱい＿＿、かれは ひとりで たびに でた。',
          options: [ja('を よそに'), ja('にも まして'), ja('を こめて')],
          answer: 0,
          explanation: 'Sem se importar com o que os outros sentem: を よそに.',
        },
        {
          id: 'hiki-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'かのじょは あしの けがを ものともせず、さいごまで はしりぬいた。',
          options: [
            { 'pt-BR': 'Sem se deixar abater pela lesão na perna, ela correu até o fim.', en: 'Undaunted by her leg injury, she ran to the end.' },
            { 'pt-BR': 'Por causa da lesão na perna, ela não terminou a corrida.', en: 'Because of her leg injury, she did not finish the race.' },
            { 'pt-BR': 'Ela se machucou porque correu até o fim.', en: 'She got hurt because she ran to the end.' },
            { 'pt-BR': 'Ela fingiu uma lesão para não correr.', en: 'She faked an injury so she would not have to run.' },
          ],
          answer: 0,
          explanation: 'を ものともせず: a dificuldade (a lesão) não a impediu.',
        },
        {
          id: 'hiki-q5',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('あにが まじめに ひきかえ、おとうとは あそんで ばかり いる。'), ja('おやの しんぱいを よそに、かれは たびに でた。'), ja('ことしは れいねんにも まして あつい。'), ja('かのじょは けがを ものともせず、はしりつづけた。')],
          answer: 0,
          explanation: 'Adjetivo em な antes de に ひきかえ: まじめなのに ひきかえ.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'sura-dani',
      title: { 'pt-BR': 'すら e だに: nem, nem sequer', en: 'すら and だに: even, not even' },
      summary: {
        'pt-BR': 'Ele não tinha força nem para se levantar; nem os especialistas sabem a resposta; nunca nem imaginei um tempo assim; só de pensar, dá medo.',
        en: 'He did not even have the strength to stand; even the experts do not know the answer; I never even imagined times like these; just thinking about it is frightening.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'すら destaca um exemplo extremo, como さえ: “nem”, “até”. A diferença é o registro: すら é da escrita e soa mais antiga; na conversa, さえ é muito mais comum. Vem depois de substantivo e toma o lugar de が e を; outras partículas ficam antes: こどもにすら. Depois de quem faz a ação, também se usa ですら: せんもんかですら.',
        },
        {
          kind: 'paragraph',
          text: 'すら quase sempre aparece num contexto negativo ou de crítica: こえすら でなかった. E não entra na condição さえ 〜ば: para “basta”, só さえ.',
        },
        {
          kind: 'paragraph',
          text: 'だに também é “nem”, mas hoje vive só em expressões fixas da escrita: そうぞうだに しない (nem imaginar), ゆめにだに おもわない (nem em sonho pensar), びどうだに しない (nem se mexer). Depois de おもう ou きく na forma do dicionário, quer dizer “só de”: おもうだに おそろしい, “só de pensar, dá medo”.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido'],
          rows: [
            ['substantivo + すら', 'nem, até (escrita; na conversa, さえ)'],
            ['そうぞうだに しない', 'nem imaginar'],
            ['ゆめにだに おもわない', 'nem em sonho pensar'],
            ['びどうだに しない', 'nem se mexer'],
            ['おもうだに おそろしい', 'só de pensar, dá medo'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '彼は 疲れ果てて、立ち上がる 力すら 残って いなかった。', reading: 'かれは つかれはてて、たちあがる ちからすら のこって いなかった。', romaji: 'kare wa tsukarehatete, tachiagaru chikara sura nokotte inakatta', translation: { 'pt-BR': 'Ele estava tão exausto que não tinha força nem para se levantar.', en: 'He was so exhausted that he did not even have the strength to stand up.' } },
            { japanese: 'この 問題は、専門家ですら 答えを 出せずに いる。', reading: 'この もんだいは、せんもんかですら こたえを だせずに いる。', romaji: 'kono mondai wa, senmonka de sura kotae o dasezu ni iru', translation: { 'pt-BR': 'Nem os especialistas conseguem chegar a uma resposta para esta questão.', en: 'Even the experts have not been able to find an answer to this problem.' } },
            { japanese: '彼女は 驚きの あまり、声すら 出なかった。', reading: 'かのじょは おどろきの あまり、こえすら でなかった。', romaji: 'kanojo wa odoroki no amari, koe sura denakatta', translation: { 'pt-BR': 'Ela ficou tão surpresa que nem a voz saiu.', en: 'She was so astonished that she could not even make a sound.' } },
            { japanese: '十年前には、こんな 時代が 来るとは 想像だに しなかった。', reading: 'じゅうねんまえには、こんな じだいが くるとは そうぞうだに しなかった。', romaji: 'juunen mae ni wa, konna jidai ga kuru to wa souzou dani shinakatta', translation: { 'pt-BR': 'Dez anos atrás, eu nem imaginava que chegaria um tempo assim.', en: 'Ten years ago, I never even imagined that times like these would come.' } },
            { japanese: '自分が 優勝するとは、夢にだに 思わなかった。', reading: 'じぶんが ゆうしょうするとは、ゆめにだに おもわなかった。', romaji: 'jibun ga yuushou suru to wa, yume ni dani omowanakatta', translation: { 'pt-BR': 'Nunca, nem em sonho, pensei que eu seria campeão.', en: 'I never dreamed, not even once, that I would win.' } },
            { japanese: 'あの 事故の ことは、思うだに 恐ろしい。', reading: 'あの じこの ことは、おもうだに おそろしい。', romaji: 'ano jiko no koto wa, omou dani osoroshii', translation: { 'pt-BR': 'Só de pensar naquele acidente, dá medo.', en: 'Just thinking about that accident is frightening.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'すら não serve para “basta”',
          text: 'Na condição さえ 〜ば, só さえ funciona: ✗ じかんすら あれば、もっと りょこうしたい. O certo é じかんさえ あれば. すら fica para “nem”, “até”.',
        },
      ],
      quiz: [
        {
          id: 'sura-q1',
          prompt: { 'pt-BR': 'Complete: “Ele estava tão cansado que não tinha força nem para se levantar.”', en: 'Fill in: “He was so tired he did not even have the strength to stand up.”' },
          japanese: 'かれは つかれて いて、たちあがる ちから＿＿ のこって いなかった。',
          options: [ja('すら'), ja('ばかり'), ja('ほど')],
          answer: 0,
          explanation: 'Exemplo extremo, “nem”: すら, a versão escrita de さえ.',
        },
        {
          id: 'sura-q2',
          prompt: { 'pt-BR': 'Complete: “Se ao menos eu tivesse tempo, queria viajar mais.”', en: 'Fill in: “If only I had time, I would like to travel more.”' },
          japanese: 'じかん＿＿ あれば、もっと りょこうしたい。',
          options: [ja('さえ'), ja('すら'), ja('だに')],
          answer: 0,
          explanation: 'Na condição さえ 〜ば, só さえ funciona. すら e だに não entram aqui.',
        },
        {
          id: 'sura-q3',
          prompt: { 'pt-BR': 'Complete: “Nunca nem imaginei que chegaria um tempo assim.”', en: 'Fill in: “I never even imagined that times like these would come.”' },
          japanese: 'こんな じだいが くるとは そうぞう＿＿ しなかった。',
          options: [ja('だに'), ja('ばかり'), ja('ほど')],
          answer: 0,
          explanation: 'Expressão fixa: そうぞうだに しない, “nem imaginar”.',
        },
        {
          id: 'sura-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'あの じこの ことは、おもうだに おそろしい。',
          options: [
            { 'pt-BR': 'Só de pensar naquele acidente, dá medo.', en: 'Just thinking about that accident is frightening.' },
            { 'pt-BR': 'O acidente não foi tão assustador quanto eu pensava.', en: 'The accident was not as frightening as I thought.' },
            { 'pt-BR': 'Penso no acidente, mas não tenho medo.', en: 'I think about the accident, but I am not afraid.' },
            { 'pt-BR': 'Quero pensar no acidente para perder o medo.', en: 'I want to think about the accident to get over my fear.' },
          ],
          answer: 0,
          explanation: 'おもうだに: “só de pensar”.',
        },
        {
          id: 'sura-q5',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('こどもだに しって いる。'), ja('かれは じぶんの なまえすら かけない。'), ja('じぶんが ゆうしょうするとは、ゆめにだに おもわなかった。'), ja('この もんだいは せんもんかですら わからない。')],
          answer: 0,
          explanation: 'Hoje だに só vive em expressões fixas, como そうぞうだに しない. Aqui, diga こどもでさえ しって いる.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'nari-nari',
      title: { 'pt-BR': 'なり〜なり, であれ〜であれ e といい〜といい: ou… ou, seja… seja, tanto… quanto', en: 'なり〜なり, であれ〜であれ and といい〜といい: either… or, whether… or, both… and' },
      summary: {
        'pt-BR': 'Ligue ou mande um e-mail; seja homem ou mulher, contratamos quem for capaz; pelo sabor e pelo preço, este restaurante é perfeito.',
        en: 'Call or send an email; man or woman, we hire whoever is capable; in taste and in price alike, this restaurant is perfect.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'A なり B なり dá dois exemplos de saída, sem fechar a lista: “ou A, ou B, ou algo assim”. Vem depois de substantivo ou do verbo na forma do dicionário, e a frase termina numa sugestão, num pedido ou numa intenção: でんわなり メールなりで れんらくして ください. Por isso, não serve para contar o que já aconteceu. Aparece na conversa e na escrita.',
        },
        {
          kind: 'paragraph',
          text: 'A であれ B であれ é “seja A, seja B”: o resultado não muda. Vem depois de substantivo. Com uma palavra só, depois de どんな ou なん, é “seja qual for”: どんな りゆうであれ. É da escrita e da fala formal; na conversa, diz-se A でも B でも.',
        },
        {
          kind: 'paragraph',
          text: 'A と いい B と いい escolhe dois aspectos de uma mesma coisa para avaliá-la: “tanto pelo A quanto pelo B”. Vem depois de substantivo, e a frase termina num julgamento, bom ou ruim: あじと いい ねだんと いい、もんくなしだ.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'A frase termina em'],
          rows: [
            ['A なり B なり', 'ou A, ou B (exemplos)', 'sugestão, pedido, intenção'],
            ['A であれ B であれ', 'seja A, seja B', 'algo que não muda'],
            ['A と いい B と いい', 'tanto A quanto B', 'uma avaliação'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '分からない ことが あったら、電話なり メールなりで 連絡して ください。', reading: 'わからない ことが あったら、でんわなり メールなりで れんらくして ください。', romaji: 'wakaranai koto ga attara, denwa nari meeru nari de renraku shite kudasai', translation: { 'pt-BR': 'Se tiver alguma dúvida, entre em contato por telefone ou e-mail.', en: 'If anything is unclear, please get in touch by phone or email.' } },
            { japanese: '疲れて いるなら、少し 休むなり 早く 寝るなり したら どうですか。', reading: 'つかれて いるなら、すこし やすむなり はやく ねるなり したら どうですか。', romaji: 'tsukarete iru nara, sukoshi yasumu nari hayaku neru nari shitara dou desu ka', translation: { 'pt-BR': 'Se está cansado, por que não descansa um pouco ou vai dormir cedo?', en: 'If you are tired, why not take a short rest or go to bed early?' } },
            { japanese: '男性であれ 女性であれ、能力の ある 人を 採用したい。', reading: 'だんせいであれ じょせいであれ、のうりょくの ある ひとを さいようしたい。', romaji: 'dansei de are josei de are, nouryoku no aru hito o saiyou shitai', translation: { 'pt-BR': 'Seja homem, seja mulher, queremos contratar quem tem capacidade.', en: 'Whether male or female, we want to hire people with ability.' } },
            { japanese: 'どんな 理由であれ、暴力は 許されない。', reading: 'どんな りゆうであれ、ぼうりょくは ゆるされない。', romaji: 'donna riyuu de are, bouryoku wa yurusarenai', translation: { 'pt-BR': 'Seja qual for o motivo, a violência não se justifica.', en: 'Whatever the reason, violence cannot be excused.' } },
            { japanese: '味と いい 値段と いい、この 店は 文句なしだ。', reading: 'あじと いい ねだんと いい、この みせは もんくなしだ。', romaji: 'aji to ii nedan to ii, kono mise wa monku nashi da', translation: { 'pt-BR': 'Tanto pelo sabor quanto pelo preço, este restaurante é perfeito.', en: 'In both taste and price, this restaurant is faultless.' } },
            { japanese: '色と いい デザインと いい、この バッグは 申し分ない。', reading: 'いろと いい デザインと いい、この バッグは もうしぶんない。', romaji: 'iro to ii dezain to ii, kono baggu wa moushibun nai', translation: { 'pt-BR': 'Tanto a cor quanto o design desta bolsa são impecáveis.', en: 'In both colour and design, this bag leaves nothing to be desired.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'なり〜なり olha para a frente',
          text: 'なり 〜 なり sugere o que fazer; não conta o que já foi feito: ✗ きのうは でんわなり メールなりで れんらくした. Para o passado, use や: きのうは でんわや メールで れんらくした.',
        },
      ],
      quiz: [
        {
          id: 'narinari-q1',
          prompt: { 'pt-BR': 'Complete: “Se tiver dúvida, entre em contato por telefone ou e-mail.”', en: 'Fill in: “If anything is unclear, get in touch by phone or email.”' },
          japanese: 'わからない ことが あったら、でんわなり メール＿＿で れんらくして ください。',
          options: [ja('なり'), ja('であれ'), ja('と いい')],
          answer: 0,
          explanation: 'Exemplos de saída, num pedido: A なり B なり.',
        },
        {
          id: 'narinari-q2',
          prompt: { 'pt-BR': 'Complete: “Seja homem, seja mulher, queremos contratar quem tem capacidade.”', en: 'Fill in: “Whether male or female, we want to hire people with ability.”' },
          japanese: 'だんせいであれ じょせい＿＿、のうりょくの ある ひとを さいようしたい。',
          options: [ja('であれ'), ja('なり'), ja('と いい')],
          answer: 0,
          explanation: '“Seja A, seja B”: A であれ B であれ, com であれ nos dois lados.',
        },
        {
          id: 'narinari-q3',
          prompt: { 'pt-BR': 'Complete: “Tanto pelo sabor quanto pelo preço, este restaurante é perfeito.”', en: 'Fill in: “In both taste and price, this restaurant is faultless.”' },
          japanese: 'あじと いい ねだん＿＿、この みせは もんくなしだ。',
          options: [ja('と いい'), ja('なり'), ja('であれ')],
          answer: 0,
          explanation: 'Dois aspectos de uma coisa, numa avaliação: A と いい B と いい.',
        },
        {
          id: 'narinari-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'どんな りゆうであれ、ぼうりょくは ゆるされない。',
          options: [
            { 'pt-BR': 'Seja qual for o motivo, a violência não se justifica.', en: 'Whatever the reason, violence cannot be excused.' },
            { 'pt-BR': 'Por algum motivo, a violência foi perdoada.', en: 'For some reason, the violence was forgiven.' },
            { 'pt-BR': 'Se houver um bom motivo, a violência é aceitável.', en: 'If there is a good reason, violence is acceptable.' },
            { 'pt-BR': 'Ninguém sabe o motivo da violência.', en: 'Nobody knows the reason for the violence.' },
          ],
          answer: 0,
          explanation: 'どんな 〜であれ: “seja qual for”.',
        },
        {
          id: 'narinari-q5',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('きのうは でんわなり メールなりで れんらくした。'), ja('つかれたなら、やすむなり ねるなり したら?'), ja('いろと いい デザインと いい、この バッグは すてきだ。'), ja('はれであれ あめであれ、たいかいは おこないます。')],
          answer: 0,
          explanation: 'なり 〜 なり é para sugestões e intenções, não para o que já aconteceu.',
        },
      ],
    },
    // ---------------------------------------------------------------- tendencies and outcomes
    {
      kind: 'lesson',
      id: 'kirai-ga-aru',
      title: { 'pt-BR': 'きらいがある, めく e じみる: tendências e aparências', en: 'きらいがある, めく and じみる: tendencies and appearances' },
      summary: {
        'pt-BR': 'Ele tem a mania de exagerar; o tempo já está com cara de primavera; uma atitude infantil; uma camisa manchada de suor.',
        en: 'He tends to exaggerate; the weather is turning spring-like; childish behaviour; a sweat-stained shirt.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'きらいが ある é “ter a mania de”, “tender a” algo ruim. Aqui きらい não é “detestar”: é uma tendência que se critica. Vem depois do verbo na forma do dicionário ou na forma ない, ou de substantivo + の. É da escrita e de comentários, críticas e análises.',
        },
        {
          kind: 'paragraph',
          text: 'めく vem depois de um substantivo: “ganhar ares de”, “dar sinais de”. はるめく é “ficar com cara de primavera”. Conjuga como verbo: はるめいて きた; antes de substantivo, めいた: じょうだんめいた くちょう, なぞめいた ひと. Funciona com poucas palavras e soa um pouco literário.',
        },
        {
          kind: 'paragraph',
          text: 'じみる também vem depois de substantivo, mas é negativo: “parecer o que não deveria” ou “estar impregnado de”. こどもじみた é “infantil”, dito de um adulto; あせじみた シャツ é uma camisa manchada de suor. Conjuga como たべる: じみた, じみて いる. こどもじみた é comum também na conversa.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Exemplo'],
          rows: [
            ['verbo / substantivo の + きらいが ある', 'ter a mania de (algo ruim)', 'おおげさに いう きらいが ある'],
            ['substantivo + めく', 'ganhar ares de', 'はるめいて きた'],
            ['substantivo + じみる', 'parecer, estar impregnado de (negativo)', 'こどもじみた こと'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '彼は 何でも 大げさに 言う きらいが ある。', reading: 'かれは なんでも おおげさに いう きらいが ある。', romaji: 'kare wa nan demo oogesa ni iu kirai ga aru', translation: { 'pt-BR': 'Ele tem a mania de exagerar tudo.', en: 'He tends to exaggerate everything.' } },
            { japanese: '人は 自分に 都合の いい 情報ばかり 信じる きらいが ある。', reading: 'ひとは じぶんに つごうの いい じょうほうばかり しんじる きらいが ある。', romaji: 'hito wa jibun ni tsugou no ii jouhou bakari shinjiru kirai ga aru', translation: { 'pt-BR': 'As pessoas tendem a acreditar só nas informações que lhes convêm.', en: 'People tend to believe only the information that suits them.' } },
            { japanese: '日差しも 暖かく なり、すっかり 春めいて きた。', reading: 'ひざしも あたたかく なり、すっかり はるめいて きた。', romaji: 'hizashi mo atatakaku nari, sukkari harumeite kita', translation: { 'pt-BR': 'O sol esquentou, e o tempo já está com cara de primavera.', en: 'The sunshine has grown warm, and it really feels like spring now.' } },
            { japanese: '彼は 冗談めいた 口調で 本音を 言った。', reading: 'かれは じょうだんめいた くちょうで ほんねを いった。', romaji: 'kare wa joudanmeita kuchou de honne o itta', translation: { 'pt-BR': 'Ele disse o que realmente pensava, em tom de brincadeira.', en: 'He said what he really thought, in a half-joking tone.' } },
            { japanese: 'いい 大人が そんな 子どもじみた ことを するな。', reading: 'いい おとなが そんな こどもじみた ことを するな。', romaji: 'ii otona ga sonna kodomojimita koto o suru na', translation: { 'pt-BR': 'Você já é adulto: não faça uma coisa tão infantil.', en: 'You are a grown-up: do not do such childish things.' } },
            { japanese: '汗じみた シャツを 洗濯機に 入れた。', reading: 'あせじみた シャツを せんたくきに いれた。', romaji: 'asejimita shatsu o sentakuki ni ireta', translation: { 'pt-BR': 'Coloquei a camisa manchada de suor na máquina de lavar.', en: 'I put the sweat-stained shirt in the washing machine.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'きらいが ある é crítica',
          text: 'きらいが ある só serve para tendências ruins. Para um hábito bom, não: ✗ かのじょは よく べんきょうする きらいが ある. Diga かのじょは よく べんきょうする ほうだ, ou só よく べんきょうする.',
        },
      ],
      quiz: [
        {
          id: 'kirai-q1',
          prompt: { 'pt-BR': 'Complete: “Ele tem a mania de exagerar tudo.”', en: 'Fill in: “He tends to exaggerate everything.”' },
          japanese: 'かれは なんでも おおげさに いう ＿＿。',
          options: [ja('きらいが ある'), ja('ほうが いい'), ja('わけが ない')],
          answer: 0,
          explanation: 'Tendência ruim, criticada: きらいが ある.',
        },
        {
          id: 'kirai-q2',
          prompt: { 'pt-BR': 'Complete: “O sol esquentou e o tempo já está com cara de primavera.”', en: 'Fill in: “The sun has grown warm and it feels like spring now.”' },
          japanese: 'ひざしも あたたかく なり、すっかり はる＿＿ きた。',
          options: [ja('めいて'), ja('じみて'), ja('らしく')],
          answer: 0,
          explanation: 'Sinais de uma estação: はるめく. じみる é negativo e não se usa com estações; らしく pediria なって.',
        },
        {
          id: 'kirai-q3',
          prompt: { 'pt-BR': 'Complete: “Você já é adulto: não faça uma coisa tão infantil.”', en: 'Fill in: “You are a grown-up: do not do such childish things.”' },
          japanese: 'いい おとなが そんな こども＿＿ ことを するな。',
          options: [ja('じみた'), ja('めく'), ja('がちな')],
          answer: 0,
          explanation: 'Parecer criança, de um jeito negativo: こどもじみた.',
        },
        {
          id: 'kirai-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'かれは じょうだんめいた くちょうで ほんねを いった。',
          options: [
            { 'pt-BR': 'Ele disse o que realmente pensava, em tom de brincadeira.', en: 'He said what he really thought, in a joking tone.' },
            { 'pt-BR': 'Ele contou uma piada sem graça.', en: 'He told a joke that was not funny.' },
            { 'pt-BR': 'Ele disse que era brincadeira, mas mentiu.', en: 'He said he was joking, but he lied.' },
            { 'pt-BR': 'Ele detesta piadas e falou sério.', en: 'He hates jokes and spoke seriously.' },
          ],
          answer: 0,
          explanation: 'じょうだんめいた: com ares de brincadeira. ほんね é o que se pensa de verdade.',
        },
        {
          id: 'kirai-q5',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('かのじょは よく べんきょうする きらいが ある。'), ja('かれは ものごとを おおげさに いう きらいが ある。'), ja('すっかり はるめいて きた。'), ja('あせじみた シャツを あらった。')],
          answer: 0,
          explanation: 'きらいが ある é só para tendências ruins. Estudar muito é um hábito bom.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'yogi-naku',
      title: { 'pt-BR': 'をよぎなくされる e をもって: forçado pelas circunstâncias, por meio de, o último dia', en: 'をよぎなくされる and をもって: forced by circumstances, by means of, the last day' },
      summary: {
        'pt-BR': 'Com a chuva forte, o jogo teve de ser cancelado; uma doença o obrigou a se aposentar; o resultado sai por escrito; hoje é o último dia da loja.',
        en: 'The heavy rain forced the game to be cancelled; an illness forced him to retire; results will be sent in writing; the shop closes as of today.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'を よぎなく される diz que alguém foi forçado pelas circunstâncias a fazer algo que não queria. Vem depois de um substantivo de ação, como ちゅうし (cancelamento), へんこう (mudança), ひなん (evacuação) ou いんたい (aposentadoria): しあいは ちゅうしを よぎなく された. É da escrita e das notícias; você vai lê-la muito mais do que dizê-la.',
        },
        {
          kind: 'paragraph',
          text: 'Com させる, o sujeito é a causa: とつぜんの びょうきが、かれに いんたいを よぎなく させた, “uma doença repentina o obrigou a se aposentar”. Quem é forçado leva に.',
        },
        {
          kind: 'paragraph',
          text: 'を もって vem depois de substantivo e tem dois usos, ambos muito formais. Pode ser o meio: しょめんを もって, “por escrito”; せいいを もって, “com sinceridade”. Ou um limite no tempo: ほんじつを もって へいてんします, “hoje é o último dia”; これを もって おわります, “com isto, encerramos”. Em anúncios e cerimônias, é comum a versão ainda mais educada を もちまして.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Exemplo'],
          rows: [
            ['substantivo + を よぎなく される', 'ser forçado a', 'ちゅうしを よぎなく された'],
            ['substantivo + を よぎなく させる', 'forçar alguém a', 'いんたいを よぎなく させた'],
            ['substantivo + を もって (meio)', 'por meio de, com', 'しょめんを もって'],
            ['substantivo + を もって (limite)', 'até (esta data, a última), com (isto)', 'ほんじつを もって'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '大雨の ため、試合は 中止を 余儀なく された。', reading: 'おおあめの ため、しあいは ちゅうしを よぎなく された。', romaji: 'ooame no tame, shiai wa chuushi o yoginaku sareta', translation: { 'pt-BR': 'Por causa da chuva forte, o jogo teve de ser cancelado.', en: 'Because of the heavy rain, the game had to be called off.' } },
            { japanese: '業績の 悪化に より、会社は 工場の 閉鎖を 余儀なく された。', reading: 'ぎょうせきの あっかに より、かいしゃは こうじょうの へいさを よぎなく された。', romaji: 'gyouseki no akka ni yori, kaisha wa koujou no heisa o yoginaku sareta', translation: { 'pt-BR': 'Com a piora nos resultados, a empresa foi obrigada a fechar a fábrica.', en: 'Falling results forced the company to close the factory.' } },
            { japanese: '突然の 病気が、彼に 引退を 余儀なく させた。', reading: 'とつぜんの びょうきが、かれに いんたいを よぎなく させた。', romaji: 'totsuzen no byouki ga, kare ni intai o yoginaku saseta', translation: { 'pt-BR': 'Uma doença repentina o obrigou a se aposentar.', en: 'A sudden illness forced him to retire.' } },
            { japanese: '結果は、後日 書面を もって お知らせします。', reading: 'けっかは、ごじつ しょめんを もって おしらせします。', romaji: 'kekka wa, gojitsu shomen o motte oshirase shimasu', translation: { 'pt-BR': 'Comunicaremos o resultado por escrito em outra data.', en: 'We will notify you of the results in writing at a later date.' } },
            { japanese: '当店は 本日を もって 閉店いたします。', reading: 'とうてんは ほんじつを もって へいてんいたします。', romaji: 'touten wa honjitsu o motte heiten itashimasu', translation: { 'pt-BR': 'Hoje é o último dia de funcionamento da nossa loja.', en: 'Our shop will close its doors as of today.' } },
            { japanese: 'これを もちまして、本日の 説明会を 終了いたします。', reading: 'これを もちまして、ほんじつの せつめいかいを しゅうりょういたします。', romaji: 'kore o mochimashite, honjitsu no setsumeikai o shuuryou itashimasu', translation: { 'pt-BR': 'Com isto, encerramos a sessão informativa de hoje.', en: 'With this, we bring today’s information session to a close.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Quem é forçado, quem força',
          text: 'Quem é forçado leva される; a causa leva させる. ✗ たいふうは しあいの ちゅうしを よぎなく された diria que o tufão foi forçado. O certo é たいふうで、しあいは ちゅうしを よぎなく された.',
        },
      ],
      quiz: [
        {
          id: 'yogi-q1',
          prompt: { 'pt-BR': 'Complete: “Por causa da chuva forte, o jogo teve de ser cancelado.”', en: 'Fill in: “Because of the heavy rain, the game had to be called off.”' },
          japanese: 'おおあめの ため、しあいは ちゅうしを ＿＿。',
          options: [ja('よぎなく された'), ja('よぎなく させた'), ja('きんじえなかった')],
          answer: 0,
          explanation: 'Quem sofre a imposição (o cancelamento) é o jogo: される. させる pediria a causa como sujeito.',
        },
        {
          id: 'yogi-q2',
          prompt: { 'pt-BR': 'Complete: “Hoje é o último dia da nossa loja.”', en: 'Fill in: “Our shop closes as of today.”' },
          japanese: 'とうてんは ほんじつ＿＿ へいてんいたします。',
          options: [ja('を もって'), ja('を よそに'), ja('に ひきかえ')],
          answer: 0,
          explanation: 'Limite no tempo, num aviso formal: を もって.',
        },
        {
          id: 'yogi-q3',
          prompt: { 'pt-BR': 'Complete: “Comunicaremos o resultado por escrito.”', en: 'Fill in: “We will notify you of the results in writing.”' },
          japanese: 'けっかは、しょめん＿＿ おしらせします。',
          options: [ja('を もって'), ja('を よぎなく'), ja('を さかいに')],
          answer: 0,
          explanation: 'O meio, em estilo formal: を もって.',
        },
        {
          id: 'yogi-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'とつぜんの びょうきが、かれに いんたいを よぎなく させた。',
          options: [
            { 'pt-BR': 'Uma doença repentina o obrigou a se aposentar.', en: 'A sudden illness forced him to retire.' },
            { 'pt-BR': 'Ele se aposentou de repente, sem estar doente.', en: 'He retired suddenly, without being ill.' },
            { 'pt-BR': 'Ele adoeceu porque se aposentou.', en: 'He fell ill because he retired.' },
            { 'pt-BR': 'Ele adiou a aposentadoria apesar da doença.', en: 'He put off retiring despite his illness.' },
          ],
          answer: 0,
          explanation: 'を よぎなく させる: a causa (a doença) força alguém (かれに) a algo.',
        },
        {
          id: 'yogi-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'これを もちまして、ほんじつの かいを しゅうりょういたします。',
          options: [
            { 'pt-BR': 'Com isto, encerramos o encontro de hoje.', en: 'With this, we close today’s meeting.' },
            { 'pt-BR': 'Vamos começar o encontro de hoje.', en: 'Let us begin today’s meeting.' },
            { 'pt-BR': 'Levem isto ao sair do encontro.', en: 'Please take this with you when you leave.' },
            { 'pt-BR': 'O encontro de hoje foi adiado.', en: 'Today’s meeting has been postponed.' },
          ],
          answer: 0,
          explanation: 'を もちまして, a forma mais educada de を もって: “com isto”, em cerimônias.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'shimatsu-da',
      title: { 'pt-BR': 'しまつだ, ずじまい, にいたっては e にいたるまで: acabou assim, acabou sem', en: 'しまつだ, ずじまい, にいたっては and にいたるまで: how it ended up, never got to' },
      summary: {
        'pt-BR': 'De atraso em atraso, ele passou a faltar sem avisar; fui a Kyoto e acabei não vendo o Kinkakuji; em matemática, então, zero toda vez; regras para tudo, da roupa ao cabelo.',
        en: 'Late time after time, he started skipping work without notice; I went to Kyoto and never got to see Kinkakuji; as for maths, zero every time; rules for everything, from clothes to hairstyles.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'しまつだ conta, com crítica, como uma série de coisas ruins terminou num resultado pior ainda. Vem depois do verbo na forma do dicionário (ou na forma ない) e costuma vir com ついには ou とうとう: ついには むだんで やすむ しまつだ. Serve para falar dos outros, ou de si mesmo com vergonha, e aparece na conversa e na escrita.',
        },
        {
          kind: 'paragraph',
          text: 'ずじまい é “acabou sem”: a pessoa pretendia fazer algo, não fez, e agora já passou. Vem depois da forma ない sem o ない (する vira せずじまい), quase sempre no passado: みずじまいだった, いえずじまいだった. Traz um tom de pena.',
        },
        {
          kind: 'paragraph',
          text: 'に いたっては vem depois de substantivo e destaca o caso mais extremo de uma situação ruim: “quanto a X, então…”. に いたるまで também vem depois de substantivo e marca até onde algo chega, muitas vezes com から: ふくそうから かみがたに いたるまで, “da roupa até o cabelo”. As duas são formais.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Exemplo'],
          rows: [
            ['る + しまつだ', 'acabou nisso (ruim, com crítica)', 'むだんで やすむ しまつだ'],
            ['ず + じまい', 'acabou sem fazer', 'みずじまいだった'],
            ['substantivo + に いたっては', 'quanto a (o caso extremo)', 'すうがくに いたっては'],
            ['substantivo + に いたるまで', 'até (todo o alcance)', 'かみがたに いたるまで'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '彼は 遅刻を 繰り返し、ついには 無断で 休む 始末だ。', reading: 'かれは ちこくを くりかえし、ついには むだんで やすむ しまつだ。', romaji: 'kare wa chikoku o kurikaeshi, tsui ni wa mudan de yasumu shimatsu da', translation: { 'pt-BR': 'Ele vivia se atrasando e, no fim, passou a faltar sem avisar.', en: 'He was late again and again, and in the end he started skipping work without notice.' } },
            { japanese: '弟は 遊んで ばかりで、とうとう 留年する 始末だ。', reading: 'おとうとは あそんで ばかりで、とうとう りゅうねんする しまつだ。', romaji: 'otouto wa asonde bakari de, toutou ryuunen suru shimatsu da', translation: { 'pt-BR': 'Meu irmão só quis saber de diversão e acabou repetindo de ano.', en: 'My younger brother did nothing but have fun, and now he has ended up repeating a year.' } },
            { japanese: '京都まで 行ったのに、時間が なくて 金閣寺は 見ずじまいだった。', reading: 'きょうとまで いったのに、じかんが なくて きんかくじは みずじまいだった。', romaji: 'Kyouto made itta noni, jikan ga nakute Kinkakuji wa mizujimai datta', translation: { 'pt-BR': 'Fui até Kyoto, mas, sem tempo, acabei não vendo o Kinkakuji.', en: 'I went all the way to Kyoto, but with no time, I never got to see Kinkakuji.' } },
            { japanese: '結局、彼女に 気持ちを 伝えられずじまいだった。', reading: 'けっきょく、かのじょに きもちを つたえられずじまいだった。', romaji: 'kekkyoku, kanojo ni kimochi o tsutaerarezujimai datta', translation: { 'pt-BR': 'No fim, nunca consegui dizer a ela o que sentia.', en: 'In the end, I never managed to tell her how I felt.' } },
            { japanese: 'どの 教科も 成績が 悪いが、数学に 至っては 毎回 零点だ。', reading: 'どの きょうかも せいせきが わるいが、すうがくに いたっては まいかい れいてんだ。', romaji: 'dono kyouka mo seiseki ga warui ga, suugaku ni itatte wa maikai reiten da', translation: { 'pt-BR': 'As notas são ruins em todas as matérias; em matemática, então, é zero toda vez.', en: 'The marks are bad in every subject, and in maths it is zero every single time.' } },
            { japanese: 'この 学校は、服装から 髪型に 至るまで 細かい 規則が ある。', reading: 'この がっこうは、ふくそうから かみがたに いたるまで こまかい きそくが ある。', romaji: 'kono gakkou wa, fukusou kara kamigata ni itaru made komakai kisoku ga aru', translation: { 'pt-BR': 'Esta escola tem regras detalhadas para tudo, da roupa ao corte de cabelo.', en: 'This school has detailed rules on everything from clothing to hairstyles.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'しまつだ é para o que deu errado',
          text: 'しまつだ só conta resultados ruins. Para um final feliz, não serve: ✗ がんばって、ついに ごうかくする しまつだ. O certo é がんばって、ついに ごうかくした.',
        },
      ],
      quiz: [
        {
          id: 'shimatsu-q1',
          prompt: { 'pt-BR': 'Complete: “Ele vivia se atrasando e, no fim, passou a faltar sem avisar.”', en: 'Fill in: “He was always late, and in the end he started skipping work without notice.”' },
          japanese: 'かれは ちこくを くりかえし、ついには むだんで やすむ ＿＿。',
          options: [ja('しまつだ'), ja('わけが ない'), ja('ことは ない')],
          answer: 0,
          explanation: 'Uma série de coisas ruins que termina pior ainda: しまつだ.',
        },
        {
          id: 'shimatsu-q2',
          prompt: { 'pt-BR': 'Complete: “Fui até Kyoto, mas acabei não vendo o Kinkakuji.”', en: 'Fill in: “I went all the way to Kyoto, but never got to see Kinkakuji.”' },
          japanese: 'きょうとまで いったのに、きんかくじは ＿＿じまいだった。',
          options: [ja('みず'), ja('みない'), ja('みて'), ja('みる')],
          answer: 0,
          explanation: 'ずじまい vem depois da forma ない sem o ない: みずじまい.',
        },
        {
          id: 'shimatsu-q3',
          prompt: { 'pt-BR': 'Complete: “As notas são ruins em tudo; em matemática, então, é zero toda vez.”', en: 'Fill in: “The marks are bad in everything; as for maths, it is zero every time.”' },
          japanese: 'どの きょうかも せいせきが わるいが、すうがく＿＿ まいかい れいてんだ。',
          options: [ja('に いたっては'), ja('を よそに'), ja('を もって')],
          answer: 0,
          explanation: 'O caso mais extremo de uma situação ruim: に いたっては.',
        },
        {
          id: 'shimatsu-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'この がっこうは、ふくそうから かみがたに いたるまで こまかい きそくが ある。',
          options: [
            { 'pt-BR': 'Esta escola tem regras detalhadas para tudo, da roupa ao corte de cabelo.', en: 'This school has detailed rules on everything from clothing to hairstyles.' },
            { 'pt-BR': 'Esta escola só tem regras para a roupa.', en: 'This school only has rules about clothing.' },
            { 'pt-BR': 'Nesta escola, as regras de roupa acabaram levando a regras de cabelo.', en: 'At this school, the clothing rules eventually led to hair rules.' },
            { 'pt-BR': 'Nesta escola, a roupa e o cabelo são livres.', en: 'At this school, clothing and hair are up to you.' },
          ],
          answer: 0,
          explanation: 'から 〜 に いたるまで: todo o alcance, de A até B.',
        },
        {
          id: 'shimatsu-q5',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('がんばって べんきょうし、ついに ごうかくする しまつだ。'), ja('かれは ついに むだんで やすむ しまつだ。'), ja('けっきょく、きもちを つたえられずじまいだった。'), ja('こどもから おとしよりに いたるまで、みんなが まつりを たのしんだ。')],
          answer: 0,
          explanation: 'しまつだ é só para resultados ruins. Passar na prova é um final feliz: ごうかくした.',
        },
      ],
    },
    // ---------------------------------------------------------------- cause and evaluation
    {
      kind: 'lesson',
      id: 'yue-ni',
      title: { 'pt-BR': 'ゆえに, ばこそ e こととて: “porque” em estilo escrito', en: 'ゆえに, ばこそ and こととて: “because” in written style' },
      summary: {
        'pt-BR': 'Erros da juventude; por ser honesto, ele sai perdendo; digo isso justamente porque penso em você; por falta de prática, causei transtorno.',
        en: 'Mistakes of youth; because he is honest, he often loses out; I say it precisely because I care about you; being new to this, I caused you trouble.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'ゆえ(に) é “por causa de”, “porque”, num estilo escrito e formal. Com substantivo, entra direto ou com の: わかさゆえ, びょうきの ゆえに; antes de outro substantivo, vira ゆえの: わかさゆえの あやまち. Com verbo e adjetivo em い, entra a forma comum, com ou sem が: あいする(が) ゆえに. Adjetivo em な e substantivo no fim da oração levam である: しょうじきであるが ゆえに. No começo da frase, ゆえに é “portanto”, como em matemática.',
        },
        {
          kind: 'paragraph',
          text: 'ばこそ vem depois da forma ば: “justamente porque”. Destaca um motivo real, e a frase costuma terminar com のだ ou のです: あなたを おもえばこそ、いうのです. Com substantivo e adjetivo em な, fica であればこそ. É da escrita e da fala formal; na conversa, からこそ é mais comum.',
        },
        {
          kind: 'paragraph',
          text: 'こととて é “como”, “por ser”, para pedir desculpas ou compreensão. É muito formal e antiquado, de cartas e falas cerimoniosas, e muitas vezes vem com ぬ, o ない antigo: なれぬ こととて, “por não estar acostumado”. Vem depois da forma comum ou de substantivo + の; adjetivo em な leva な: きゅうな こととて. Você vai mais ler e ouvir do que usar.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Registro'],
          rows: [
            ['ゆえ(に) / が ゆえに', 'por causa de, porque', 'escrita formal'],
            ['forma ば + こそ', 'justamente porque', 'escrita, fala formal'],
            ['こととて', 'como, por ser (desculpa)', 'muito formal, antiquado'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '若さゆえの 過ちは、誰にでも ある ものだ。', reading: 'わかさゆえの あやまちは、だれにでも ある ものだ。', romaji: 'wakasa yue no ayamachi wa, dare ni demo aru mono da', translation: { 'pt-BR': 'Erros de juventude, todo mundo comete.', en: 'Everyone makes mistakes that come from being young.' } },
            { japanese: '彼は 正直であるが ゆえに、損を する ことも 多い。', reading: 'かれは しょうじきであるが ゆえに、そんを する ことも おおい。', romaji: 'kare wa shoujiki de aru ga yue ni, son o suru koto mo ooi', translation: { 'pt-BR': 'Por ser honesto, ele muitas vezes sai perdendo.', en: 'Because he is honest, he often ends up losing out.' } },
            { japanese: 'あなたの ことを 思えばこそ、厳しい ことを 言うのです。', reading: 'あなたの ことを おもえばこそ、きびしい ことを いうのです。', romaji: 'anata no koto o omoeba koso, kibishii koto o iu no desu', translation: { 'pt-BR': 'Digo coisas duras justamente porque penso em você.', en: 'It is precisely because I care about you that I say harsh things.' } },
            { japanese: '健康であればこそ、好きな 仕事も 続けられる。', reading: 'けんこうであればこそ、すきな しごとも つづけられる。', romaji: 'kenkou de areba koso, suki na shigoto mo tsuzukerareru', translation: { 'pt-BR': 'É justamente por ter saúde que se consegue seguir no trabalho de que se gosta.', en: 'It is precisely because you are healthy that you can keep doing the work you love.' } },
            { japanese: '慣れぬ こととて、ご迷惑を おかけしました。', reading: 'なれぬ こととて、ごめいわくを おかけしました。', romaji: 'narenu koto tote, gomeiwaku o okake shimashita', translation: { 'pt-BR': 'Por falta de prática, acabei causando transtorno a vocês.', en: 'Being new to this, I have caused you trouble.' } },
            { japanese: '急な こととて、何の おもてなしも できませんが、どうぞ ごゆっくり。', reading: 'きゅうな こととて、なんの おもてなしも できませんが、どうぞ ごゆっくり。', romaji: 'kyuu na koto tote, nan no omotenashi mo dekimasen ga, douzo goyukkuri', translation: { 'pt-BR': 'Foi tudo de repente, então não temos nada à altura para oferecer, mas fiquem à vontade.', en: 'As this was so sudden, we have nothing much to offer you, but please make yourselves at home.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'ばこそ fala de fatos',
          text: 'ばこそ parece uma condição, mas dá um motivo real, já conhecido. Para uma hipótese, use só ば: ✗ あした あめが ふればこそ、しあいは ちゅうしに なる. O certo é あした あめが ふれば、しあいは ちゅうしに なる.',
        },
      ],
      quiz: [
        {
          id: 'yue-q1',
          prompt: { 'pt-BR': 'Complete: “Erros de juventude, todo mundo tem.”', en: 'Fill in: “Everyone has the mistakes of youth.”' },
          japanese: 'わかさ＿＿ あやまちは、だれにでも ある。',
          options: [ja('ゆえの'), ja('ばこそ'), ja('こととて')],
          answer: 0,
          explanation: 'Antes de outro substantivo (あやまち), ゆえ vira ゆえの.',
        },
        {
          id: 'yue-q2',
          prompt: { 'pt-BR': 'Complete: “Digo isso justamente porque penso em você.”', en: 'Fill in: “I say this precisely because I care about you.”' },
          japanese: 'あなたの ことを ＿＿こそ、いうのです。',
          options: [ja('おもえば'), ja('おもう'), ja('おもうなら')],
          answer: 0,
          explanation: 'ばこそ pede a forma ば: おもえばこそ.',
        },
        {
          id: 'yue-q3',
          prompt: { 'pt-BR': 'Complete, em estilo cerimonioso: “Como foi de repente, não temos nada à altura para oferecer…”', en: 'Fill in, in ceremonious style: “As this was so sudden, we have nothing much to offer…”' },
          japanese: 'きゅうな ＿＿、なんの おもてなしも できませんが…。',
          options: [ja('こととて'), ja('ばこそ'), ja('くせに')],
          answer: 0,
          explanation: 'Um motivo dado como desculpa, em estilo cerimonioso: こととて.',
        },
        {
          id: 'yue-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'けんこうであればこそ、すきな しごとも つづけられる。',
          options: [
            { 'pt-BR': 'É justamente por ter saúde que se consegue seguir no trabalho de que se gosta.', en: 'It is precisely because you are healthy that you can keep doing the work you love.' },
            { 'pt-BR': 'Mesmo sem saúde, dá para seguir no trabalho de que se gosta.', en: 'Even without good health, you can keep doing the work you love.' },
            { 'pt-BR': 'Gostar demais do trabalho acaba com a saúde.', en: 'Loving your work too much ruins your health.' },
            { 'pt-BR': 'Para ter saúde, é preciso largar o trabalho.', en: 'To be healthy, you have to give up work.' },
          ],
          answer: 0,
          explanation: 'ばこそ: destaca o motivo (ter saúde).',
        },
        {
          id: 'yue-q5',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('あした あめが ふればこそ、しあいは ちゅうしに なる。'), ja('わかさゆえの あやまちは だれにでも ある。'), ja('なれぬ こととて、ごめいわくを おかけしました。'), ja('あなたを おもえばこそ、きびしく いうのです。')],
          answer: 0,
          explanation: 'ばこそ dá um motivo real, não uma hipótese. Para amanhã, use só ば: ふれば.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'ni-taru',
      title: { 'pt-BR': 'にたる, にたえる e にあたらない: vale, não dá para ver, não há por quê', en: 'にたる, にたえる and にあたらない: worthy of, unbearable to see, no reason to' },
      summary: {
        'pt-BR': 'Uma pessoa digna de confiança; um detalhe sem importância; uma cena insuportável de ver; não há por que se surpreender.',
        en: 'A person worthy of trust; a trivial detail; a scene too terrible to look at; nothing to be surprised about.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'に たる é “digno de”, “que merece”: しんらいに たる じんぶつ, “uma pessoa digna de confiança”. Vem depois do verbo na forma do dicionário ou de um substantivo de ação, e quase sempre vai antes de outro substantivo. A negativa, に たりない (ou に たらない), é “não vale”: とるに たりない, “insignificante”; おそれるに たりない, “não há o que temer”.',
        },
        {
          kind: 'paragraph',
          text: 'に たえる vem depois de verbo ou de substantivo, como かんしょう: “ter qualidade para”, “aguentar”. おとなの かんしょうにも たえる é “bom o bastante para adultos assistirem”. Já みるに たえない e きくに たえない são “insuportável de ver, de ouvir”: algo feio, cruel ou lamentável demais. Com substantivos de emoção, に たえない é outra coisa, “não consigo conter”: かんしゃに たえません, “sou imensamente grato”.',
        },
        {
          kind: 'paragraph',
          text: 'に あたらない vem depois do verbo na forma do dicionário, quase sempre com には: “não há por que”. Aparece com verbos de reação, como おどろく, せめる e ひなんする: おどろくには あたらない. As três formas são formais, de textos, críticas e discursos.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Exemplo'],
          rows: [
            ['に たる / に たりない', 'digno de / não vale', 'しんらいに たる, とるに たりない'],
            ['に たえる / に たえない', 'tem qualidade para / insuportável de (com emoção: imensamente)', 'かんしょうに たえる, みるに たえない'],
            ['には あたらない', 'não há por que', 'おどろくには あたらない'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '彼は 信頼に 足る 人物だ。', reading: 'かれは しんらいに たる じんぶつだ。', romaji: 'kare wa shinrai ni taru jinbutsu da', translation: { 'pt-BR': 'Ele é uma pessoa digna de confiança.', en: 'He is a person worthy of trust.' } },
            { japanese: 'そんな 取るに 足りない ことで、悩む 必要は ない。', reading: 'そんな とるに たりない ことで、なやむ ひつようは ない。', romaji: 'sonna toru ni tarinai koto de, nayamu hitsuyou wa nai', translation: { 'pt-BR': 'Não precisa se preocupar com uma coisa tão insignificante.', en: 'There is no need to worry over something so trivial.' } },
            { japanese: 'この 映画は、大人の 鑑賞にも 十分 堪える 作品だ。', reading: 'この えいがは、おとなの かんしょうにも じゅうぶん たえる さくひんだ。', romaji: 'kono eiga wa, otona no kanshou ni mo juubun taeru sakuhin da', translation: { 'pt-BR': 'Este filme tem qualidade de sobra para agradar também aos adultos.', en: 'This film is well worth watching for adults too.' } },
            { japanese: '事故現場は、見るに 堪えない 状態だった。', reading: 'じこげんばは、みるに たえない じょうたいだった。', romaji: 'jiko genba wa, miru ni taenai joutai datta', translation: { 'pt-BR': 'O local do acidente estava num estado insuportável de ver.', en: 'The scene of the accident was too terrible to look at.' } },
            { japanese: '経験の 浅い 新人が ミスを するのは、驚くには 当たらない。', reading: 'けいけんの あさい しんじんが ミスを するのは、おどろくには あたらない。', romaji: 'keiken no asai shinjin ga misu o suru no wa, odoroku ni wa ataranai', translation: { 'pt-BR': 'Não há por que se surpreender que um novato sem experiência cometa erros.', en: 'It is no surprise that an inexperienced newcomer makes mistakes.' } },
            { japanese: '彼の 判断は 正しかったのだから、責めるには 当たらない。', reading: 'かれの はんだんは ただしかったのだから、せめるには あたらない。', romaji: 'kare no handan wa tadashikatta no da kara, semeru ni wa ataranai', translation: { 'pt-BR': 'A decisão dele estava certa, então não há por que culpá-lo.', en: 'His decision was right, so there is no reason to blame him.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'みるに たえない não é elogio',
          text: 'みるに たえない é sempre negativo: algo feio, cruel ou triste demais para olhar. Para algo lindo, não serve: ✗ この けしきは うつくしくて、みるに たえない. Diga この けしきは みる かちが ある, ou みごとだ.',
        },
      ],
      quiz: [
        {
          id: 'taru-q1',
          prompt: { 'pt-BR': 'Complete: “Ele é uma pessoa digna de confiança.”', en: 'Fill in: “He is a person worthy of trust.”' },
          japanese: 'かれは しんらいに ＿＿ じんぶつだ。',
          options: [ja('たる'), ja('たえない'), ja('あたらない')],
          answer: 0,
          explanation: '“Digno de”: しんらいに たる. As outras duas dariam um sentido negativo.',
        },
        {
          id: 'taru-q2',
          prompt: { 'pt-BR': 'Complete: “O local do acidente estava num estado insuportável de ver.”', en: 'Fill in: “The scene of the accident was too terrible to look at.”' },
          japanese: 'じこげんばは みるに ＿＿ じょうたいだった。',
          options: [ja('たえない'), ja('たる'), ja('たりない')],
          answer: 0,
          explanation: '“Insuportável de ver”: みるに たえない. みるに たりない seria “não vale a pena ver”.',
        },
        {
          id: 'taru-q3',
          prompt: { 'pt-BR': 'Complete: “Não há por que se surpreender que um novato erre.”', en: 'Fill in: “It is no surprise that a newcomer makes mistakes.”' },
          japanese: 'しんじんが ミスを するのは、おどろくには ＿＿。',
          options: [ja('あたらない'), ja('たえない'), ja('たる')],
          answer: 0,
          explanation: 'Com verbo de reação, “não há por que”: には あたらない.',
        },
        {
          id: 'taru-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'そんな とるに たりない ことで なやむな。',
          options: [
            { 'pt-BR': 'Não se preocupe com uma coisa tão insignificante.', en: 'Do not worry about something so trivial.' },
            { 'pt-BR': 'Não pegue o que não é suficiente.', en: 'Do not take what is not enough.' },
            { 'pt-BR': 'Pegue o que precisar e não se preocupe.', en: 'Take what you need and do not worry.' },
            { 'pt-BR': 'Não se preocupe por não ter o bastante.', en: 'Do not worry about not having enough.' },
          ],
          answer: 0,
          explanation: 'とるに たりない: tão pequeno que nem merece atenção.',
        },
        {
          id: 'taru-q5',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('この けしきは うつくしくて、みるに たえない。'), ja('じこげんばは みるに たえない じょうたいだった。'), ja('かれは しんらいに たる じんぶつだ。'), ja('しんじんが ミスを するのは、おどろくには あたらない。')],
          answer: 0,
          explanation: 'みるに たえない é sempre negativo. Para uma paisagem bonita, diga みる かちが ある.',
        },
      ],
    },
  ],
};
