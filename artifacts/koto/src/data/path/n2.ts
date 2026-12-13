import type { PathLevel } from '../../types/path';
// .ts extensions let the content check import this file under plain Node.
import { sameInEveryLocale as ja } from '../../strings/locale.ts';

/**
 * N2: the grammar of the second JLPT level, after N3. Much of it belongs to writing and formal speech,
 * and the lessons say so. Examples are in normal script; every example with kanji carries its kana
 * reading. Tables and quizzes stay in kana, as in N3.
 */
export const n2: PathLevel = {
  id: 'n2',
  badge: 'N2',
  title: { 'pt-BR': 'JLPT N2', en: 'JLPT N2' },
  summary: {
    'pt-BR': 'A gramática do segundo nível, muito presente em textos e na fala formal: certeza e impossibilidade, “não só… mas também”, condições e limites, concessão, ものだ e ことだ, mudança gradual, recusas educadas e as expressões de notícias e relatórios.',
    en: 'The grammar of the second level, common in writing and formal speech: certainty and impossibility, “not only… but also”, conditions and limits, concession, ものだ and ことだ, gradual change, polite refusals and the expressions of news and reports.',
  },
  tools: [
    { href: '/kanji/treinar', label: { 'pt-BR': 'Treino de kanji', en: 'Kanji practice' } },
    { href: '/vocabulario', label: { 'pt-BR': 'Vocabulário', en: 'Vocabulary' } },
    { href: '/simulados/jlpt-n2-mini', label: { 'pt-BR': 'Simulado N2', en: 'N2 mock exam' } },
  ],
  steps: [
    // ---------------------------------------------------------------- certainty and impossibility
    {
      kind: 'lesson',
      id: 'wake-ga-nai',
      title: { 'pt-BR': 'わけがない, はずがない e ないことはない: não tem como, até dá', en: 'わけがない, はずがない and ないことはない: no way, it is not impossible' },
      summary: {
        'pt-BR': 'Depois de tanto treino, não tem como perder; a porta não pode estar aberta; é longe, mas até dá para ir a pé.',
        en: 'After all that practice, there is no way we will lose; the door cannot be open; it is far, but you could walk it.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'わけが ない nega com força: “não tem como”, “de jeito nenhum”. Vem depois da forma comum; adjetivos em な levam な, e substantivos levam の ou である: しずかな わけが ない, かれが はんにんの わけが ない. Na conversa, o が costuma cair: そんな わけ ない.',
        },
        {
          kind: 'paragraph',
          text: 'はずが ない quer dizer quase o mesmo, mas parte de um raciocínio: pelo que eu sei, não pode ser. かぎを かけたから、あいて いる はずが ない. Em muitas frases, as duas servem; わけが ない soa mais enfático.',
        },
        {
          kind: 'paragraph',
          text: 'ない ことは ない é uma dupla negação: “não é que não…”. O resultado é um “sim” sem entusiasmo: dá, mas com ressalvas. Vem depois da forma ない: いけない ことは ない, “até dá para ir”. É da conversa e costuma vir com けど.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Exemplo'],
          rows: [
            ['わけが ない', 'não tem como (negação forte)', 'かれが まける わけが ない'],
            ['はずが ない', 'não pode ser (por raciocínio)', 'ドアが あいて いる はずが ない'],
            ['ない ことは ない', 'até dá, mas com ressalvas', 'あるいて いけない ことは ない'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'あんなに 練習したんだから、負ける わけが ない。', reading: 'あんなに れんしゅうしたんだから、まける わけが ない。', romaji: 'anna ni renshuu shita n da kara, makeru wake ga nai', translation: { 'pt-BR': 'Depois de tanto treino, não tem como perder.', en: 'After all that practice, there is no way we will lose.' } },
            { japanese: '彼女が そんな ことを 言う わけが ありません。', reading: 'かのじょが そんな ことを いう わけが ありません。', romaji: 'kanojo ga sonna koto o iu wake ga arimasen', translation: { 'pt-BR': 'Não tem como ela dizer uma coisa dessas.', en: 'There is no way she would say something like that.' } },
            { japanese: '鍵は ちゃんと かけたから、開いて いる はずが ない。', reading: 'かぎは ちゃんと かけたから、あいて いる はずが ない。', romaji: 'kagi wa chanto kaketa kara, aite iru hazu ga nai', translation: { 'pt-BR': 'Tranquei direitinho, então não pode estar aberta.', en: 'I locked it properly, so it cannot be open.' } },
            { japanese: '少し 遠いけど、歩いて 行けない ことは ない。', reading: 'すこし とおいけど、あるいて いけない ことは ない。', romaji: 'sukoshi tooi kedo, aruite ikenai koto wa nai', translation: { 'pt-BR': 'É um pouco longe, mas até dá para ir a pé.', en: 'It is a bit far, but you could walk there.' } },
            { japanese: '納豆は 食べられない ことは ないですが、あまり 好きじゃ ありません。', reading: 'なっとうは たべられない ことは ないですが、あまり すきじゃ ありません。', romaji: 'nattou wa taberarenai koto wa nai desu ga, amari suki ja arimasen', translation: { 'pt-BR': 'Até consigo comer natto, mas não gosto muito.', en: 'I can eat natto, but I do not really like it.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'わけが ない ou わけでは ない?',
          text: 'わけでは ない (N3) nega só em parte: “não é que…”. わけが ない nega tudo: “não tem como”. きらいな わけでは ない é “não é que eu não goste”; きらいな わけが ない é “não tem como eu não gostar”.',
        },
      ],
      quiz: [
        {
          id: 'wake2-q1',
          prompt: { 'pt-BR': 'Complete: “Depois de tanto treino, não tem como perder.”', en: 'Fill in: “After all that practice, there is no way we will lose.”' },
          japanese: 'あんなに れんしゅうしたんだから、まける ＿＿。',
          options: [ja('わけが ない'), ja('わけでは ない'), ja('わけだ')],
          answer: 0,
          explanation: 'Negação forte, “não tem como”: わけが ない. わけでは ない seria só “não é que vamos perder”.',
        },
        {
          id: 'wake2-q2',
          prompt: { 'pt-BR': 'Complete: “Tranquei a porta, então ela não pode estar aberta.”', en: 'Fill in: “I locked the door, so it cannot be open.”' },
          japanese: 'かぎを かけたから、ドアが あいて いる ＿＿。',
          options: [ja('はずが ない'), ja('はずだ'), ja('はずに なる')],
          answer: 0,
          explanation: 'Pelo raciocínio (tranquei), não pode ser: はずが ない. はずだ diria o contrário: “deve estar aberta”.',
        },
        {
          id: 'wake2-q3',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'からい ものは たべられない ことは ない。',
          options: [
            { 'pt-BR': 'Até consigo comer comida apimentada.', en: 'I can eat spicy food, more or less.' },
            { 'pt-BR': 'Não consigo comer comida apimentada.', en: 'I cannot eat spicy food.' },
            { 'pt-BR': 'Não preciso comer comida apimentada.', en: 'I do not need to eat spicy food.' },
            { 'pt-BR': 'Não tem como eu comer comida apimentada.', en: 'There is no way I could eat spicy food.' },
          ],
          answer: 0,
          explanation: 'Dupla negação: “não é que eu não consiga”. Ou seja, consigo, sem muito entusiasmo.',
        },
        {
          id: 'wake2-q4',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('この へやが しずかだ わけが ない。'), ja('かのじょが そんな ことを いう わけが ない。'), ja('かぎを かけたから、あいて いる はずが ない。'), ja('すこし とおいけど、あるいて いけない ことは ない。')],
          answer: 0,
          explanation: 'Antes de わけ, adjetivo em な leva な: しずかな わけが ない.',
        },
        {
          id: 'wake2-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'かれが しらない わけが ない。',
          options: [
            { 'pt-BR': 'Não tem como ele não saber.', en: 'There is no way he does not know.' },
            { 'pt-BR': 'Não é que ele não saiba.', en: 'It is not that he does not know.' },
            { 'pt-BR': 'Então é por isso que ele não sabe.', en: 'So that is why he does not know.' },
            { 'pt-BR': 'Ele não precisa saber.', en: 'He does not need to know.' },
          ],
          answer: 0,
          explanation: 'わけが ない nega com força: é impossível que ele não saiba. わけでは ない seria “não é que…”.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'ni-chigainai',
      title: { 'pt-BR': 'にちがいない, にきまっている e おそれがある: certeza e risco', en: 'にちがいない, にきまっている and おそれがある: certainty and risk' },
      summary: {
        'pt-BR': 'A luz está acesa, então com certeza ele está em casa; claro que é mentira; há risco de o rio transbordar.',
        en: 'The light is on, so he must be home; of course it is a lie; there is a risk the river will overflow.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'に ちがいない diz que você tem certeza, a partir de algum indício: “com certeza”, “só pode ser”. Aparece mais na escrita e na fala cuidadosa; na conversa do dia a dia, muita gente prefere きっと 〜と おもう.',
        },
        {
          kind: 'paragraph',
          text: 'に きまって いる também é certeza, mas é da conversa e mais pessoal, às vezes até teimosa: “é óbvio”, “claro que”. As duas vêm depois da forma comum, e substantivos e adjetivos em な entram direto, sem だ: うそに きまって いる, びょうきに ちがいない.',
        },
        {
          kind: 'paragraph',
          text: 'おそれが ある é “há risco de”. É formal, típico de notícias, previsões do tempo e avisos, e só serve para coisas ruins. Vem depois do verbo na forma do dicionário ou na forma ない (em notícias, também na forma た), ou de substantivo + の: おおあめの おそれが ある, まにあわない おそれが ある.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Registro'],
          rows: [
            ['に ちがいない', 'tenho certeza (por indícios)', 'escrita, fala cuidadosa'],
            ['に きまって いる', 'é óbvio, claro que', 'conversa'],
            ['おそれが ある', 'há risco de (algo ruim)', 'formal: notícias, avisos'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '電気が ついて いるから、彼は 家に いるに 違いない。', reading: 'でんきが ついて いるから、かれは いえに いるに ちがいない。', romaji: 'denki ga tsuite iru kara, kare wa ie ni iru ni chigainai', translation: { 'pt-BR': 'A luz está acesa, então com certeza ele está em casa.', en: 'The light is on, so he must be at home.' } },
            { japanese: 'あの 店は いつも 行列が できて いる。きっと おいしいに 違いない。', reading: 'あの みせは いつも ぎょうれつが できて いる。きっと おいしいに ちがいない。', romaji: 'ano mise wa itsumo gyouretsu ga dekite iru. kitto oishii ni chigainai', translation: { 'pt-BR': 'Aquele restaurante sempre tem fila. Com certeza é bom.', en: 'There is always a queue at that restaurant. It must be good.' } },
            { japanese: 'そんな 話、うそに 決まって いるよ。', reading: 'そんな はなし、うそに きまって いるよ。', romaji: 'sonna hanashi, uso ni kimatte iru yo', translation: { 'pt-BR': 'Essa história? Claro que é mentira.', en: 'That story? It is obviously a lie.' } },
            { japanese: '毎日 遊んで ばかり いたら、試験に 落ちるに 決まって いる。', reading: 'まいにち あそんで ばかり いたら、しけんに おちるに きまって いる。', romaji: 'mainichi asonde bakari itara, shiken ni ochiru ni kimatte iru', translation: { 'pt-BR': 'Se ficar só brincando todo dia, é claro que vai ser reprovado.', en: 'If you do nothing but play every day, of course you will fail the exam.' } },
            { japanese: '台風の 影響で、川が あふれる おそれが あります。', reading: 'たいふうの えいきょうで、かわが あふれる おそれが あります。', romaji: 'taifuu no eikyou de, kawa ga afureru osore ga arimasu', translation: { 'pt-BR': 'Por causa do tufão, há risco de o rio transbordar.', en: 'Because of the typhoon, there is a risk the river will overflow.' } },
            { japanese: 'この ままでは、工事が 遅れる おそれが ある。', reading: 'この ままでは、こうじが おくれる おそれが ある。', romaji: 'kono mama de wa, kouji ga okureru osore ga aru', translation: { 'pt-BR': 'Do jeito que está, há risco de a obra atrasar.', en: 'At this rate, the construction work may be delayed.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'おそれ só para o que é ruim',
          text: 'Não use おそれが ある para coisas boas: ✗ あしたは はれる おそれが あります. Para uma possibilidade boa ou neutra, use かもしれない: あしたは はれるかもしれません.',
        },
      ],
      quiz: [
        {
          id: 'chigai-q1',
          prompt: { 'pt-BR': 'Complete: “A luz está acesa, então com certeza ele está em casa.”', en: 'Fill in: “The light is on, so he must be at home.”' },
          japanese: 'でんきが ついて いるから、かれは いえに いる＿＿。',
          options: [ja('に ちがいない'), ja('おそれが ある'), ja('ことは ない')],
          answer: 0,
          explanation: 'Certeza a partir de um indício (a luz acesa): に ちがいない. おそれが ある é risco de algo ruim.',
        },
        {
          id: 'chigai-q2',
          prompt: { 'pt-BR': 'Complete: “Essa história? Claro que é mentira.”', en: 'Fill in: “That story? Of course it is a lie.”' },
          japanese: 'そんな はなし、うそ＿＿ きまって いるよ。',
          options: [ja('に'), ja('だ'), ja('の'), ja('で')],
          answer: 0,
          explanation: 'O substantivo entra direto, sem だ, e leva só に: うそに きまって いる.',
        },
        {
          id: 'chigai-q3',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'おおあめで、がけが くずれる おそれが あります。',
          options: [
            { 'pt-BR': 'Com a chuva forte, há risco de o barranco desabar.', en: 'With the heavy rain, there is a risk of a landslide.' },
            { 'pt-BR': 'Com a chuva forte, o barranco desabou.', en: 'With the heavy rain, the slope collapsed.' },
            { 'pt-BR': 'Mesmo com chuva forte, o barranco não vai desabar.', en: 'Even with heavy rain, the slope will not collapse.' },
            { 'pt-BR': 'Tenho medo de chuva forte.', en: 'I am afraid of heavy rain.' },
          ],
          answer: 0,
          explanation: 'おそれが ある: há risco de algo ruim acontecer. Ainda não aconteceu.',
        },
        {
          id: 'chigai-q4',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('あしたは はれる おそれが あります。'), ja('あしたは おおあめの おそれが あります。'), ja('かれは いえに いるに ちがいない。'), ja('そんなの うそに きまって いる。')],
          answer: 0,
          explanation: 'おそれが ある é só para coisas ruins. Para tempo bom, use かもしれない.',
        },
        {
          id: 'chigai-q5',
          prompt: { 'pt-BR': 'Complete: “Ele sempre se atrasa. Claro que hoje também vai se atrasar!”', en: 'Fill in: “He is always late. Of course he will be late today too!”' },
          japanese: 'かれは いつも おくれるから、きょうも おくれる＿＿よ。',
          options: [ja('に きまって いる'), ja('はずが ない'), ja('ことは ない')],
          answer: 0,
          explanation: 'Certeza da conversa, com tom pessoal: に きまって いる. はずが ない diria o contrário.',
        },
      ],
    },
    // ---------------------------------------------------------------- adding and limiting
    {
      kind: 'lesson',
      id: 'bakari-ka',
      title: { 'pt-BR': 'だけでなく, ばかりでなく, ばかりか e のみならず: não só… mas também', en: 'だけでなく, ばかりでなく, ばかりか and のみならず: not only… but also' },
      summary: {
        'pt-BR': 'Ele fala inglês e também chinês; não pediu desculpas e ainda reclamou; um problema do mundo inteiro.',
        en: 'He speaks English and Chinese too; he did not apologise and even complained; a problem for the whole world.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'As quatro formas querem dizer “não só A, mas também B”. A segunda parte costuma levar も, まで ou さえ. Vêm depois da forma comum; substantivos entram direto, e adjetivos em な levam な: べんりなだけでなく. Com のみならず, o substantivo entra direto (くにのみならず), mas adjetivo em な e substantivo no fim da oração levam である: べんりであるのみならず.',
        },
        {
          kind: 'paragraph',
          text: 'A diferença está no tom. だけでなく é a mais neutra; na conversa, vira だけじゃなくて. ばかりでなく é um pouco mais formal. のみならず é de texto escrito e de discurso.',
        },
        {
          kind: 'paragraph',
          text: 'ばかりか acrescenta surpresa: a segunda parte vai além do que se esperava, “e ainda por cima”, “e até”. Por isso, depois de ばかりか não vêm ordens, pedidos nem convites. Para isso, use だけでなく.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Registro', 'Nuance'],
          rows: [
            ['だけでなく', 'neutra (conversa: だけじゃなくて)', 'não só… mas também'],
            ['ばかりでなく', 'um pouco mais formal', 'não só… mas também'],
            ['ばかりか', 'escrita, fala cuidadosa', 'e ainda por cima, e até (surpresa)'],
            ['のみならず', 'formal, escrita', 'não só… (textos, discursos)'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '彼は 英語だけでなく、中国語も 話せます。', reading: 'かれは えいごだけでなく、ちゅうごくごも はなせます。', romaji: 'kare wa eigo dake de naku, chuugokugo mo hanasemasu', translation: { 'pt-BR': 'Ele fala não só inglês, mas também chinês.', en: 'He speaks not only English but also Chinese.' } },
            { japanese: 'この 店は 安いばかりでなく、サービスも いい。', reading: 'この みせは やすいばかりでなく、サービスも いい。', romaji: 'kono mise wa yasui bakari de naku, saabisu mo ii', translation: { 'pt-BR': 'Esta loja não só é barata, como também atende bem.', en: 'This shop is not only cheap, the service is good too.' } },
            { japanese: '彼は 謝らないばかりか、文句まで 言った。', reading: 'かれは あやまらないばかりか、もんくまで いった。', romaji: 'kare wa ayamaranai bakari ka, monku made itta', translation: { 'pt-BR': 'Ele não só não pediu desculpas, como ainda reclamou.', en: 'Not only did he not apologise, he even complained.' } },
            { japanese: 'この 歌は 日本ばかりか、海外でも 人気が ある。', reading: 'この うたは にほんばかりか、かいがいでも にんきが ある。', romaji: 'kono uta wa Nihon bakari ka, kaigai de mo ninki ga aru', translation: { 'pt-BR': 'Esta música faz sucesso não só no Japão, mas até no exterior.', en: 'This song is popular not only in Japan but even abroad.' } },
            { japanese: '環境問題は 一つの 国のみならず、世界全体の 問題だ。', reading: 'かんきょうもんだいは ひとつの くにのみならず、せかいぜんたいの もんだいだ。', romaji: 'kankyou mondai wa hitotsu no kuni nomi narazu, sekai zentai no mondai da', translation: { 'pt-BR': 'A questão ambiental não é problema de um só país, mas do mundo inteiro.', en: 'Environmental problems are not just one country’s problem but the whole world’s.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'ばかりか não pede nada',
          text: 'Depois de ばかりか não vem ordem, pedido nem convite: ✗ えいごばかりか、ちゅうごくごも べんきょうしなさい. Com だけでなく, pode: えいごだけでなく、ちゅうごくごも べんきょうしなさい.',
        },
      ],
      quiz: [
        {
          id: 'bakari-q1',
          prompt: { 'pt-BR': 'Complete: “Ele fala não só inglês, mas também chinês.”', en: 'Fill in: “He speaks not only English but also Chinese.”' },
          japanese: 'かれは えいご＿＿、ちゅうごくごも はなせます。',
          options: [ja('だけでなく'), ja('しか'), ja('ほど')],
          answer: 0,
          explanation: '“Não só… mas também”: だけでなく, com も na segunda parte.',
        },
        {
          id: 'bakari-q2',
          prompt: { 'pt-BR': 'Complete: “Estude não só inglês, mas também chinês.” (é uma ordem)', en: 'Fill in: “Study not only English but Chinese too.” (an order)' },
          japanese: 'えいご＿＿、ちゅうごくごも べんきょうしなさい。',
          options: [ja('だけでなく'), ja('ばかりか'), ja('しか')],
          answer: 0,
          explanation: 'Depois de ばかりか não vem ordem. Com だけでなく, pode.',
        },
        {
          id: 'bakari-q3',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'かれは しゅくだいを わすれたばかりか、きょうかしょも もって こなかった。',
          options: [
            { 'pt-BR': 'Ele não só esqueceu a lição de casa, como nem trouxe o livro.', en: 'Not only did he forget his homework, he did not even bring his textbook.' },
            { 'pt-BR': 'Ele só esqueceu a lição de casa.', en: 'He only forgot his homework.' },
            { 'pt-BR': 'Ele acabou de esquecer a lição de casa.', en: 'He has just forgotten his homework.' },
            { 'pt-BR': 'Ele esqueceu a lição de casa porque não trouxe o livro.', en: 'He forgot his homework because he did not bring his textbook.' },
          ],
          answer: 0,
          explanation: 'ばかりか: “e ainda por cima”. Não confunda com たばかり, “acabei de”.',
        },
        {
          id: 'bakari-q4',
          prompt: { 'pt-BR': 'Qual destas é típica de textos formais e discursos?', en: 'Which of these is typical of formal writing and speeches?' },
          options: [ja('のみならず'), ja('だけじゃなくて'), ja('ばかりじゃなくて')],
          answer: 0,
          explanation: 'のみならず é a forma escrita e formal. As outras duas, com じゃ, são da conversa.',
        },
        {
          id: 'bakari-q5',
          prompt: { 'pt-BR': 'Complete: “Este quarto não só é silencioso, como também pega bastante sol.”', en: 'Fill in: “This room is not only quiet, it gets plenty of sun too.”' },
          japanese: 'この へやは しずか＿＿だけでなく、ひあたりも いい。',
          options: [ja('な'), ja('だ'), ja('の'), ja('に')],
          answer: 0,
          explanation: 'Adjetivo em な leva な antes de だけでなく: しずかなだけでなく.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'ue-ni-ue-de',
      title: { 'pt-BR': 'うえに, たうえで e うえで: além disso, depois de, quando se trata de', en: 'うえに, たうえで and うえで: on top of that, after, when it comes to' },
      summary: {
        'pt-BR': 'O apartamento é pequeno e, além disso, longe; decido depois de conversar com a família; para trabalhar no Japão, o keigo é importante.',
        en: 'The flat is small and far away too; I will decide after talking with my family; when working in Japan, keigo matters.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'うえ quer dizer “em cima”. うえに empilha uma coisa sobre a outra: “além disso”, “e ainda”. As duas partes vão na mesma direção: duas coisas boas ou duas ruins. Vem depois da forma comum; adjetivos em な levam な, e substantivos levam の ou である: しずかな うえに, びじんである うえに.',
        },
        {
          kind: 'paragraph',
          text: 'た + うえで é “depois de fazer, e com base nisso”: primeiro um passo necessário, depois a decisão ou a ação. Soa mais cuidadoso que てから. Com substantivo, fica の うえ(で): かくにんの うえ, comum em avisos.',
        },
        {
          kind: 'paragraph',
          text: 'Com a forma do dicionário, うえで é outra coisa: “para”, “quando se trata de”. Costuma vir com たいせつだ, ひつようだ ou もんだいが ある: にほんで はたらく うえで、けいごは たいせつだ.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Exemplo'],
          rows: [
            ['うえに', 'além disso (mesma direção)', 'せまい うえに、たかい'],
            ['た + うえで', 'depois de (com cuidado), e então', 'そうだんした うえで きめる'],
            ['る + うえで', 'para, quando se trata de', 'はたらく うえで たいせつな こと'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'この 部屋は 狭い うえに、駅からも 遠い。', reading: 'この へやは せまい うえに、えきからも とおい。', romaji: 'kono heya wa semai ue ni, eki kara mo tooi', translation: { 'pt-BR': 'Este apartamento é pequeno e, além disso, fica longe da estação.', en: 'This flat is small, and on top of that it is far from the station.' } },
            { japanese: '今日は 雨が 降って いる うえに、風も 強い。', reading: 'きょうは あめが ふって いる うえに、かぜも つよい。', romaji: 'kyou wa ame ga futte iru ue ni, kaze mo tsuyoi', translation: { 'pt-BR': 'Hoje está chovendo e, além disso, venta forte.', en: 'Today it is raining, and the wind is strong too.' } },
            { japanese: '家族と よく 相談した うえで、決めたいと 思います。', reading: 'かぞくと よく そうだんした うえで、きめたいと おもいます。', romaji: 'kazoku to yoku soudan shita ue de, kimetai to omoimasu', translation: { 'pt-BR': 'Quero decidir depois de conversar bem com a família.', en: 'I would like to decide after talking it over with my family.' } },
            { japanese: '内容を 確認した うえで、サインして ください。', reading: 'ないようを かくにんした うえで、サインして ください。', romaji: 'naiyou o kakunin shita ue de, sain shite kudasai', translation: { 'pt-BR': 'Assine depois de conferir o conteúdo.', en: 'Please sign after checking the contents.' } },
            { japanese: '日本で 働く うえで、敬語は とても 大切です。', reading: 'にほんで はたらく うえで、けいごは とても たいせつです。', romaji: 'Nihon de hataraku ue de, keigo wa totemo taisetsu desu', translation: { 'pt-BR': 'Para trabalhar no Japão, o keigo é muito importante.', en: 'When it comes to working in Japan, keigo is very important.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'うえに soma, não contrasta',
          text: 'Com うえに, as duas partes vão para o mesmo lado: せまい うえに、たかい (dois defeitos). Para um defeito e uma vantagem, use けど: ✗ せまい うえに、やすい. O certo é せまいけど、やすい.',
        },
      ],
      quiz: [
        {
          id: 'ue-q1',
          prompt: { 'pt-BR': 'Complete: “Este restaurante é barato e, além disso, gostoso.”', en: 'Fill in: “This restaurant is cheap, and on top of that it is good.”' },
          japanese: 'この みせは やすい＿＿、おいしい。',
          options: [ja('うえに'), ja('うえで'), ja('あいだに')],
          answer: 0,
          explanation: 'Duas qualidades somadas, na mesma direção: うえに.',
        },
        {
          id: 'ue-q2',
          prompt: { 'pt-BR': 'Complete: “Vou decidir depois de conversar com a família.”', en: 'Fill in: “I will decide after talking with my family.”' },
          japanese: 'かぞくと そうだんした ＿＿、きめます。',
          options: [ja('うえで'), ja('うえに'), ja('ばかりか')],
          answer: 0,
          explanation: 'Primeiro um passo necessário, depois a decisão: た + うえで.',
        },
        {
          id: 'ue-q3',
          prompt: { 'pt-BR': 'Complete: “Para trabalhar no Japão, o keigo é importante.”', en: 'Fill in: “When it comes to working in Japan, keigo is important.”' },
          japanese: 'にほんで はたらく ＿＿、けいごは たいせつです。',
          options: [ja('うえで'), ja('うえに'), ja('けっか')],
          answer: 0,
          explanation: 'Forma do dicionário + うえで: “para”, “quando se trata de”. けっか pediria o passado.',
        },
        {
          id: 'ue-q4',
          prompt: { 'pt-BR': 'Complete: “Leia bem o contrato e só depois assine.”', en: 'Fill in: “Read the contract carefully, and only then sign it.”' },
          japanese: 'けいやくしょを よく ＿＿ うえで、サインして ください。',
          options: [ja('よんだ'), ja('よむ'), ja('よんで'), ja('よまない')],
          answer: 0,
          explanation: 'No sentido de “depois de”, o verbo antes de うえで fica na forma た.',
        },
        {
          id: 'ue-q5',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('この へやは せまい うえに、やちんが やすい。'), ja('この へやは せまい うえに、やちんが たかい。'), ja('よく かんがえた うえで、きめました。'), ja('にほんごを まなぶ うえで、かんじは かかせない。')],
          answer: 0,
          explanation: 'うえに soma coisas do mesmo lado. Pequeno e barato são um defeito e uma vantagem: use けど.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'kagiri',
      title: { 'pt-BR': 'かぎり, ないかぎり e かぎりでは: enquanto, a menos que, pelo que sei', en: 'かぎり, ないかぎり and かぎりでは: as long as, unless, as far as I know' },
      summary: {
        'pt-BR': 'Enquanto tiver saúde, quero trabalhar; a menos que chova, o jogo acontece; pelo que sei, ele é solteiro.',
        en: 'As long as I am healthy, I want to work; unless it rains, the game goes ahead; as far as I know, he is single.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'かぎり quer dizer “limite”. Depois de um verbo ou adjetivo, marca uma condição que vale enquanto durar: “enquanto”, “contanto que”. げんきな かぎり, “enquanto eu tiver saúde”.',
        },
        {
          kind: 'paragraph',
          text: 'Com a forma ない, vira “a menos que”: れんしゅうしない かぎり、じょうずに ならない. A segunda parte costuma dizer o que não vai acontecer ou o que não vai mudar.',
        },
        {
          kind: 'paragraph',
          text: 'かぎりでは, com verbos como しる, きく, みる e しらべる, limita o que você afirma ao que você sabe: “pelo que eu sei”, “pelo que pesquisei”. Também existe a expressão fixa できる かぎり, “o máximo possível”.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Exemplo'],
          rows: [
            ['かぎり', 'enquanto, contanto que', 'にほんに いる かぎり'],
            ['ない かぎり', 'a menos que', 'れんしゅうしない かぎり'],
            ['かぎりでは', 'pelo que (sei, vi, pesquisei)', 'しって いる かぎりでは'],
            ['できる かぎり', 'o máximo possível', 'できる かぎり はやく'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '体が 元気な 限り、働き続けたいです。', reading: 'からだが げんきな かぎり、はたらきつづけたいです。', romaji: 'karada ga genki na kagiri, hatarakitsuzuketai desu', translation: { 'pt-BR': 'Enquanto eu tiver saúde, quero continuar trabalhando.', en: 'As long as I am healthy, I want to keep working.' } },
            { japanese: '雨が 降らない 限り、試合は 予定どおり 行われます。', reading: 'あめが ふらない かぎり、しあいは よていどおり おこなわれます。', romaji: 'ame ga furanai kagiri, shiai wa yotei doori okonawaremasu', translation: { 'pt-BR': 'A menos que chova, o jogo acontece como previsto.', en: 'Unless it rains, the game will go ahead as planned.' } },
            { japanese: '練習しない 限り、上手には なりません。', reading: 'れんしゅうしない かぎり、じょうずには なりません。', romaji: 'renshuu shinai kagiri, jouzu ni wa narimasen', translation: { 'pt-BR': 'A menos que pratique, você não vai melhorar.', en: 'Unless you practise, you will not get better.' } },
            { japanese: '私が 知って いる 限りでは、彼は まだ 独身です。', reading: 'わたしが しって いる かぎりでは、かれは まだ どくしんです。', romaji: 'watashi ga shitte iru kagiri de wa, kare wa mada dokushin desu', translation: { 'pt-BR': 'Pelo que eu sei, ele ainda é solteiro.', en: 'As far as I know, he is still single.' } },
            { japanese: '調べた 限りでは、この 店が 一番 安いです。', reading: 'しらべた かぎりでは、この みせが いちばん やすいです。', romaji: 'shirabeta kagiri de wa, kono mise ga ichiban yasui desu', translation: { 'pt-BR': 'Pelo que pesquisei, esta loja é a mais barata.', en: 'From what I have found, this shop is the cheapest.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'ない かぎり ou ない うちに?',
          text: 'As duas têm ない, mas dizem coisas diferentes. くらく ならない うちに かえろう (N3) é “vamos voltar antes que escureça”. くらく ならない かぎり、だいじょうぶ é “a menos que escureça, está tudo bem”.',
        },
      ],
      quiz: [
        {
          id: 'kagiri-q1',
          prompt: { 'pt-BR': 'Complete: “A menos que chova, o jogo acontece.”', en: 'Fill in: “Unless it rains, the game goes ahead.”' },
          japanese: 'あめが ＿＿ かぎり、しあいは おこなわれます。',
          options: [ja('ふらない'), ja('ふる'), ja('ふった'), ja('ふって')],
          answer: 0,
          explanation: '“A menos que”: forma ない + かぎり.',
        },
        {
          id: 'kagiri-q2',
          prompt: { 'pt-BR': 'Complete: “Pelo que eu sei, ele ainda é solteiro.”', en: 'Fill in: “As far as I know, he is still single.”' },
          japanese: 'わたしが しって いる ＿＿、かれは まだ どくしんです。',
          options: [ja('かぎりでは'), ja('うちに'), ja('ばかりか')],
          answer: 0,
          explanation: 'Com しる, かぎりでは limita a afirmação ao que você sabe.',
        },
        {
          id: 'kagiri-q3',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'れんしゅうしない かぎり、じょうずには ならない。',
          options: [
            { 'pt-BR': 'A menos que pratique, você não vai melhorar.', en: 'Unless you practise, you will not get better.' },
            { 'pt-BR': 'Mesmo praticando, você não vai melhorar.', en: 'Even if you practise, you will not get better.' },
            { 'pt-BR': 'Enquanto pratica, você não melhora.', en: 'While you are practising, you do not improve.' },
            { 'pt-BR': 'Pratique antes que seja tarde.', en: 'Practise before it is too late.' },
          ],
          answer: 0,
          explanation: 'ない かぎり: sem essa condição (praticar), o resultado não vem.',
        },
        {
          id: 'kagiri-q4',
          prompt: { 'pt-BR': 'Complete: “Enquanto eu estiver no Japão, quero seguir as regras daqui.”', en: 'Fill in: “As long as I am in Japan, I want to follow the rules here.”' },
          japanese: 'にほんに いる ＿＿、にほんの ルールを まもりたい。',
          options: [ja('かぎり'), ja('うえに'), ja('ばかりか')],
          answer: 0,
          explanation: 'Uma condição que vale enquanto durar: かぎり.',
        },
        {
          id: 'kagiri-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'できる かぎり はやく へんじを ください。',
          options: [
            { 'pt-BR': 'Responda o mais rápido possível.', en: 'Please reply as soon as you can.' },
            { 'pt-BR': 'Responda só se puder.', en: 'Reply only if you can.' },
            { 'pt-BR': 'Responda quando quiser.', en: 'Reply whenever you like.' },
            { 'pt-BR': 'Não precisa responder rápido.', en: 'There is no need to reply quickly.' },
          ],
          answer: 0,
          explanation: 'できる かぎり: o máximo possível.',
        },
      ],
    },
    // ---------------------------------------------------------------- viewpoint, expectation and concession
    {
      kind: 'lesson',
      id: 'ni-totte-to-shite',
      title: { 'pt-BR': 'にとって, として e としては: para quem, em que papel', en: 'にとって, として and としては: for whom, in what role' },
      summary: {
        'pt-BR': 'Para mim, a família vem em primeiro lugar; ela trabalha como intérprete; da minha parte, sou contra.',
        en: 'For me, family comes first; she works as an interpreter; for my part, I am against it.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'に とって é “para”, no sentido de “do ponto de vista de”. Vem depois de um substantivo, quase sempre alguém (uma pessoa, um grupo, uma empresa), e a frase termina numa avaliação: たいせつだ, むずかしい, ありがたい.',
        },
        {
          kind: 'paragraph',
          text: 'と して é “como”, “na função de”: つうやくと して はたらく, “trabalhar como intérprete”. Antes de outro substantivo, vira と しての: きょうしと しての せきにん, “a responsabilidade como professor”.',
        },
        {
          kind: 'paragraph',
          text: 'と しては apresenta a posição de alguém, muitas vezes para dar uma opinião com cuidado: わたしと しては, “da minha parte”; かいしゃと しては, “do lado da empresa”.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Exemplo'],
          rows: [
            ['に とって', 'para (do ponto de vista de)', 'わたしに とって たいせつだ'],
            ['と して', 'como, no papel de', 'つうやくと して はたらく'],
            ['と しては', 'da parte de, quanto a', 'わたしと しては はんたいだ'],
            ['の ために', 'para (em benefício de)', 'こどもの ために りょうりを つくる'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '私に とって、家族が 一番 大切です。', reading: 'わたしに とって、かぞくが いちばん たいせつです。', romaji: 'watashi ni totte, kazoku ga ichiban taisetsu desu', translation: { 'pt-BR': 'Para mim, a família é o mais importante.', en: 'For me, family is the most important thing.' } },
            { japanese: 'この 問題は 子どもに とって 少し 難しいです。', reading: 'この もんだいは こどもに とって すこし むずかしいです。', romaji: 'kono mondai wa kodomo ni totte sukoshi muzukashii desu', translation: { 'pt-BR': 'Esta questão é um pouco difícil para crianças.', en: 'This question is a little difficult for children.' } },
            { japanese: '彼女は 通訳と して 働いて います。', reading: 'かのじょは つうやくと して はたらいて います。', romaji: 'kanojo wa tsuuyaku to shite hataraite imasu', translation: { 'pt-BR': 'Ela trabalha como intérprete.', en: 'She works as an interpreter.' } },
            { japanese: '留学生と して 日本に 来ました。', reading: 'りゅうがくせいと して にほんに きました。', romaji: 'ryuugakusei to shite Nihon ni kimashita', translation: { 'pt-BR': 'Vim ao Japão como estudante de intercâmbio.', en: 'I came to Japan as an international student.' } },
            { japanese: '私と しては、この 計画に 反対です。', reading: 'わたしと しては、この けいかくに はんたいです。', romaji: 'watashi to shite wa, kono keikaku ni hantai desu', translation: { 'pt-BR': 'Da minha parte, sou contra este plano.', en: 'For my part, I am against this plan.' } },
            { japanese: '会社と しては、これ以上 値段を 下げられません。', reading: 'かいしゃと しては、これいじょう ねだんを さげられません。', romaji: 'kaisha to shite wa, kore ijou nedan o sageraremasen', translation: { 'pt-BR': 'Do lado da empresa, não dá para baixar mais o preço.', en: 'As a company, we cannot lower the price any further.' } },
          ],
        },
        {
          kind: 'tip',
          title: '“Para” nem sempre é にとって',
          text: 'Para fazer algo em benefício de alguém, use の ために: ✗ こどもに とって りょうりを つくる. O certo é こどもの ために りょうりを つくる. に とって só dá o ponto de vista de quem avalia: こどもに とって むずかしい.',
        },
      ],
      quiz: [
        {
          id: 'totte-q1',
          prompt: { 'pt-BR': 'Complete: “Para mim, a família é o mais importante.”', en: 'Fill in: “For me, family is the most important thing.”' },
          japanese: 'わたし＿＿、かぞくが いちばん たいせつです。',
          options: [ja('に とって'), ja('と して'), ja('の ために')],
          answer: 0,
          explanation: 'O ponto de vista de quem avalia: に とって.',
        },
        {
          id: 'totte-q2',
          prompt: { 'pt-BR': 'Complete: “Ela trabalha como intérprete.”', en: 'Fill in: “She works as an interpreter.”' },
          japanese: 'かのじょは つうやく＿＿ はたらいて います。',
          options: [ja('と して'), ja('に とって'), ja('に たいして')],
          answer: 0,
          explanation: 'Função, papel: と して.',
        },
        {
          id: 'totte-q3',
          prompt: { 'pt-BR': 'Complete: “Faço marmita para os meus filhos todo dia.”', en: 'Fill in: “I make packed lunches for my children every day.”' },
          japanese: 'まいにち こども＿＿ おべんとうを つくります。',
          options: [ja('の ために'), ja('に とって'), ja('と して')],
          answer: 0,
          explanation: 'Em benefício de alguém: の ために. に とって é só o ponto de vista.',
        },
        {
          id: 'totte-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'わたしと しては、もう すこし まちたいです。',
          options: [
            { 'pt-BR': 'Da minha parte, eu gostaria de esperar mais um pouco.', en: 'For my part, I would like to wait a little longer.' },
            { 'pt-BR': 'Para mim, esperar é difícil.', en: 'For me, waiting is hard.' },
            { 'pt-BR': 'Esperei como me pediram.', en: 'I waited as I was asked.' },
            { 'pt-BR': 'Quero que você espere por mim.', en: 'I want you to wait for me.' },
          ],
          answer: 0,
          explanation: 'と しては apresenta a posição de quem fala: “da minha parte”.',
        },
        {
          id: 'totte-q5',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('こどもに とって、まいにち りょうりを つくります。'), ja('この ほんは こどもに とって むずかしい。'), ja('こどもの ために、まいにち りょうりを つくります。'), ja('かれは コーチと して チームに はいった。')],
          answer: 0,
          explanation: 'Cozinhar para os filhos é fazer algo em benefício deles: の ために.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'ni-shite-wa-wari-ni',
      title: { 'pt-BR': 'にしては, わりに e にしても: para quem é, mesmo que', en: 'にしては, わりに and にしても: considering, even if' },
      summary: {
        'pt-BR': 'Para a primeira vez, ficou ótimo; gostoso para o preço; mesmo ocupado, dá para ligar.',
        en: 'Very good for a first try; tasty for the price; even if you are busy, you can call.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'に しては compara o resultado com o que se esperaria de alguém ou de algo: “para”, no sentido de “considerando que é”. はじめてに しては じょうずだ, “para a primeira vez, está bom”. Vem depois de substantivo ou verbo, sem だ.',
        },
        {
          kind: 'paragraph',
          text: 'わりに (ou わりには) faz uma comparação parecida, mas mede um grau: idade, preço, esforço. Aceita substantivo + の, adjetivos e verbos: ねだんの わりに おいしい, “gostoso para o preço”. Com adjetivo, prefira わりに a に しては: たかい わりに (e não たかいに しては).',
        },
        {
          kind: 'paragraph',
          text: 'に しても é outra coisa: “mesmo que”, “mesmo admitindo”. Você aceita o que vem antes, mas mantém a crítica ou a opinião: いそがしいに しても、でんわぐらい できる.',
        },
        {
          kind: 'table',
          head: ['', 'に しては', 'わりに'],
          rows: [
            ['o que vem antes', 'substantivo ou verbo, sem だ', 'substantivo + の, adjetivo, verbo'],
            ['compara com', 'o que se espera de alguém ou algo', 'um grau: idade, preço, esforço'],
            ['exemplo', 'はじめてに しては じょうずだ', 'ねだんの わりに おいしい'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '初めてに しては、上手に できましたね。', reading: 'はじめてに しては、じょうずに できましたね。', romaji: 'hajimete ni shite wa, jouzu ni dekimashita ne', translation: { 'pt-BR': 'Para a primeira vez, você se saiu muito bem.', en: 'You did very well for a first try.' } },
            { japanese: '彼は 小学生に しては 背が 高い。', reading: 'かれは しょうがくせいに しては せが たかい。', romaji: 'kare wa shougakusei ni shite wa se ga takai', translation: { 'pt-BR': 'Ele é alto para um aluno do primário.', en: 'He is tall for a primary school pupil.' } },
            { japanese: 'この レストランは 値段の わりに おいしい。', reading: 'この レストランは ねだんの わりに おいしい。', romaji: 'kono resutoran wa nedan no wari ni oishii', translation: { 'pt-BR': 'Este restaurante é gostoso para o preço.', en: 'This restaurant is good for the price.' } },
            { japanese: 'あまり 勉強しなかった わりには、いい 点が 取れた。', reading: 'あまり べんきょうしなかった わりには、いい てんが とれた。', romaji: 'amari benkyou shinakatta wari ni wa, ii ten ga toreta', translation: { 'pt-BR': 'Para quem estudou pouco, tirei uma boa nota.', en: 'I got a good mark, considering I hardly studied.' } },
            { japanese: '忙しいに しても、電話ぐらい できるでしょう。', reading: 'いそがしいに しても、でんわぐらい できるでしょう。', romaji: 'isogashii ni shite mo, denwa gurai dekiru deshou', translation: { 'pt-BR': 'Mesmo que esteja ocupado, dá para pelo menos ligar, não?', en: 'Even if you are busy, you can at least call, can’t you?' } },
            { japanese: '冗談に しても、それは 言いすぎだよ。', reading: 'じょうだんに しても、それは いいすぎだよ。', romaji: 'joudan ni shite mo, sore wa iisugi da yo', translation: { 'pt-BR': 'Mesmo sendo brincadeira, isso foi longe demais.', en: 'Even as a joke, that is going too far.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Tem que contrariar a expectativa',
          text: 'に しては e わりに só funcionam quando o resultado foge do esperado. Um profissional ser bom é o esperado: ✗ プロに しては じょうずだ. Já アマチュアに しては じょうずだ está certo.',
        },
      ],
      quiz: [
        {
          id: 'wari-q1',
          prompt: { 'pt-BR': 'Complete: “Para a primeira vez, ficou muito bom.”', en: 'Fill in: “For a first try, it came out very well.”' },
          japanese: 'はじめて＿＿、とても じょうずに できましたね。',
          options: [ja('に しては'), ja('に とって'), ja('の ために')],
          answer: 0,
          explanation: 'Comparar com o que se espera de uma primeira vez: に しては.',
        },
        {
          id: 'wari-q2',
          prompt: { 'pt-BR': 'Complete: “Este restaurante é gostoso para o preço.”', en: 'Fill in: “This restaurant is good for the price.”' },
          japanese: 'この レストランは ねだん＿＿ おいしい。',
          options: [ja('の わりに'), ja('の ために'), ja('に よって')],
          answer: 0,
          explanation: 'Comparação com um grau (o preço): の わりに.',
        },
        {
          id: 'wari-q3',
          prompt: { 'pt-BR': 'Complete: “Mesmo que esteja ocupado, dá para pelo menos ligar, não?”', en: 'Fill in: “Even if you are busy, you can at least call, can’t you?”' },
          japanese: 'いそがしい＿＿、でんわぐらい できるでしょう。',
          options: [ja('に しても'), ja('に しては'), ja('ために')],
          answer: 0,
          explanation: '“Mesmo admitindo que”: に しても. に しては compararia com uma expectativa.',
        },
        {
          id: 'wari-q4',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('プロに しては、じょうずですね。'), ja('はじめてに しては、じょうずですね。'), ja('こどもに しては、むずかしい ことばを しって いる。'), ja('ねだんの わりに、おいしいですね。')],
          answer: 0,
          explanation: 'Um profissional ser bom é o esperado, então não há expectativa a contrariar: に しては não cabe.',
        },
        {
          id: 'wari-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'じゅうねんも にほんに すんで いるに しては、にほんごが へただ。',
          options: [
            { 'pt-BR': 'Para quem mora há dez anos no Japão, o japonês dele é fraco.', en: 'For someone who has lived in Japan for ten years, his Japanese is poor.' },
            { 'pt-BR': 'Como mora há dez anos no Japão, fala bem japonês.', en: 'Since he has lived in Japan for ten years, he speaks Japanese well.' },
            { 'pt-BR': 'Mesmo que more dez anos no Japão, não vai falar bem.', en: 'Even if he lives in Japan for ten years, he will not speak well.' },
            { 'pt-BR': 'Ele vai morar dez anos no Japão para aprender japonês.', en: 'He will live in Japan for ten years to learn Japanese.' },
          ],
          answer: 0,
          explanation: 'に しては: o resultado (japonês fraco) contraria o que se espera de dez anos no Japão.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'kuse-ni-monono',
      title: { 'pt-BR': 'くせに, ものの e にもかかわらず: três jeitos de dizer “embora”', en: 'くせに, ものの and にもかかわらず: three ways to say “although”' },
      summary: {
        'pt-BR': 'Ele sabe e não conta; entrei na academia, mas quase não vou; apesar da chuva, muita gente veio.',
        en: 'He knows and will not tell; I joined the gym but hardly go; despite the rain, lots of people came.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'くせに é um “embora” com crítica, desprezo ou irritação. É da conversa e fala do comportamento de outra pessoa: しって いる くせに、おしえて くれない. Vem depois da forma comum; substantivos levam の, e adjetivos em な, な: こどもの くせに, へたな くせに.',
        },
        {
          kind: 'paragraph',
          text: 'ものの é da escrita: “fiz, mas…”, “é verdade, mas…”. A primeira parte é um fato, e a segunda mostra que o resto não acompanhou: かった ものの、つかって いない. Vem depois da forma comum; adjetivo em な leva な ou である, e substantivo leva である: がくせいである ものの.',
        },
        {
          kind: 'paragraph',
          text: 'にも かかわらず é o mais formal: “apesar de”. É mais objetivo que のに e くせに, mas ainda pode mostrar surpresa ou crítica: ちゅういしたにも かかわらず、また おくれた. Substantivos entram direto: あめにも かかわらず.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Registro', 'Tom'],
          rows: [
            ['くせに', 'conversa', 'crítica a alguém'],
            ['ものの', 'escrita', 'fiz, mas o resultado não veio'],
            ['にも かかわらず', 'formal', 'apesar de (mais objetivo)'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '兄は 知って いる くせに、何も 教えて くれない。', reading: 'あには しって いる くせに、なにも おしえて くれない。', romaji: 'ani wa shitte iru kuse ni, nani mo oshiete kurenai', translation: { 'pt-BR': 'Meu irmão sabe, mas não me conta nada (que raiva!).', en: 'My brother knows, but he will not tell me anything.' } },
            { japanese: '自分は 何も しない くせに、人には 文句ばかり 言う。', reading: 'じぶんは なにも しない くせに、ひとには もんくばかり いう。', romaji: 'jibun wa nani mo shinai kuse ni, hito ni wa monku bakari iu', translation: { 'pt-BR': 'Não faz nada e vive reclamando dos outros.', en: 'He does nothing himself, yet he is always complaining about others.' } },
            { japanese: '下手な くせに、いつも 人に 教えたがる。', reading: 'へたな くせに、いつも ひとに おしえたがる。', romaji: 'heta na kuse ni, itsumo hito ni oshietagaru', translation: { 'pt-BR': 'Não sabe direito e vive querendo ensinar os outros.', en: 'He is no good at it, yet he always wants to teach others.' } },
            { japanese: 'ジムに 入会した ものの、ほとんど 行って いない。', reading: 'ジムに にゅうかいした ものの、ほとんど いって いない。', romaji: 'jimu ni nyuukai shita mono no, hotondo itte inai', translation: { 'pt-BR': 'Entrei na academia, mas quase não vou.', en: 'I joined a gym, but I hardly ever go.' } },
            { japanese: '説明書を 読んだ ものの、使い方が よく わからない。', reading: 'せつめいしょを よんだ ものの、つかいかたが よく わからない。', romaji: 'setsumeisho o yonda mono no, tsukaikata ga yoku wakaranai', translation: { 'pt-BR': 'Li o manual, mas ainda não entendi bem como usa.', en: 'I read the manual, but I still do not really understand how to use it.' } },
            { japanese: '大雨にも かかわらず、大勢の 人が 集まった。', reading: 'おおあめにも かかわらず、おおぜいの ひとが あつまった。', romaji: 'ooame ni mo kakawarazu, oozei no hito ga atsumatta', translation: { 'pt-BR': 'Apesar da chuva forte, muita gente compareceu.', en: 'Despite the heavy rain, a large crowd gathered.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'くせに pede o mesmo sujeito',
          text: 'Em くせに, quem é criticado é o sujeito das duas partes. Por isso, não serve para a chuva nem para fatos: ✗ あめが ふって いる くせに、かれは でかけた. Use のに ou にも かかわらず.',
        },
      ],
      quiz: [
        {
          id: 'kuse-q1',
          prompt: { 'pt-BR': 'Complete: “Ele nem sabe cozinhar e só fica reclamando!”', en: 'Fill in: “He cannot even cook, yet all he does is complain!”' },
          japanese: 'じぶんは りょうりが できない ＿＿、もんくばかり いう。',
          options: [ja('くせに'), ja('おかげで'), ja('ように')],
          answer: 0,
          explanation: 'Um “embora” cheio de crítica a alguém: くせに.',
        },
        {
          id: 'kuse-q2',
          prompt: { 'pt-BR': 'Complete: “Comprei um livro de exercícios, mas quase não usei.”', en: 'Fill in: “I bought a workbook, but I have hardly used it.”' },
          japanese: 'もんだいしゅうを かった ＿＿、ほとんど つかって いない。',
          options: [ja('ものの'), ja('うえで'), ja('おかげで')],
          answer: 0,
          explanation: 'Um fato, e um resultado que não acompanhou: ものの.',
        },
        {
          id: 'kuse-q3',
          prompt: { 'pt-BR': 'Complete: “Apesar da chuva forte, muita gente veio.”', en: 'Fill in: “Despite the heavy rain, lots of people came.”' },
          japanese: 'おおあめ＿＿、おおぜいの ひとが きました。',
          options: [ja('にも かかわらず'), ja('の くせに'), ja('に とって')],
          answer: 0,
          explanation: '“Apesar de”, ligando dois fatos de modo objetivo: にも かかわらず. くせに pede uma pessoa criticada.',
        },
        {
          id: 'kuse-q4',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('あめが ふって いる くせに、かれは でかけた。'), ja('あには しって いる くせに、おしえて くれない。'), ja('あめが ふって いるのに、かれは でかけた。'), ja('おおあめにも かかわらず、しあいは おこなわれた。')],
          answer: 0,
          explanation: 'Em くせに, o sujeito das duas partes é o mesmo, e é uma pessoa. Aqui, use のに.',
        },
        {
          id: 'kuse-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'せつめいしょを よんだ ものの、つかいかたが わからない。',
          options: [
            { 'pt-BR': 'Li o manual, mas não entendi como usa.', en: 'I read the manual, but I do not understand how to use it.' },
            { 'pt-BR': 'Como li o manual, entendi como usa.', en: 'Since I read the manual, I understand how to use it.' },
            { 'pt-BR': 'Não li o manual, por isso não sei usar.', en: 'I did not read the manual, so I do not know how to use it.' },
            { 'pt-BR': 'Vou ler o manual para entender como usa.', en: 'I will read the manual to understand how to use it.' },
          ],
          answer: 0,
          explanation: 'ものの: li (fato), mas o resultado esperado não veio.',
        },
      ],
    },
    // ---------------------------------------------------------------- もの and こと
    {
      kind: 'lesson',
      id: 'mono-da',
      title: { 'pt-BR': 'ものだ e もので: é assim mesmo, eu costumava, foi por isso', en: 'ものだ and もので: that is how it is, I used to, that is why' },
      summary: {
        'pt-BR': 'O tempo passa rápido; eu nadava neste rio quando criança; não se fala mal dos outros; desculpe, o trem atrasou.',
        en: 'Time flies; I used to swim in this river as a child; you should not speak ill of others; sorry, the train was late.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'ものだ fala da natureza das coisas, do que é assim mesmo: じかんが たつのは はやい ものだ, “o tempo passa rápido”. A frase そういう ものだ quer dizer “é assim que as coisas são”.',
        },
        {
          kind: 'paragraph',
          text: 'Com よく e a forma た, ものだ lembra um hábito do passado, com saudade: こどもの ころ、よく この かわで およいだ ものだ. Com a forma do dicionário, também diz o que se deve fazer segundo o bom senso; ものでは ない é o que não se deve fazer.',
        },
        {
          kind: 'paragraph',
          text: 'もので e ものですから dão um motivo com tom de desculpa, para explicar por que algo deu errado: でんしゃが おくれた もので、ちこくしました. São da fala educada; entre amigos, vira もんで.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Uso', 'Exemplo'],
          rows: [
            ['ものだ', 'como as coisas são', 'じかんが たつのは はやい ものだ'],
            ['よく 〜た ものだ', 'hábito antigo, com saudade', 'よく この かわで およいだ ものだ'],
            ['る ものだ / ものでは ない', 'o que se deve (ou não) fazer', 'ひとの わるくちを いう ものでは ない'],
            ['もので / ものですから', 'motivo, com tom de desculpa', 'でんしゃが おくれた もので'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '時間が たつのは 早い ものですね。', reading: 'じかんが たつのは はやい ものですね。', romaji: 'jikan ga tatsu no wa hayai mono desu ne', translation: { 'pt-BR': 'Como o tempo passa rápido, não é?', en: 'Time really flies, doesn’t it?' } },
            { japanese: '子どもの ころは、よく この 川で 泳いだ ものだ。', reading: 'こどもの ころは、よく この かわで およいだ ものだ。', romaji: 'kodomo no koro wa, yoku kono kawa de oyoida mono da', translation: { 'pt-BR': 'Quando eu era criança, nadava muito neste rio.', en: 'When I was a child, I often used to swim in this river.' } },
            { japanese: '人の 話は 最後まで 聞く ものです。', reading: 'ひとの はなしは さいごまで きく ものです。', romaji: 'hito no hanashi wa saigo made kiku mono desu', translation: { 'pt-BR': 'A gente deve ouvir os outros até o fim.', en: 'You should hear people out to the end.' } },
            { japanese: '人の 悪口を 言う ものでは ない。', reading: 'ひとの わるくちを いう ものでは ない。', romaji: 'hito no warukuchi o iu mono de wa nai', translation: { 'pt-BR': 'Não se fala mal dos outros.', en: 'You should not speak ill of others.' } },
            { japanese: '電車が 遅れた もので、遅く なって しまいました。すみません。', reading: 'でんしゃが おくれた もので、おそく なって しまいました。すみません。', romaji: 'densha ga okureta mono de, osoku natte shimaimashita. sumimasen', translation: { 'pt-BR': 'O trem atrasou, por isso cheguei tarde. Desculpe.', en: 'The train was delayed, so I am late. I am sorry.' } },
            { japanese: '急に 用事が できた ものですから、今日は 先に 失礼します。', reading: 'きゅうに ようじが できた ものですから、きょうは さきに しつれいします。', romaji: 'kyuu ni youji ga dekita mono desu kara, kyou wa saki ni shitsurei shimasu', translation: { 'pt-BR': 'Surgiu um compromisso de repente, então hoje vou sair mais cedo.', en: 'Something has suddenly come up, so I will leave early today.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Lembrança é de hábito antigo',
          text: 'よく 〜た ものだ é para algo que se repetia, tempos atrás. Para um fato único, use só a forma た: ✗ きのう この かわで およいだ ものだ. O certo é きのう この かわで およいだ.',
        },
      ],
      quiz: [
        {
          id: 'mono-q1',
          prompt: { 'pt-BR': 'Complete: “Quando eu era criança, brincava muito neste parque.”', en: 'Fill in: “When I was a child, I often used to play in this park.”' },
          japanese: 'こどもの ころ、よく この こうえんで ＿＿ ものだ。',
          options: [ja('あそんだ'), ja('あそぶ'), ja('あそんで')],
          answer: 0,
          explanation: 'Lembrança de um hábito antigo: よく + forma た + ものだ.',
        },
        {
          id: 'mono-q2',
          prompt: { 'pt-BR': 'Complete: “Não se fala mal dos outros.”', en: 'Fill in: “You should not speak ill of others.”' },
          japanese: 'ひとの わるくちを いう ＿＿。',
          options: [ja('ものでは ない'), ja('ものだ'), ja('もので')],
          answer: 0,
          explanation: 'O que não se deve fazer: ものでは ない. ものだ diria o contrário.',
        },
        {
          id: 'mono-q3',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'でんしゃが おくれた もので、ちこくして しまいました。',
          options: [
            { 'pt-BR': 'Me atrasei porque o trem atrasou (desculpe).', en: 'I was late because the train was delayed (sorry).' },
            { 'pt-BR': 'O trem sempre atrasa.', en: 'The train is always late.' },
            { 'pt-BR': 'Eu deveria ter pegado o trem.', en: 'I should have taken the train.' },
            { 'pt-BR': 'Mesmo com o trem atrasado, cheguei a tempo.', en: 'Even though the train was late, I made it on time.' },
          ],
          answer: 0,
          explanation: 'もので: o motivo, com tom de desculpa.',
        },
        {
          id: 'mono-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'じかんが たつのは はやい ものだ。',
          options: [
            { 'pt-BR': 'O tempo passa rápido; é assim mesmo.', en: 'Time flies; that is just how it is.' },
            { 'pt-BR': 'Antigamente o tempo passava rápido.', en: 'Time used to go by quickly.' },
            { 'pt-BR': 'O tempo deveria passar mais rápido.', en: 'Time should go by faster.' },
            { 'pt-BR': 'Hoje o tempo passou rápido.', en: 'Time went by quickly today.' },
          ],
          answer: 0,
          explanation: 'ものだ com a forma do dicionário: a natureza das coisas.',
        },
        {
          id: 'mono-q5',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('きのう、よく この かわで およいだ ものだ。'), ja('こどもの ころ、よく この かわで およいだ ものだ。'), ja('じかんが たつのは はやい ものだ。'), ja('ひとの はなしは さいごまで きく ものだ。')],
          answer: 0,
          explanation: 'よく 〜た ものだ é para um hábito de tempos atrás, não para ontem.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'koto-da',
      title: { 'pt-BR': 'ことだ, ことはない e ことに: o jeito é, não precisa, para minha surpresa', en: 'ことだ, ことはない and ことに: the thing to do, no need, to my surprise' },
      summary: {
        'pt-BR': 'Para melhorar, o jeito é falar todo dia; não precisa se preocupar; infelizmente, choveu.',
        en: 'To get better, the thing to do is speak every day; there is no need to worry; unfortunately, it rained.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'ことだ dá um conselho: “o melhor é”, “o jeito é”. Vem depois da forma do dicionário ou da forma ない: まいにち はなす ことだ; よる おそく たべない ことだ. Soa como conselho de quem sabe mais, então não use com chefes e professores.',
        },
        {
          kind: 'paragraph',
          text: 'ことは ない diz que não há necessidade: “não precisa”. しんぱいする ことは ない, “não precisa se preocupar”. Serve para tranquilizar alguém.',
        },
        {
          kind: 'paragraph',
          text: 'Um adjetivo ou verbo de emoção + ことに abre a frase com o que você sente sobre o fato: ざんねんな ことに (infelizmente), うれしい ことに (para minha alegria), おどろいた ことに (para minha surpresa). É mais comum na escrita e em relatos.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Exemplo'],
          rows: [
            ['る / ない + ことだ', 'conselho: o jeito é', 'まいにち れんしゅうする ことだ'],
            ['る + ことは ない', 'não precisa', 'しんぱいする ことは ない'],
            ['emoção + ことに', 'infelizmente, para minha surpresa…', 'ざんねんな ことに、…'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '日本語が 上手に なりたければ、毎日 話す ことだ。', reading: 'にほんごが じょうずに なりたければ、まいにち はなす ことだ。', romaji: 'nihongo ga jouzu ni naritakereba, mainichi hanasu koto da', translation: { 'pt-BR': 'Se quer melhorar no japonês, o jeito é falar todo dia.', en: 'If you want to get better at Japanese, the thing to do is speak it every day.' } },
            { japanese: '風邪を 早く 治したいなら、ゆっくり 休む ことです。', reading: 'かぜを はやく なおしたいなら、ゆっくり やすむ ことです。', romaji: 'kaze o hayaku naoshitai nara, yukkuri yasumu koto desu', translation: { 'pt-BR': 'Se quer sarar logo do resfriado, o melhor é descansar bastante.', en: 'If you want to get over your cold quickly, the best thing is to get plenty of rest.' } },
            { japanese: '小さな ミスだから、心配する ことは ないよ。', reading: 'ちいさな ミスだから、しんぱいする ことは ないよ。', romaji: 'chiisa na misu da kara, shinpai suru koto wa nai yo', translation: { 'pt-BR': 'Foi um errinho, não precisa se preocupar.', en: 'It was a small mistake, there is no need to worry.' } },
            { japanese: '一人で 帰れるから、わざわざ 迎えに 来る ことは ないよ。', reading: 'ひとりで かえれるから、わざわざ むかえに くる ことは ないよ。', romaji: 'hitori de kaereru kara, wazawaza mukae ni kuru koto wa nai yo', translation: { 'pt-BR': 'Consigo voltar sozinho, não precisa se dar ao trabalho de vir me buscar.', en: 'I can get home on my own, there is no need to go to the trouble of picking me up.' } },
            { japanese: '残念な ことに、雨で 花火大会が 中止に なった。', reading: 'ざんねんな ことに、あめで はなびたいかいが ちゅうしに なった。', romaji: 'zannen na koto ni, ame de hanabi taikai ga chuushi ni natta', translation: { 'pt-BR': 'Infelizmente, o festival de fogos foi cancelado por causa da chuva.', en: 'Unfortunately, the fireworks festival was cancelled because of the rain.' } },
            { japanese: '驚いた ことに、犯人は 隣の 家の 人だった。', reading: 'おどろいた ことに、はんにんは となりの いえの ひとだった。', romaji: 'odoroita koto ni, hannin wa tonari no ie no hito datta', translation: { 'pt-BR': 'Para nossa surpresa, o culpado era alguém da casa ao lado.', en: 'Surprisingly, the culprit was someone from the house next door.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'ことは ない ou ない ことは ない?',
          text: 'Repare no ない antes de ことは. しんぱいする ことは ない é “não precisa se preocupar”. いけない ことは ない (lição わけがない) é “até dá para ir”.',
        },
      ],
      quiz: [
        {
          id: 'kotoda-q1',
          prompt: { 'pt-BR': 'Complete: “Se quer melhorar, o jeito é praticar todo dia.”', en: 'Fill in: “If you want to get better, the thing to do is practise every day.”' },
          japanese: 'じょうずに なりたいなら、まいにち れんしゅうする ＿＿。',
          options: [ja('ことだ'), ja('ことは ない'), ja('ことが ある')],
          answer: 0,
          explanation: 'Conselho: ことだ. ことは ない seria “não precisa praticar”.',
        },
        {
          id: 'kotoda-q2',
          prompt: { 'pt-BR': 'Complete: “Foi um errinho, não precisa se preocupar.”', en: 'Fill in: “It was a small mistake, there is no need to worry.”' },
          japanese: 'ちいさな ミスだから、しんぱいする ＿＿よ。',
          options: [ja('ことは ない'), ja('ことだ'), ja('ことに')],
          answer: 0,
          explanation: 'Não há necessidade: ことは ない. ことだ diria o contrário: “o melhor é se preocupar”.',
        },
        {
          id: 'kotoda-q3',
          prompt: { 'pt-BR': 'Complete: “Para minha surpresa, ele veio sozinho.”', en: 'Fill in: “To my surprise, he came alone.”' },
          japanese: '＿＿ ことに、かれは ひとりで きました。',
          options: [ja('おどろいた'), ja('おどろいて'), ja('おどろき')],
          answer: 0,
          explanation: 'Verbo de emoção na forma た + ことに: おどろいた ことに.',
        },
        {
          id: 'kotoda-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'わざわざ くる ことは ないよ。',
          options: [
            { 'pt-BR': 'Não precisa se dar ao trabalho de vir.', en: 'There is no need to go to the trouble of coming.' },
            { 'pt-BR': 'Você tem que vir de qualquer jeito.', en: 'You have to come no matter what.' },
            { 'pt-BR': 'Não tem como você vir.', en: 'There is no way you can come.' },
            { 'pt-BR': 'Às vezes você vem só por isso.', en: 'Sometimes you come just for this.' },
          ],
          answer: 0,
          explanation: 'ことは ない: não há necessidade.',
        },
        {
          id: 'kotoda-q5',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('ざんねんだ ことに、あめが ふって きた。'), ja('うれしい ことに、しけんに ごうかくした。'), ja('おどろいた ことに、かれは ひとりで きた。'), ja('しんぱいする ことは ないよ。')],
          answer: 0,
          explanation: 'Adjetivo em な leva な antes de こと: ざんねんな ことに.',
        },
      ],
    },
    // ---------------------------------------------------------------- scope and contrast
    {
      kind: 'lesson',
      id: 'ni-kakawarazu',
      title: { 'pt-BR': 'にかかわらず, をとわず e にかぎらず: sem importar, não só', en: 'にかかわらず, をとわず and にかぎらず: regardless, not only' },
      summary: {
        'pt-BR': 'O jogo acontece faça sol ou chuva; vaga aberta para qualquer idade; não são só as crianças que gostam.',
        en: 'The game goes ahead rain or shine; the job is open to any age; it is not only children who like it.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'に かかわらず é “sem importar”, “independentemente de”. Vem depois de palavras que cobrem várias possibilidades, como てんこう (o tempo), ねんれい (a idade) e せいべつ (homem ou mulher), ou de um par de opostos: すききらい, さんかするか しないか.',
        },
        {
          kind: 'paragraph',
          text: 'を とわず quer dizer o mesmo e é muito comum em anúncios e ofertas de emprego: ねんれいを とわず, “qualquer idade”. とう é “perguntar”, “levar em conta”. As duas são formais.',
        },
        {
          kind: 'paragraph',
          text: 'に かぎらず é diferente: “não só”, “não se limita a”. Diz que algo vale para X e também para outros: こどもに かぎらず、おとなにも にんきが ある.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Exemplo'],
          rows: [
            ['に かかわらず', 'sem importar (várias possibilidades, opostos)', 'てんこうに かかわらず'],
            ['を とわず', 'independentemente de (anúncios)', 'ねんれいを とわず'],
            ['に かぎらず', 'não só, não se limita a', 'こどもに かぎらず、おとなも'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '試合は 天候に かかわらず 行われます。', reading: 'しあいは てんこうに かかわらず おこなわれます。', romaji: 'shiai wa tenkou ni kakawarazu okonawaremasu', translation: { 'pt-BR': 'O jogo acontece independentemente do tempo.', en: 'The game will go ahead regardless of the weather.' } },
            { japanese: '参加するか しないかに かかわらず、メールで 返事を ください。', reading: 'さんかするか しないかに かかわらず、メールで へんじを ください。', romaji: 'sanka suru ka shinai ka ni kakawarazu, meeru de henji o kudasai', translation: { 'pt-BR': 'Participando ou não, responda por e-mail, por favor.', en: 'Whether or not you will take part, please reply by email.' } },
            { japanese: 'この 仕事は 年齢や 経験を 問わず、誰でも 応募できます。', reading: 'この しごとは ねんれいや けいけんを とわず、だれでも おうぼできます。', romaji: 'kono shigoto wa nenrei ya keiken o towazu, dare demo oubo dekimasu', translation: { 'pt-BR': 'Qualquer pessoa pode se candidatar a esta vaga, sem importar idade ou experiência.', en: 'Anyone can apply for this job, regardless of age or experience.' } },
            { japanese: 'この 公園は 季節を 問わず、多くの 人が 訪れる。', reading: 'この こうえんは きせつを とわず、おおくの ひとが おとずれる。', romaji: 'kono kouen wa kisetsu o towazu, ooku no hito ga otozureru', translation: { 'pt-BR': 'Este parque recebe muitos visitantes em qualquer estação do ano.', en: 'This park draws many visitors whatever the season.' } },
            { japanese: 'この アニメは 子どもに 限らず、大人にも 人気が ある。', reading: 'この アニメは こどもに かぎらず、おとなにも にんきが ある。', romaji: 'kono anime wa kodomo ni kagirazu, otona ni mo ninki ga aru', translation: { 'pt-BR': 'Este anime faz sucesso não só com crianças, mas também com adultos.', en: 'This anime is popular not only with children but with adults too.' } },
            { japanese: '日本に 限らず、多くの 国で 子どもの 数が 減って いる。', reading: 'にほんに かぎらず、おおくの くにで こどもの かずが へって いる。', romaji: 'Nihon ni kagirazu, ooku no kuni de kodomo no kazu ga hette iru', translation: { 'pt-BR': 'Não só no Japão, mas em muitos países, o número de crianças está diminuindo.', en: 'Not only in Japan but in many countries, the number of children is falling.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'に かかわらず ou にも かかわらず?',
          text: 'Um も muda tudo. あめにも かかわらず é “apesar da chuva”: choveu. てんこうに かかわらず é “faça sol ou chuva”. E に かかわらず pede uma palavra com várias possibilidades: ✗ あめに かかわらず.',
        },
      ],
      quiz: [
        {
          id: 'kakawa-q1',
          prompt: { 'pt-BR': 'Complete: “O jogo acontece faça sol ou chuva (independentemente do tempo).”', en: 'Fill in: “The game goes ahead rain or shine (regardless of the weather).”' },
          japanese: 'しあいは てんこう＿＿ おこなわれます。',
          options: [ja('に かかわらず'), ja('にも かかわらず'), ja('に かぎらず')],
          answer: 0,
          explanation: 'てんこう cobre várias possibilidades (sol, chuva): に かかわらず. にも かかわらず seria “apesar de”.',
        },
        {
          id: 'kakawa-q2',
          prompt: { 'pt-BR': 'Complete: “Apesar da chuva, o jogo aconteceu.”', en: 'Fill in: “Despite the rain, the game went ahead.”' },
          japanese: 'あめ＿＿、しあいは おこなわれた。',
          options: [ja('にも かかわらず'), ja('に かかわらず'), ja('に かぎらず')],
          answer: 0,
          explanation: 'Choveu de fato: にも かかわらず, “apesar de”. に かかわらず pediria uma palavra com várias possibilidades.',
        },
        {
          id: 'kakawa-q3',
          prompt: { 'pt-BR': 'Complete: “Não só no Japão, mas em muitos países, o número de crianças está caindo.”', en: 'Fill in: “Not only in Japan but in many countries, the number of children is falling.”' },
          japanese: 'にほん＿＿、おおくの くにで こどもの かずが へって いる。',
          options: [ja('に かぎらず'), ja('を とわず'), ja('に かかわらず')],
          answer: 0,
          explanation: '“Não só”: に かぎらず. O Japão é um lugar só, não uma palavra com várias possibilidades.',
        },
        {
          id: 'kakawa-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'この しごとは けいけんを とわず、だれでも おうぼできます。',
          options: [
            { 'pt-BR': 'Qualquer um pode se candidatar a esta vaga, com ou sem experiência.', en: 'Anyone can apply for this job, with or without experience.' },
            { 'pt-BR': 'Só quem tem experiência pode se candidatar.', en: 'Only people with experience can apply.' },
            { 'pt-BR': 'Apesar de não ter experiência, ele se candidatou.', en: 'Although he had no experience, he applied.' },
            { 'pt-BR': 'Ninguém quer se candidatar a esta vaga.', en: 'Nobody wants to apply for this job.' },
          ],
          answer: 0,
          explanation: 'を とわず: independentemente de. A experiência não importa.',
        },
        {
          id: 'kakawa-q5',
          prompt: { 'pt-BR': 'Complete: “Participando ou não, responda, por favor.”', en: 'Fill in: “Whether or not you take part, please reply.”' },
          japanese: 'さんかするか ＿＿に かかわらず、へんじを ください。',
          options: [ja('しないか'), ja('しない'), ja('しなくて')],
          answer: 0,
          explanation: 'O par de opostos fica 〜か 〜ないか: さんかするか しないか.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'tsutsu-hanmen',
      title: { 'pt-BR': 'つつ, つつも, いっぽうで e はんめん: ao mesmo tempo, por outro lado', en: 'つつ, つつも, いっぽうで and はんめん: at the same time, on the other hand' },
      summary: {
        'pt-BR': 'Caminhei apreciando a paisagem; sei que faz mal, mas continuo; a cidade é prática, mas cara; o salário é bom, mas há poucas folgas.',
        en: 'I walked taking in the view; I know it is bad for me but I keep at it; the city is convenient but expensive; the pay is good but the days off are few.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'つつ vem depois do verbo sem ます e quer dizer “enquanto”, como ながら, só que no estilo escrito: けしきを たのしみつつ あるく. Quem faz as duas ações é o mesmo.',
        },
        {
          kind: 'paragraph',
          text: 'つつも é “embora”, “mesmo sabendo”: a pessoa faz uma coisa que contradiz a outra. わるいと しりつつも、やめられない. Às vezes つつ sozinho já tem esse sentido: わるいと おもいつつ.',
        },
        {
          kind: 'paragraph',
          text: 'いっぽう(で) contrapõe duas coisas, que podem ser diferentes: “por outro lado”, “enquanto”. Também mostra duas atividades ao mesmo tempo: かいしゃで はたらく いっぽうで、しょうせつも かく. はんめん, mais formal, mostra as duas faces de uma mesma coisa, uma boa e uma ruim.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Exemplo'],
          rows: [
            ['verbo sem ます + つつ', 'enquanto (escrito)', 'たのしみつつ あるく'],
            ['verbo sem ます + つつも', 'embora, mesmo sabendo', 'しりつつも やめられない'],
            ['いっぽう(で)', 'por outro lado; ao mesmo tempo', 'あには そとが すきな いっぽう、おとうとは…'],
            ['はんめん', 'a outra face da mesma coisa', 'きゅうりょうが いい はんめん、いそがしい'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '景色を 楽しみつつ、ゆっくり 山道を 歩いた。', reading: 'けしきを たのしみつつ、ゆっくり やまみちを あるいた。', romaji: 'keshiki o tanoshimitsutsu, yukkuri yamamichi o aruita', translation: { 'pt-BR': 'Caminhei devagar pela trilha da montanha, apreciando a paisagem.', en: 'I walked slowly along the mountain path, taking in the view.' } },
            { japanese: '体に 悪いと 知りつつも、つい 夜遅くまで ゲームを して しまう。', reading: 'からだに わるいと しりつつも、つい よるおそくまで ゲームを して しまう。', romaji: 'karada ni warui to shiritsutsu mo, tsui yoru osoku made geemu o shite shimau', translation: { 'pt-BR': 'Sei que faz mal à saúde, mas acabo jogando videogame até tarde.', en: 'I know it is bad for me, but I end up playing games until late at night.' } },
            { japanese: '早く 返事を しなければと 思いつつ、もう 一週間も たって しまった。', reading: 'はやく へんじを しなければと おもいつつ、もう いっしゅうかんも たって しまった。', romaji: 'hayaku henji o shinakereba to omoitsutsu, mou isshuukan mo tatte shimatta', translation: { 'pt-BR': 'Eu pensava em responder logo, mas já se passou uma semana.', en: 'I kept meaning to reply soon, but a whole week has already gone by.' } },
            { japanese: '都会の 生活は 便利な 一方で、お金が かかる。', reading: 'とかいの せいかつは べんりな いっぽうで、おかねが かかる。', romaji: 'tokai no seikatsu wa benri na ippou de, okane ga kakaru', translation: { 'pt-BR': 'A vida na cidade grande é prática, mas, por outro lado, custa caro.', en: 'City life is convenient, but on the other hand it is expensive.' } },
            { japanese: '兄は 外で 遊ぶのが 好きな 一方、弟は 家で 本を 読むのが 好きだ。', reading: 'あには そとで あそぶのが すきな いっぽう、おとうとは いえで ほんを よむのが すきだ。', romaji: 'ani wa soto de asobu no ga suki na ippou, otouto wa ie de hon o yomu no ga suki da', translation: { 'pt-BR': 'Meu irmão mais velho gosta de brincar na rua; já o mais novo gosta de ler em casa.', en: 'My older brother likes playing outside, while my younger brother likes reading at home.' } },
            { japanese: 'この 仕事は 給料が いい 反面、休みが 少ない。', reading: 'この しごとは きゅうりょうが いい はんめん、やすみが すくない。', romaji: 'kono shigoto wa kyuuryou ga ii hanmen, yasumi ga sukunai', translation: { 'pt-BR': 'Este trabalho paga bem, mas, por outro lado, tem poucas folgas.', en: 'This job pays well, but on the other hand there are few days off.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'はんめん é uma coisa só',
          text: 'はんめん mostra dois lados de uma mesma coisa. Para comparar duas pessoas ou coisas diferentes, use いっぽう: ✗ あには せが たかい はんめん、おとうとは ひくい. O certo é あには せが たかい いっぽう、おとうとは ひくい.',
        },
      ],
      quiz: [
        {
          id: 'tsutsu-q1',
          prompt: { 'pt-BR': 'Complete, no estilo escrito: “Caminhei apreciando a paisagem.”', en: 'Fill in, in written style: “I walked, taking in the view.”' },
          japanese: 'けしきを たのしみ＿＿、あるいた。',
          options: [ja('つつ'), ja('はんめん'), ja('いっぽう')],
          answer: 0,
          explanation: 'Verbo sem ます + つつ: “enquanto”, no estilo escrito.',
        },
        {
          id: 'tsutsu-q2',
          prompt: { 'pt-BR': 'Complete: “Sei que faz mal, mas não consigo parar de fumar.”', en: 'Fill in: “I know it is bad for me, but I cannot stop smoking.”' },
          japanese: 'からだに わるいと しり＿＿、たばこが やめられない。',
          options: [ja('つつも'), ja('はんめん'), ja('いっぽうで')],
          answer: 0,
          explanation: 'Contradição, “mesmo sabendo”: つつも, depois do verbo sem ます.',
        },
        {
          id: 'tsutsu-q3',
          prompt: { 'pt-BR': 'Complete: “Este trabalho paga bem, mas, por outro lado, tem poucas folgas.”', en: 'Fill in: “This job pays well, but on the other hand there are few days off.”' },
          japanese: 'この しごとは きゅうりょうが いい ＿＿、やすみが すくない。',
          options: [ja('はんめん'), ja('つつ'), ja('ばかりか')],
          answer: 0,
          explanation: 'As duas faces de uma mesma coisa (o trabalho): はんめん.',
        },
        {
          id: 'tsutsu-q4',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('あには せが たかい はんめん、おとうとは ひくい。'), ja('あには せが たかい いっぽう、おとうとは ひくい。'), ja('この くすりは よく きく はんめん、ふくさようも ある。'), ja('けしきを たのしみつつ、あるいた。')],
          answer: 0,
          explanation: 'Os dois irmãos são pessoas diferentes, e はんめん é para duas faces da mesma coisa. Use いっぽう.',
        },
        {
          id: 'tsutsu-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'かれは かいしゃで はたらく いっぽうで、しょうせつも かいて いる。',
          options: [
            { 'pt-BR': 'Ele trabalha numa empresa e, ao mesmo tempo, também escreve romances.', en: 'He works for a company and also writes novels.' },
            { 'pt-BR': 'Ele trabalha numa empresa em vez de escrever romances.', en: 'He works for a company instead of writing novels.' },
            { 'pt-BR': 'Ele largou a empresa para escrever romances.', en: 'He left the company to write novels.' },
            { 'pt-BR': 'Ele escreve romances sobre a empresa.', en: 'He writes novels about the company.' },
          ],
          answer: 0,
          explanation: 'いっぽうで também mostra duas atividades ao mesmo tempo.',
        },
      ],
    },
    // ---------------------------------------------------------------- emphasis and change
    {
      kind: 'lesson',
      id: 'sae',
      title: { 'pt-BR': 'さえ, でさえ e さえ〜ば: até, nem, basta', en: 'さえ, でさえ and さえ〜ば: even, not even, as long as' },
      summary: {
        'pt-BR': 'Não tenho nem tempo de almoçar; nem o professor sabia; se ao menos eu tivesse tempo, viajaria mais.',
        en: 'I do not even have time for lunch; even the teacher did not know; if only I had time, I would travel more.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'さえ destaca um exemplo extremo: “até”, “nem”. Se nem o mínimo acontece, imagine o resto: なまえさえ かけない, “não sabe escrever nem o nome”. さえ toma o lugar de が e を; outras partículas ficam antes: こどもにさえ.',
        },
        {
          kind: 'paragraph',
          text: 'Com quem faz a ação, é comum でさえ, que lembra でも, só que mais enfático: せんせいでさえ わからない, “nem o professor sabe”; こどもでさえ しって いる, “até uma criança sabe”.',
        },
        {
          kind: 'paragraph',
          text: 'Com ば, さえ marca a única condição necessária: “basta”, “se ao menos”. じかんさえ あれば, “se eu tivesse tempo (é só o que falta)”. Com verbo, use o verbo sem ます + さえ すれば: のみさえ すれば. Com a forma て, fica て + さえ いれば: まじめに やって さえ いれば だいじょうぶ.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Exemplo'],
          rows: [
            ['substantivo + さえ', 'até, nem (exemplo extremo)', 'なまえさえ かけない'],
            ['でさえ', 'até, nem (com quem faz a ação)', 'せんせいでさえ わからない'],
            ['さえ 〜ば', 'basta, se ao menos', 'じかんさえ あれば'],
            ['verbo sem ます + さえ すれば', 'basta fazer', 'のみさえ すれば なおる'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '忙しくて、昼ご飯を 食べる 時間さえ ない。', reading: 'いそがしくて、ひるごはんを たべる じかんさえ ない。', romaji: 'isogashikute, hirugohan o taberu jikan sae nai', translation: { 'pt-BR': 'Estou tão ocupado que não tenho nem tempo de almoçar.', en: 'I am so busy I do not even have time to eat lunch.' } },
            { japanese: '彼は 自分の 名前さえ 漢字で 書けない。', reading: 'かれは じぶんの なまえさえ かんじで かけない。', romaji: 'kare wa jibun no namae sae kanji de kakenai', translation: { 'pt-BR': 'Ele não consegue escrever nem o próprio nome em kanji.', en: 'He cannot even write his own name in kanji.' } },
            { japanese: 'この 問題は 先生でさえ わからなかった。', reading: 'この もんだいは せんせいでさえ わからなかった。', romaji: 'kono mondai wa sensei de sae wakaranakatta', translation: { 'pt-BR': 'Nem o professor conseguiu resolver esta questão.', en: 'Even the teacher could not work out this problem.' } },
            { japanese: '時間さえ あれば、もっと 旅行したいです。', reading: 'じかんさえ あれば、もっと りょこうしたいです。', romaji: 'jikan sae areba, motto ryokou shitai desu', translation: { 'pt-BR': 'Se ao menos eu tivesse tempo, queria viajar mais.', en: 'If only I had the time, I would like to travel more.' } },
            { japanese: 'この 薬を 飲みさえ すれば、すぐ 治りますよ。', reading: 'この くすりを のみさえ すれば、すぐ なおりますよ。', romaji: 'kono kusuri o nomi sae sureba, sugu naorimasu yo', translation: { 'pt-BR': 'Basta tomar este remédio, que você sara logo.', en: 'Just take this medicine and you will get better quickly.' } },
            { japanese: '道さえ 混んで いなければ、すぐ 着きます。', reading: 'みちさえ こんで いなければ、すぐ つきます。', romaji: 'michi sae konde inakereba, sugu tsukimasu', translation: { 'pt-BR': 'Desde que a rua não esteja congestionada, chego logo.', en: 'As long as the roads are not busy, I will be there soon.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'さえ não vem depois do verbo inteiro',
          text: 'Com verbo, さえ entra no meio: depois do verbo sem ます (のみさえ すれば) ou da forma て (のんで さえ いれば). ✗ のむさえ すれば está errado.',
        },
      ],
      quiz: [
        {
          id: 'sae-q1',
          prompt: { 'pt-BR': 'Complete: “Estou tão ocupado que não tenho nem tempo de almoçar.”', en: 'Fill in: “I am so busy I do not even have time for lunch.”' },
          japanese: 'いそがしくて、ひるごはんを たべる じかん＿＿ ない。',
          options: [ja('さえ'), ja('しか'), ja('ほど')],
          answer: 0,
          explanation: 'Exemplo extremo, “nem”: さえ.',
        },
        {
          id: 'sae-q2',
          prompt: { 'pt-BR': 'Complete: “Se ao menos eu tivesse tempo, viajaria mais.”', en: 'Fill in: “If only I had time, I would travel more.”' },
          japanese: 'じかん＿＿ あれば、もっと りょこうしたい。',
          options: [ja('さえ'), ja('しか'), ja('でさえ')],
          answer: 0,
          explanation: 'A única condição que falta: さえ 〜ば.',
        },
        {
          id: 'sae-q3',
          prompt: { 'pt-BR': 'Complete: “Basta tomar este remédio, que você sara.”', en: 'Fill in: “Just take this medicine and you will get better.”' },
          japanese: 'この くすりを ＿＿ すれば、なおります。',
          options: [ja('のみさえ'), ja('のむさえ'), ja('のんでさえ')],
          answer: 0,
          explanation: 'Verbo sem ます + さえ すれば. Com a forma て, seria のんで さえ いれば.',
        },
        {
          id: 'sae-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'この もんだいは せんせいでさえ わからなかった。',
          options: [
            { 'pt-BR': 'Nem o professor conseguiu resolver esta questão.', en: 'Even the teacher could not work out this problem.' },
            { 'pt-BR': 'Só o professor conseguiu resolver esta questão.', en: 'Only the teacher could work out this problem.' },
            { 'pt-BR': 'Se fosse o professor, ele resolveria.', en: 'If it were the teacher, he would work it out.' },
            { 'pt-BR': 'O professor não quis explicar a questão.', en: 'The teacher did not want to explain the problem.' },
          ],
          answer: 0,
          explanation: 'でさえ: até quem se esperaria que soubesse não sabia.',
        },
        {
          id: 'sae-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'これさえ おぼえれば、しけんは だいじょうぶです。',
          options: [
            { 'pt-BR': 'Basta decorar isto, e a prova vai bem.', en: 'As long as you memorise this, the exam will be fine.' },
            { 'pt-BR': 'Mesmo decorando isto, a prova vai ser difícil.', en: 'Even if you memorise this, the exam will be hard.' },
            { 'pt-BR': 'Decorei até isto para a prova.', en: 'I even memorised this for the exam.' },
            { 'pt-BR': 'Não precisa decorar isto para a prova.', en: 'You do not need to memorise this for the exam.' },
          ],
          answer: 0,
          explanation: 'さえ 〜ば: é a única condição necessária.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'ni-tsurete',
      title: { 'pt-BR': 'につれて, にしたがって, とともに e にともなって: à medida que', en: 'につれて, にしたがって, とともに and にともなって: as one thing changes' },
      summary: {
        'pt-BR': 'Com o tempo, a tristeza passou; quanto mais alto, mais frio; o modo de pensar muda com a época; com mais gente, falta moradia.',
        en: 'With time, the sadness faded; the higher you climb, the colder it gets; ways of thinking change with the times; as the population grows, housing runs short.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'As quatro formas dizem que uma coisa muda junto com outra: “à medida que”, “conforme”. Nesse sentido, a regra é: os dois lados descrevem uma mudança. Antes, um verbo de mudança (ふえる, ちかづく, としを とる) ou um substantivo de mudança (ぞうか, へんか); depois, outra mudança, muitas vezes com 〜て くる ou 〜て いく.',
        },
        {
          kind: 'paragraph',
          text: 'に つれて é a mais comum e natural. に したがって é parecida e um pouco mais formal; também quer dizer “seguindo”: しじに したがって, “seguindo as instruções”.',
        },
        {
          kind: 'paragraph',
          text: 'と ともに e に ともなって são formais, típicas de notícias e de textos sobre mudanças na sociedade. と ともに também pode ser só “junto com”: かぞくと ともに.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Registro', 'Observação'],
          rows: [
            ['に つれて', 'neutro', 'mudança aos poucos, a mais comum'],
            ['に したがって', 'um pouco formal', 'também “seguindo” (regras, instruções)'],
            ['と ともに', 'formal', 'também “junto com”'],
            ['に ともなって', 'formal, notícias', 'mudanças grandes, na sociedade'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '時間が たつに つれて、悲しみも 少しずつ 消えて いった。', reading: 'じかんが たつに つれて、かなしみも すこしずつ きえて いった。', romaji: 'jikan ga tatsu ni tsurete, kanashimi mo sukoshizutsu kiete itta', translation: { 'pt-BR': 'Com o passar do tempo, a tristeza foi sumindo aos poucos.', en: 'As time went by, the sadness gradually faded.' } },
            { japanese: '年を とるに つれて、目が 悪く なって きた。', reading: 'としを とるに つれて、めが わるく なって きた。', romaji: 'toshi o toru ni tsurete, me ga waruku natte kita', translation: { 'pt-BR': 'Conforme fui envelhecendo, minha vista foi piorando.', en: 'As I have got older, my eyesight has got worse.' } },
            { japanese: '山を 登るに したがって、気温が 下がって いく。', reading: 'やまを のぼるに したがって、きおんが さがって いく。', romaji: 'yama o noboru ni shitagatte, kion ga sagatte iku', translation: { 'pt-BR': 'À medida que se sobe a montanha, a temperatura vai caindo.', en: 'As you climb the mountain, the temperature drops.' } },
            { japanese: '時代と ともに、人々の 考え方も 変わって きた。', reading: 'じだいと ともに、ひとびとの かんがえかたも かわって きた。', romaji: 'jidai to tomo ni, hitobito no kangaekata mo kawatte kita', translation: { 'pt-BR': 'Com as mudanças da época, o modo de pensar das pessoas também mudou.', en: 'With the times, people’s way of thinking has changed too.' } },
            { japanese: '人口の 増加に ともなって、住宅が 足りなく なって きた。', reading: 'じんこうの ぞうかに ともなって、じゅうたくが たりなく なって きた。', romaji: 'jinkou no zouka ni tomonatte, juutaku ga tarinaku natte kita', translation: { 'pt-BR': 'Com o aumento da população, começou a faltar moradia.', en: 'As the population has grown, housing has become scarce.' } },
            { japanese: '係員の 指示に したがって、避難して ください。', reading: 'かかりいんの しじに したがって、ひなんして ください。', romaji: 'kakariin no shiji ni shitagatte, hinan shite kudasai', translation: { 'pt-BR': 'Sigam as instruções dos funcionários e deixem o local.', en: 'Please follow the staff’s instructions and evacuate.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Os dois lados mudam',
          text: 'Depois de に つれて vem uma mudança, não uma ação de uma vez só nem um plano: ✗ はるが ちかづくに つれて、はなみに いった. O certo é はるが ちかづくに つれて、あたたかく なって きた.',
        },
      ],
      quiz: [
        {
          id: 'tsure-q1',
          prompt: { 'pt-BR': 'Complete: “Com o passar do tempo, fui me acostumando à vida no Japão.”', en: 'Fill in: “As time went by, I got used to life in Japan.”' },
          japanese: 'じかんが たつ＿＿、にほんの せいかつに なれて きた。',
          options: [ja('に つれて'), ja('に たいして'), ja('に よると'), ja('と して')],
          answer: 0,
          explanation: 'Uma mudança acompanha a outra: に つれて.',
        },
        {
          id: 'tsure-q2',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('はるが ちかづくに つれて、はなみに いった。'), ja('はるが ちかづくに つれて、あたたかく なって きた。'), ja('としを とるに したがって、めが わるく なった。'), ja('じだいと ともに、ことばも かわる。')],
          answer: 0,
          explanation: 'Depois de に つれて vem uma mudança. いった é uma ação de uma vez só.',
        },
        {
          id: 'tsure-q3',
          prompt: { 'pt-BR': 'Complete: “Sigam as instruções dos funcionários.”', en: 'Fill in: “Follow the staff’s instructions.”' },
          japanese: 'かかりいんの しじ＿＿ ひなんして ください。',
          options: [ja('に したがって'), ja('に つれて'), ja('に ついて')],
          answer: 0,
          explanation: '“Seguindo” regras ou instruções: só に したがって. に つれて pede uma mudança.',
        },
        {
          id: 'tsure-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'じんこうの ぞうかに ともなって、じゅうたくが たりなく なって きた。',
          options: [
            { 'pt-BR': 'Com o aumento da população, começou a faltar moradia.', en: 'As the population grew, housing became scarce.' },
            { 'pt-BR': 'Apesar do aumento da população, sobra moradia.', en: 'Despite the population growth, there is plenty of housing.' },
            { 'pt-BR': 'Construíram moradias para a população aumentar.', en: 'Housing was built so that the population would grow.' },
            { 'pt-BR': 'A população aumentou porque havia moradia.', en: 'The population grew because there was housing.' },
          ],
          answer: 0,
          explanation: 'に ともなって: uma mudança (mais gente) traz outra (falta de moradia).',
        },
        {
          id: 'tsure-q5',
          prompt: { 'pt-BR': 'Complete: “À medida que a prova se aproximava, fui ficando nervoso.”', en: 'Fill in: “As the exam drew near, I got more and more nervous.”' },
          japanese: 'しけんが ＿＿に つれて、きんちょうして きた。',
          options: [ja('ちかづく'), ja('ちかい'), ja('ちかく')],
          answer: 0,
          explanation: 'Antes de に つれて vem um verbo de mudança: ちかづく. ちかい é um estado, não uma mudança.',
        },
      ],
    },
    // ---------------------------------------------------------------- refusals, risks and formal writing
    {
      kind: 'lesson',
      id: 'kaneru-kanenai',
      title: { 'pt-BR': 'かねる, かねない, がたい e ようがない: não posso, pode acontecer, não há como', en: 'かねる, かねない, がたい and ようがない: cannot, could well, no way to' },
      summary: {
        'pt-BR': 'Não sei informar; desse jeito, pode dar acidente; é difícil de acreditar; não há como avisar.',
        en: 'I am unable to say; at this rate, there could be an accident; it is hard to believe; there is no way to get in touch.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'As quatro formas vêm depois do verbo sem ます. かねる é uma recusa educada: “não posso”, “não tenho como”, mesmo querendo. É muito usada no atendimento ao cliente: わかりかねます, “não sei informar”; おこたえしかねます, “não posso responder”.',
        },
        {
          kind: 'paragraph',
          text: 'かねない avisa que algo ruim pode muito bem acontecer: じこに なりかねない, “pode acabar em acidente”. Soa formal e só serve para resultados ruins.',
        },
        {
          kind: 'paragraph',
          text: 'がたい é “difícil de”, quando a dificuldade é emocional: しんじがたい (difícil de acreditar), ゆるしがたい (difícil de perdoar). Para dificuldade física ou prática, use にくい: かたくて たべにくい. ようが ない é “não há como”, por falta de meios: れんらくしようが ない.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Exemplo'],
          rows: [
            ['かねる', 'não posso (recusa educada)', 'わかりかねます'],
            ['かねない', 'pode muito bem (algo ruim)', 'じこに なりかねない'],
            ['がたい', 'difícil de (aceitar, acreditar)', 'しんじがたい'],
            ['ようが ない', 'não há como', 'れんらくしようが ない'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'その 件に ついては、私からは お答えしかねます。', reading: 'その けんに ついては、わたしからは おこたえしかねます。', romaji: 'sono ken ni tsuite wa, watashi kara wa okotae shikanemasu', translation: { 'pt-BR': 'Sobre esse assunto, não posso responder.', en: 'I am afraid I cannot answer on that matter.' } },
            { japanese: '申し訳ございませんが、担当の 者が おりませんので、わかりかねます。', reading: 'もうしわけございませんが、たんとうの ものが おりませんので、わかりかねます。', romaji: 'moushiwake gozaimasen ga, tantou no mono ga orimasen node, wakarikanemasu', translation: { 'pt-BR': 'Sinto muito, mas o responsável não está, então não sei informar.', en: 'I am very sorry, but the person in charge is not here, so I am unable to say.' } },
            { japanese: 'この ままでは、大きな 事故に なりかねない。', reading: 'この ままでは、おおきな じこに なりかねない。', romaji: 'kono mama de wa, ookina jiko ni narikanenai', translation: { 'pt-BR': 'Desse jeito, pode acabar em um acidente grave.', en: 'At this rate, it could well lead to a serious accident.' } },
            { japanese: 'そんな ことを 言ったら、誤解されかねないよ。', reading: 'そんな ことを いったら、ごかいされかねないよ。', romaji: 'sonna koto o ittara, gokai sarekanenai yo', translation: { 'pt-BR': 'Se você disser isso, podem te entender mal.', en: 'If you say that, you could well be misunderstood.' } },
            { japanese: 'あの 優しい 人が うそを つくとは 信じがたい。', reading: 'あの やさしい ひとが うそを つくとは しんじがたい。', romaji: 'ano yasashii hito ga uso o tsuku to wa shinjigatai', translation: { 'pt-BR': 'É difícil acreditar que uma pessoa tão gentil minta.', en: 'It is hard to believe that such a kind person would lie.' } },
            { japanese: '連絡先が わからないので、連絡しようが ない。', reading: 'れんらくさきが わからないので、れんらくしようが ない。', romaji: 'renrakusaki ga wakaranai node, renraku shiyou ga nai', translation: { 'pt-BR': 'Não sei o contato dele, então não há como avisar.', en: 'I do not have his contact details, so there is no way to reach him.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'A forma engana',
          text: 'かねる parece afirmativo, mas quer dizer “não posso”. かねない parece negativo, mas quer dizer “pode acontecer”. わかりかねます é “não sei informar”; なりかねない é “pode acabar assim”.',
        },
      ],
      quiz: [
        {
          id: 'kane-q1',
          prompt: { 'pt-BR': 'Complete: “(Atendente) Sinto muito, mas não sei informar.”', en: 'Fill in: “(Clerk) I am very sorry, but I am unable to say.”' },
          japanese: 'もうしわけございませんが、わかり＿＿。',
          options: [ja('かねます'), ja('かねません'), ja('そうです')],
          answer: 0,
          explanation: 'Recusa educada: わかりかねます. Apesar da cara de negativa, かねない (かねません) quer dizer “pode acontecer”.',
        },
        {
          id: 'kane-q2',
          prompt: { 'pt-BR': 'Complete: “Desse jeito, pode acabar em acidente.”', en: 'Fill in: “At this rate, it could end in an accident.”' },
          japanese: 'この ままでは じこに なり＿＿。',
          options: [ja('かねない'), ja('かねる'), ja('がたい')],
          answer: 0,
          explanation: 'Risco de algo ruim: かねない. かねる seria “não posso”.',
        },
        {
          id: 'kane-q3',
          prompt: { 'pt-BR': 'Complete: “É difícil acreditar que ele mentiu.”', en: 'Fill in: “It is hard to believe that he lied.”' },
          japanese: 'かれが うそを ついたなんて、しんじ＿＿。',
          options: [ja('がたい'), ja('かねない'), ja('やすい')],
          answer: 0,
          explanation: 'Dificuldade emocional, de aceitar: がたい.',
        },
        {
          id: 'kane-q4',
          prompt: { 'pt-BR': 'Complete: “Não sei o contato dele, então não há como avisar.”', en: 'Fill in: “I do not have his contact details, so there is no way to reach him.”' },
          japanese: 'れんらくさきが わからないので、れんらく＿＿。',
          options: [ja('しようが ない'), ja('しかねない'), ja('しやすい')],
          answer: 0,
          explanation: 'Falta de meios: verbo sem ます + ようが ない.',
        },
        {
          id: 'kane-q5',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('この にくは かたくて たべがたい。'), ja('この にくは かたくて たべにくい。'), ja('かれの はなしは しんじがたい。'), ja('この ままでは じこに なりかねない。')],
          answer: 0,
          explanation: 'Carne dura é uma dificuldade física: use にくい. がたい é para o que é difícil de aceitar.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'ni-kanshite-oite',
      title: { 'pt-BR': 'において, にかんして, をめぐって e にもとづいて: a língua dos textos formais', en: 'において, にかんして, をめぐって and にもとづいて: the language of formal writing' },
      summary: {
        'pt-BR': 'A formatura será no ginásio; um livro sobre a economia japonesa; a polêmica em torno da nova estação; um filme baseado em fatos reais.',
        en: 'The graduation will be held in the gym; a book on the Japanese economy; the dispute over the new station; a film based on a true story.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'Estas expressões são típicas de textos formais, notícias e avisos. に おいて é a versão formal de で: “em”, para o lugar, a época ou a área onde algo acontece. Antes de substantivo, vira に おける: にほんに おける がいこくじん.',
        },
        {
          kind: 'paragraph',
          text: 'に かんして é a versão formal de に ついて: “sobre”, “a respeito de”. Antes de substantivo, vira に かんする: けいざいに かんする ほん.',
        },
        {
          kind: 'paragraph',
          text: 'を めぐって é “em torno de”, quando há disputa ou debate: a frase termina com verbos como あらそう, たいりつする ou いけんが わかれる. に もとづいて é “com base em”: dados, fatos, regras.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Antes de substantivo'],
          rows: [
            ['に おいて', 'em (formal; = で)', 'に おける'],
            ['に かんして', 'sobre (formal; = に ついて)', 'に かんする'],
            ['を めぐって', 'em torno de (disputa, debate)', 'を めぐる'],
            ['に もとづいて', 'com base em', 'に もとづく, に もとづいた'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '卒業式は 体育館に おいて 行われます。', reading: 'そつぎょうしきは たいいくかんに おいて おこなわれます。', romaji: 'sotsugyoushiki wa taiikukan ni oite okonawaremasu', translation: { 'pt-BR': 'A formatura será realizada no ginásio.', en: 'The graduation ceremony will be held in the gym.' } },
            { japanese: '現代社会に おいて、インターネットは 欠かせない ものだ。', reading: 'げんだいしゃかいに おいて、インターネットは かかせない ものだ。', romaji: 'gendai shakai ni oite, intaanetto wa kakasenai mono da', translation: { 'pt-BR': 'Na sociedade moderna, a internet é indispensável.', en: 'In modern society, the internet is indispensable.' } },
            { japanese: 'この 件に 関して、何か ご質問は ありますか。', reading: 'この けんに かんして、なにか ごしつもんは ありますか。', romaji: 'kono ken ni kanshite, nanika goshitsumon wa arimasu ka', translation: { 'pt-BR': 'Alguma pergunta sobre este assunto?', en: 'Do you have any questions regarding this matter?' } },
            { japanese: '日本の 経済に 関する 本を 探して います。', reading: 'にほんの けいざいに かんする ほんを さがして います。', romaji: 'Nihon no keizai ni kansuru hon o sagashite imasu', translation: { 'pt-BR': 'Estou procurando um livro sobre a economia japonesa.', en: 'I am looking for a book on the Japanese economy.' } },
            { japanese: '新しい 駅の 建設を めぐって、住民の 意見が 分かれて いる。', reading: 'あたらしい えきの けんせつを めぐって、じゅうみんの いけんが わかれて いる。', romaji: 'atarashii eki no kensetsu o megutte, juumin no iken ga wakarete iru', translation: { 'pt-BR': 'Os moradores estão divididos quanto à construção da nova estação.', en: 'Residents are divided over the construction of the new station.' } },
            { japanese: 'この 映画は 実際に あった 話に 基づいて 作られた。', reading: 'この えいがは じっさいに あった はなしに もとづいて つくられた。', romaji: 'kono eiga wa jissai ni atta hanashi ni motozuite tsukurareta', translation: { 'pt-BR': 'Este filme foi feito com base numa história real.', en: 'This film is based on a true story.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'において é で, não に',
          text: 'に おいて substitui で, o lugar onde algo acontece. Para onde alguém mora ou onde algo está, continua に: ✗ とうきょうに おいて すんで います. O certo é とうきょうに すんで います.',
        },
      ],
      quiz: [
        {
          id: 'kanshi-q1',
          prompt: { 'pt-BR': 'Complete: “A cerimônia será realizada no ginásio.”', en: 'Fill in: “The ceremony will be held in the gym.”' },
          japanese: 'しきは たいいくかん＿＿ おこなわれます。',
          options: [ja('に おいて'), ja('を めぐって'), ja('に もとづいて'), ja('に かんして')],
          answer: 0,
          explanation: 'O lugar onde algo acontece, em estilo formal: に おいて.',
        },
        {
          id: 'kanshi-q2',
          prompt: { 'pt-BR': 'Complete: “Os moradores estão divididos quanto à construção da nova estação.”', en: 'Fill in: “Residents are divided over the construction of the new station.”' },
          japanese: 'あたらしい えきの けんせつ＿＿、じゅうみんの いけんが わかれて いる。',
          options: [ja('を めぐって'), ja('に もとづいて'), ja('と して')],
          answer: 0,
          explanation: 'Disputa, debate em torno de algo: を めぐって.',
        },
        {
          id: 'kanshi-q3',
          prompt: { 'pt-BR': 'Complete: “Este filme foi feito com base numa história real.”', en: 'Fill in: “This film was made based on a true story.”' },
          japanese: 'この えいがは じっさいに あった はなし＿＿ つくられた。',
          options: [ja('に もとづいて'), ja('を めぐって'), ja('に おいて')],
          answer: 0,
          explanation: '“Com base em”: に もとづいて.',
        },
        {
          id: 'kanshi-q4',
          prompt: { 'pt-BR': 'Complete: “Estou procurando um livro sobre a economia japonesa.”', en: 'Fill in: “I am looking for a book on the Japanese economy.”' },
          japanese: 'にほんの けいざい＿＿ ほんを さがして います。',
          options: [ja('に かんする'), ja('に かんして'), ja('を めぐって')],
          answer: 0,
          explanation: 'Antes de substantivo (ほん), use に かんする.',
        },
        {
          id: 'kanshi-q5',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('わたしは とうきょうに おいて すんで います。'), ja('かいぎは ほんしゃに おいて おこなわれます。'), ja('この けんに かんして、しつもんが あります。'), ja('データに もとづいて はんだんする。')],
          answer: 0,
          explanation: 'に おいて substitui で. Com すむ, o lugar vai com に: とうきょうに すんで います.',
        },
      ],
    },
  ],
};
