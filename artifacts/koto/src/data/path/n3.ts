import type { PathLevel } from '../../types/path';
// .ts extensions let the content check import this file under plain Node.
import { sameInEveryLocale as ja } from '../../strings/locale.ts';

/**
 * N3: the grammar of the third JLPT level, after N4. Examples are in normal script; every example
 * with kanji carries its kana reading. Tables and quizzes stay in kana, as in N4.
 */
export const n3: PathLevel = {
  id: 'n3',
  badge: 'N3',
  title: { 'pt-BR': 'JLPT N3', en: 'JLPT N3' },
  summary: {
    'pt-BR': 'A gramática do terceiro nível: mudanças e hábitos, finalidade, decisões, わけ, causa e efeito, a causativa-passiva, o keigo básico, e como dizer “mesmo que”, “quanto mais” e “em vez de”.',
    en: 'The grammar of the third level: change and habits, purpose, decisions, わけ, cause and effect, the causative-passive, basic keigo, and how to say “even if”, “the more…” and “instead of”.',
  },
  tools: [
    { href: '/vocabulario/jlpt/n3', label: { 'pt-BR': 'Estude o vocabulário do N3', en: 'Study the N3 vocabulary' } },
    { href: '/vocabulario/jlpt/n3/estudar', label: { 'pt-BR': 'Revisão espaçada do N3', en: 'N3 spaced review' } },
    { href: '/kanji/treinar', label: { 'pt-BR': 'Treino de kanji', en: 'Kanji practice' } },
    { href: '/vocabulario', label: { 'pt-BR': 'Vocabulário', en: 'Vocabulary' } },
    { href: '/simulados/jlpt-n3-mini', label: { 'pt-BR': 'Simulado N3', en: 'N3 mock exam' } },
  ],
  steps: [
    // ---------------------------------------------------------------- change and purpose
    {
      kind: 'lesson',
      id: 'youni-naru-suru',
      title: { 'pt-BR': 'ようになる e ようにする: mudar aos poucos, fazer questão', en: 'ようになる and ようにする: gradual change, making a point of it' },
      summary: {
        'pt-BR': 'Passei a conseguir ler jornal, procuro comer verduras, cuido para não me atrasar.',
        en: 'I have become able to read the paper, I make a point of eating vegetables, I take care not to be late.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'ように なる conta uma mudança que veio aos poucos: algo que antes não acontecia e agora acontece. Vem depois da forma do dicionário, muitas vezes na forma potencial: よめる ように なりました, “passei a conseguir ler”.',
        },
        {
          kind: 'paragraph',
          text: 'Para algo que deixou de acontecer, o mais comum é なく なる: たばこを すわなく なりました, “parei de fumar”.',
        },
        {
          kind: 'paragraph',
          text: 'ように する é um esforço seu: “procuro”, “faço questão de”. Na negativa, ない ように する é “cuido para não”. Para um hábito que já faz parte da rotina, use ように して いる; com ください, vira um pedido: おくれない ように して ください.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Exemplo'],
          rows: [
            ['ように なる', 'uma mudança que veio aos poucos', 'かんじが よめる ように なった'],
            ['ように する', 'um esforço, um hábito', 'まいにち あるく ように して いる'],
            ['ない ように する', 'um esforço para evitar algo', 'わすれない ように する'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '日本語の 新聞が 読める ように なりました。', reading: 'にほんごの しんぶんが よめる ように なりました。', romaji: 'nihongo no shinbun ga yomeru you ni narimashita', translation: { 'pt-BR': 'Passei a conseguir ler jornal em japonês.', en: 'I have become able to read Japanese newspapers.' } },
            { japanese: '最近、朝ご飯を 食べる ように なりました。', reading: 'さいきん、あさごはんを たべる ように なりました。', romaji: 'saikin, asagohan o taberu you ni narimashita', translation: { 'pt-BR': 'Ultimamente, passei a tomar café da manhã.', en: 'Lately I have started eating breakfast.' } },
            { japanese: '毎日 野菜を 食べる ように して います。', reading: 'まいにち やさいを たべる ように して います。', romaji: 'mainichi yasai o taberu you ni shite imasu', translation: { 'pt-BR': 'Procuro comer verduras todos os dias.', en: 'I make a point of eating vegetables every day.' } },
            { japanese: '夜は コーヒーを 飲まない ように して います。', reading: 'よるは コーヒーを のまない ように して います。', romaji: 'yoru wa koohii o nomanai you ni shite imasu', translation: { 'pt-BR': 'À noite, procuro não tomar café.', en: 'I try not to drink coffee at night.' } },
            { japanese: '明日は 遅れない ように して ください。', reading: 'あしたは おくれない ように して ください。', romaji: 'ashita wa okurenai you ni shite kudasai', translation: { 'pt-BR': 'Amanhã, cuide para não se atrasar.', en: 'Please make sure you are not late tomorrow.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Verbo não se liga direto a なる',
          text: 'Com adjetivos e substantivos, なる vem direto: じょうずに なりました. Com verbos, não: ✗ はなせるに なりました. O certo é はなせる ように なりました.',
        },
      ],
      quiz: [
        {
          id: 'youni-q1',
          prompt: { 'pt-BR': 'Complete: “Passei a conseguir ler kanji.”', en: 'Fill in: “I have become able to read kanji.”' },
          japanese: 'かんじが ＿＿ なりました。',
          options: [ja('よめる ように'), ja('よめるに'), ja('よめる ことに'), ja('よめて')],
          answer: 0,
          explanation: 'Uma mudança que veio aos poucos, com verbo: よめる ように なる. Verbo não se liga direto a に なる.',
        },
        {
          id: 'youni-q2',
          prompt: { 'pt-BR': 'Complete: “Procuro dormir cedo (é um esforço meu).”', en: 'Fill in: “I try to go to bed early (I make an effort).”' },
          japanese: 'はやく ねる ように ＿＿。',
          options: [ja('して います'), ja('なりました'), ja('あります'), ja('みます')],
          answer: 0,
          explanation: 'Esforço que virou hábito: ように して いる. ように なりました seria “passei a dormir cedo”, uma mudança.',
        },
        {
          id: 'youni-q3',
          prompt: { 'pt-BR': 'Complete: “Cuide para não pegar resfriado.”', en: 'Fill in: “Take care not to catch a cold.”' },
          japanese: 'かぜを ＿＿ ように して ください。',
          options: [ja('ひかない'), ja('ひく'), ja('ひいた'), ja('ひかなくて')],
          answer: 0,
          explanation: 'Para evitar algo: forma ない + ように する.',
        },
        {
          id: 'youni-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'さいきん、よく ねられる ように なりました。',
          options: [
            { 'pt-BR': 'Ultimamente, passei a conseguir dormir bem.', en: 'Lately I have become able to sleep well.' },
            { 'pt-BR': 'Ultimamente, procuro dormir bem.', en: 'Lately I have been trying to sleep well.' },
            { 'pt-BR': 'Ultimamente, não consigo dormir.', en: 'Lately I cannot sleep.' },
            { 'pt-BR': 'Quero conseguir dormir bem.', en: 'I want to be able to sleep well.' },
          ],
          answer: 0,
          explanation: 'ねられる (forma potencial) + ように なる: algo que agora você consegue e antes não conseguia.',
        },
        {
          id: 'youni-q5',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('にほんごが はなせるに なりました。'), ja('にほんごが はなせる ように なりました。'), ja('にほんごが じょうずに なりました。'), ja('まいにち にほんごを はなす ように して います。')],
          answer: 0,
          explanation: 'Verbo não se liga direto a に なる: はなせる ように なりました.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'tame-youni',
      title: { 'pt-BR': 'ために e ように: para quê', en: 'ために and ように: what for' },
      summary: {
        'pt-BR': 'Economizo para comprar uma casa, falo alto para todos ouvirem: dois jeitos de dizer “para”.',
        en: 'I save to buy a house, I speak up so everyone can hear: two ways of saying “so that”.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'ために diz a finalidade de uma ação. Vem depois da forma do dicionário de um verbo que depende da vontade (comprar, ir, estudar), e quem age é o mesmo nas duas partes: いえを かう ために、ちょきんして います.',
        },
        {
          kind: 'paragraph',
          text: 'Com substantivo, use の ために: けんこうの ために, “pela saúde”; かぞくの ために, “pela família”.',
        },
        {
          kind: 'paragraph',
          text: 'ように também é “para”, mas aponta para um estado que não depende só da vontade. Use ように com verbos como わかる, きこえる e みえる, com a forma potencial, com a forma ない, ou quando quem vai fazer ou conseguir algo é outra pessoa: みんなが わかる ように.',
        },
        {
          kind: 'table',
          head: ['', 'ために', 'ように'],
          rows: [
            ['o que vem antes', 'verbo de vontade, ou substantivo + の', 'forma potencial, forma ない, verbos como わかる'],
            ['quem age', 'o mesmo nas duas partes', 'pode ser outra pessoa'],
            ['exemplo', 'くるまを かう ために はたらく', 'みんなに きこえる ように はなす'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '家を 買う ために、貯金して います。', reading: 'いえを かう ために、ちょきんして います。', romaji: 'ie o kau tame ni, chokin shite imasu', translation: { 'pt-BR': 'Estou economizando para comprar uma casa.', en: 'I am saving money to buy a house.' } },
            { japanese: '健康の ために、毎朝 走って います。', reading: 'けんこうの ために、まいあさ はしって います。', romaji: 'kenkou no tame ni, maiasa hashitte imasu', translation: { 'pt-BR': 'Corro todas as manhãs pela saúde.', en: 'I run every morning for my health.' } },
            { japanese: '後ろの 人にも 聞こえる ように、大きい 声で 話して ください。', reading: 'うしろの ひとにも きこえる ように、おおきい こえで はなして ください。', romaji: 'ushiro no hito ni mo kikoeru you ni, ookii koe de hanashite kudasai', translation: { 'pt-BR': 'Fale alto, para que quem está atrás também ouça.', en: 'Please speak up so that the people at the back can hear too.' } },
            { japanese: '風邪を 引かない ように、手を よく 洗います。', reading: 'かぜを ひかない ように、てを よく あらいます。', romaji: 'kaze o hikanai you ni, te o yoku araimasu', translation: { 'pt-BR': 'Lavo bem as mãos para não pegar resfriado.', en: 'I wash my hands well so as not to catch a cold.' } },
            { japanese: '日本語が 話せる ように、毎日 練習して います。', reading: 'にほんごが はなせる ように、まいにち れんしゅうして います。', romaji: 'nihongo ga hanaseru you ni, mainichi renshuu shite imasu', translation: { 'pt-BR': 'Pratico todos os dias para conseguir falar japonês.', en: 'I practise every day so that I can speak Japanese.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Potencial pede ように',
          text: 'Com a forma potencial, a finalidade vai com ように: はなせる ように れんしゅうする. ✗ はなせる ために れんしゅうする é um erro muito comum.',
        },
      ],
      quiz: [
        {
          id: 'tame-q1',
          prompt: { 'pt-BR': 'Complete: “Estou economizando para comprar um carro.”', en: 'Fill in: “I am saving money to buy a car.”' },
          japanese: 'くるまを かう ＿＿、ちょきんして います。',
          options: [ja('ために'), ja('ように'), ja('ところ'), ja('ことに')],
          answer: 0,
          explanation: 'かう depende da sua vontade, e quem compra é quem economiza: ために.',
        },
        {
          id: 'tame-q2',
          prompt: { 'pt-BR': 'Complete: “Corro todas as manhãs pela saúde.”', en: 'Fill in: “I run every morning for my health.”' },
          japanese: 'けんこう＿＿、まいあさ はしって います。',
          options: [ja('の ために'), ja('ために'), ja('の ように'), ja('な ために')],
          answer: 0,
          explanation: 'Substantivo + の ために. けんこうの ように seria “como a saúde”.',
        },
        {
          id: 'tame-q3',
          prompt: { 'pt-BR': 'Complete: “Escrevo em letras grandes para que todos consigam ler.”', en: 'Fill in: “I write in big letters so that everyone can read it.”' },
          japanese: 'みんなが よめる ＿＿、おおきく かきます。',
          options: [ja('ように'), ja('ために'), ja('ことに')],
          answer: 0,
          explanation: 'Forma potencial (よめる), e quem lê é outra pessoa (みんな): ように.',
        },
        {
          id: 'tame-q4',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('にほんごが はなせる ために、まいにち れんしゅうします。'), ja('にほんごが はなせる ように、まいにち れんしゅうします。'), ja('にほんへ いく ために、ちょきんして います。'), ja('けんこうの ために、やさいを たべます。')],
          answer: 0,
          explanation: 'Com a forma potencial (はなせる), a finalidade vai com ように.',
        },
        {
          id: 'tame-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'こどもでも わかる ように、やさしい ことばで せつめいしました。',
          options: [
            { 'pt-BR': 'Expliquei com palavras simples para que até uma criança entendesse.', en: 'I explained in simple words so that even a child could understand.' },
            { 'pt-BR': 'Expliquei com palavras simples porque era uma criança.', en: 'I explained in simple words because it was a child.' },
            { 'pt-BR': 'Uma criança me explicou com palavras simples.', en: 'A child explained it to me in simple words.' },
            { 'pt-BR': 'Expliquei do jeito que uma criança explicaria.', en: 'I explained it the way a child would.' },
          ],
          answer: 0,
          explanation: 'わかる não depende da vontade, e quem entende é outra pessoa: ように, “para que”.',
        },
      ],
    },
    // ---------------------------------------------------------------- moments and decisions
    {
      kind: 'lesson',
      id: 'tokoro-bakari',
      title: { 'pt-BR': 'ところ e ばかり: antes, durante e logo depois', en: 'ところ and ばかり: before, during and just after' },
      summary: {
        'pt-BR': 'Estou de saída, estou fazendo o jantar, acabei de chegar: em que ponto a ação está.',
        en: 'I am about to go out, I am making dinner, I have just arrived: where an action stands.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'ところ quer dizer “ponto”, “momento”. Depois de um verbo, mostra em que ponto a ação está, como uma foto daquele instante. Aparece muito com いま e これから.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Momento', 'Exemplo'],
          rows: [
            ['forma do dicionário + ところ', 'logo antes de começar', 'いまから でかける ところです'],
            ['ている + ところ', 'bem no meio', 'いま たべて いる ところです'],
            ['た + ところ', 'logo depois de terminar', 'いま ついた ところです'],
            ['た + ばかり', 'pouco tempo atrás, na sua percepção', 'せんげつ きたばかりです'],
          ],
        },
        {
          kind: 'paragraph',
          text: 'たばかり também é “acabei de”, mas mede o tempo pelo que você sente: pode ser coisa de minutos ou de meses, desde que pareça recente. た ところ é só o instante logo depois.',
        },
        {
          kind: 'paragraph',
          text: 'たばかり também descreve um substantivo: かったばかりの くつ, “os sapatos que acabei de comprar”.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: '今から 出かける ところです。', reading: 'いまから でかける ところです。', romaji: 'ima kara dekakeru tokoro desu', translation: { 'pt-BR': 'Estou de saída agora.', en: 'I am just about to go out.' } },
            { japanese: '今 晩ご飯を 作って いる ところです。', reading: 'いま ばんごはんを つくって いる ところです。', romaji: 'ima bangohan o tsukutte iru tokoro desu', translation: { 'pt-BR': 'Agora estou fazendo o jantar.', en: 'I am making dinner right now.' } },
            { japanese: '今 駅に 着いた ところです。', reading: 'いま えきに ついた ところです。', romaji: 'ima eki ni tsuita tokoro desu', translation: { 'pt-BR': 'Acabei de chegar à estação, neste instante.', en: 'I have just this moment arrived at the station.' } },
            { japanese: '先月 日本に 来たばかりです。', reading: 'せんげつ にほんに きたばかりです。', romaji: 'sengetsu Nihon ni kita bakari desu', translation: { 'pt-BR': 'Cheguei ao Japão faz pouco, no mês passado.', en: 'I only came to Japan last month.' } },
            { japanese: '買ったばかりの 傘を なくして しまいました。', reading: 'かったばかりの かさを なくして しまいました。', romaji: 'katta bakari no kasa o nakushite shimaimashita', translation: { 'pt-BR': 'Perdi o guarda-chuva que tinha acabado de comprar.', en: 'I lost the umbrella I had just bought.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Com data distante, só ばかり',
          text: 'Com “mês passado” ou “ano passado”, use ばかり: せんげつ きたばかりです. ✗ せんげつ きた ところです soa errado, porque た ところ é só o instante logo depois.',
        },
      ],
      quiz: [
        {
          id: 'toko-q1',
          prompt: { 'pt-BR': 'Complete: “(Ao telefone) Estou bem no meio do jantar.”', en: 'Fill in: “(On the phone) I am in the middle of dinner.”' },
          japanese: 'いま ばんごはんを ＿＿ ところです。',
          options: [ja('たべて いる'), ja('たべる'), ja('たべた'), ja('たべない')],
          answer: 0,
          explanation: 'Bem no meio da ação: ている + ところ. たべる ところ seria “prestes a comer”, e たべた ところ, “acabei de comer”.',
        },
        {
          id: 'toko-q2',
          prompt: { 'pt-BR': 'Complete: “Acabei de chegar à estação, neste instante.”', en: 'Fill in: “I have just this moment arrived at the station.”' },
          japanese: 'いま えきに ＿＿ ところです。',
          options: [ja('ついた'), ja('つく'), ja('ついて いる')],
          answer: 0,
          explanation: 'Logo depois de terminar: た + ところ. つく ところ seria “prestes a chegar”.',
        },
        {
          id: 'toko-q3',
          prompt: { 'pt-BR': 'Complete: “O computador que eu acabei de comprar quebrou.”', en: 'Fill in: “The computer I just bought has broken.”' },
          japanese: 'かった＿＿の パソコンが こわれました。',
          options: [ja('ばかり'), ja('ところ'), ja('ながら')],
          answer: 0,
          explanation: 'Para descrever um substantivo: たばかりの. ところ não se usa assim.',
        },
        {
          id: 'toko-q4',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('せんげつ きた ところです。'), ja('せんげつ きたばかりです。'), ja('いま きた ところです。'), ja('さっき きたばかりです。')],
          answer: 0,
          explanation: 'Com せんげつ, só ばかり: た ところ é o instante logo depois.',
        },
        {
          id: 'toko-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'これから でかける ところです。',
          options: [
            { 'pt-BR': 'Estou prestes a sair.', en: 'I am just about to go out.' },
            { 'pt-BR': 'Acabei de voltar.', en: 'I have just come back.' },
            { 'pt-BR': 'Estou fora agora.', en: 'I am out right now.' },
            { 'pt-BR': 'Hoje não vou sair.', en: 'I am not going out today.' },
          ],
          answer: 0,
          explanation: 'Forma do dicionário + ところ: logo antes de começar.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'koto-ni-suru-naru',
      title: { 'pt-BR': 'ことにする e ことになる: decidi, ficou decidido', en: 'ことにする and ことになる: I decided, it has been decided' },
      summary: {
        'pt-BR': 'Decidi parar de fumar, vou trabalhar em Osaka, tenho o hábito de escrever um diário.',
        en: 'I have decided to quit smoking, I will be working in Osaka, I make a habit of keeping a diary.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'ことに する é uma decisão sua. Vem depois da forma do dicionário ou da forma ない: たばこを やめる ことに しました, “decidi parar de fumar”.',
        },
        {
          kind: 'paragraph',
          text: 'ことに なる é uma decisão que não dependeu só de você: a empresa, um acordo ou as circunstâncias decidiram. Também é o jeito modesto de dar uma notícia pessoal: けっこんする ことに なりました.',
        },
        {
          kind: 'paragraph',
          text: 'Com ている, as duas viram regras. ことに して いる é um hábito que você mesmo criou; ことに なって いる é uma regra que vem de fora, de um lugar ou de um grupo.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Quem decidiu', 'Exemplo'],
          rows: [
            ['ことに する', 'eu', 'たばこを やめる ことに した'],
            ['ことに なる', 'outros, as circunstâncias', 'おおさかへ いく ことに なった'],
            ['ことに して いる', 'eu, e virou hábito', 'まいあさ はしる ことに して いる'],
            ['ことに なって いる', 'uma regra de fora', 'ここでは くつを ぬぐ ことに なって いる'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'たばこを やめる ことに しました。', romaji: 'tabako o yameru koto ni shimashita', translation: { 'pt-BR': 'Decidi parar de fumar.', en: 'I have decided to quit smoking.' } },
            { japanese: '今年の 夏は どこにも 行かない ことに しました。', reading: 'ことしの なつは どこにも いかない ことに しました。', romaji: 'kotoshi no natsu wa doko ni mo ikanai koto ni shimashita', translation: { 'pt-BR': 'Decidi não viajar para lugar nenhum neste verão.', en: 'I have decided not to go anywhere this summer.' } },
            { japanese: '来月から 大阪の 支社で 働く ことに なりました。', reading: 'らいげつから おおさかの ししゃで はたらく ことに なりました。', romaji: 'raigetsu kara Oosaka no shisha de hataraku koto ni narimashita', translation: { 'pt-BR': 'A partir do mês que vem, vou trabalhar na filial de Osaka.', en: 'From next month, I will be working at the Osaka branch.' } },
            { japanese: '寝る 前に 日記を 書く ことに して います。', reading: 'ねる まえに にっきを かく ことに して います。', romaji: 'neru mae ni nikki o kaku koto ni shite imasu', translation: { 'pt-BR': 'Tenho o hábito de escrever um diário antes de dormir.', en: 'I make a point of writing in my diary before bed.' } },
            { japanese: 'この 会社では、休む ときは 電話で 連絡する ことに なって います。', reading: 'この かいしゃでは、やすむ ときは でんわで れんらくする ことに なって います。', romaji: 'kono kaisha de wa, yasumu toki wa denwa de renraku suru koto ni natte imasu', translation: { 'pt-BR': 'Nesta empresa, quem vai faltar tem que avisar por telefone.', en: 'At this company, you are supposed to phone in when you take a day off.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Quem decidiu?',
          text: 'Se a empresa mandou você para outra cidade, diga てんきんする ことに なりました; com ことに しました, parece que a escolha foi sua. Já para casamento e outras notícias pessoais, ことに なりました é comum mesmo quando a decisão foi sua: soa mais modesto.',
        },
      ],
      quiz: [
        {
          id: 'koto-q1',
          prompt: { 'pt-BR': 'Complete: “Eu mesmo decidi: não vou mais comer doces.”', en: 'Fill in: “I decided it myself: I will not eat sweets any more.”' },
          japanese: 'あまい ものを たべない ことに ＿＿。',
          options: [ja('しました'), ja('なりました'), ja('みました')],
          answer: 0,
          explanation: 'A decisão foi sua: ことに しました. ことに なりました seria uma decisão de fora.',
        },
        {
          id: 'koto-q2',
          prompt: { 'pt-BR': 'Complete: “A empresa decidiu: a partir de abril, vou trabalhar em Osaka.”', en: 'Fill in: “The company has decided: from April I will work in Osaka.”' },
          japanese: 'しがつから おおさかで はたらく ことに ＿＿。',
          options: [ja('なりました'), ja('しました'), ja('いました')],
          answer: 0,
          explanation: 'Quem decidiu foi a empresa: ことに なりました.',
        },
        {
          id: 'koto-q3',
          prompt: { 'pt-BR': 'Complete: “Tenho como regra não comer nada tarde da noite (uma regra minha).”', en: 'Fill in: “I make it a rule not to eat anything late at night (my own rule).”' },
          japanese: 'よる おそくは なにも たべない ことに ＿＿。',
          options: [ja('して います'), ja('なって います'), ja('あります')],
          answer: 0,
          explanation: 'Um hábito que você mesmo criou: ことに して いる. ことに なって いる seria uma regra de fora.',
        },
        {
          id: 'koto-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'この プールでは、ぼうしを かぶる ことに なって います。',
          options: [
            { 'pt-BR': 'Nesta piscina, a regra é usar touca.', en: 'At this pool, you are required to wear a cap.' },
            { 'pt-BR': 'Decidi usar touca nesta piscina.', en: 'I have decided to wear a cap at this pool.' },
            { 'pt-BR': 'Nesta piscina, às vezes uso touca.', en: 'I sometimes wear a cap at this pool.' },
            { 'pt-BR': 'Nesta piscina, não se pode usar touca.', en: 'You may not wear a cap at this pool.' },
          ],
          answer: 0,
          explanation: 'ことに なって いる: uma regra do lugar.',
        },
        {
          id: 'koto-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'らいねん けっこんする ことに なりました。',
          options: [
            { 'pt-BR': 'Vou me casar no ano que vem (já está decidido).', en: 'I am getting married next year (it is settled).' },
            { 'pt-BR': 'Quero me casar no ano que vem.', en: 'I want to get married next year.' },
            { 'pt-BR': 'Dizem que vou me casar no ano que vem.', en: 'People say I will get married next year.' },
            { 'pt-BR': 'Casei no ano passado.', en: 'I got married last year.' },
          ],
          answer: 0,
          explanation: 'ことに なりました: está decidido. É o jeito comum e modesto de dar essa notícia.',
        },
      ],
    },
    // ---------------------------------------------------------------- explaining and inferring
    {
      kind: 'lesson',
      id: 'wake',
      title: { 'pt-BR': 'わけ: então é por isso, não é que, não dá para', en: 'わけ: no wonder, it is not that, I cannot very well' },
      summary: {
        'pt-BR': 'Morou dez anos no Japão, então é por isso que fala bem; não é que eu não goste; vim de carro, não posso beber.',
        en: 'He lived in Japan for ten years, no wonder he is fluent; it is not that I dislike it; I came by car, so I cannot drink.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'わけ quer dizer “razão”, “sentido”. わけだ tira uma conclusão do que acabou de ser dito: “então é por isso”, “quer dizer que”. Vem depois da forma comum; substantivos e adjetivos em な levam な: じょうずな わけだ.',
        },
        {
          kind: 'paragraph',
          text: 'わけでは ない nega uma conclusão que o outro poderia tirar: “não é que…”. Suaviza a frase e evita um “não” seco. Com いつも ou ぜんぶ, vira “nem sempre”, “nem tudo”.',
        },
        {
          kind: 'paragraph',
          text: 'わけには いかない, depois da forma do dicionário, diz que algo seria possível, mas você não pode fazê-lo por dever ou por bom senso: “não dá para”.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Exemplo'],
          rows: [
            ['わけだ', 'conclusão: então é por isso', 'じゅうねん すんで いたから、じょうずな わけだ'],
            ['わけでは ない', 'não é que…', 'きらいな わけでは ない'],
            ['わけには いかない', 'não dá para (por dever)', 'やすむ わけには いかない'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '十年も 日本に 住んで いたんですか。日本語が 上手な わけですね。', reading: 'じゅうねんも にほんに すんで いたんですか。にほんごが じょうずな わけですね。', romaji: 'juunen mo Nihon ni sunde ita n desu ka. nihongo ga jouzu na wake desu ne', translation: { 'pt-BR': 'Você morou dez anos no Japão? Então é por isso que fala tão bem.', en: 'You lived in Japan for ten years? No wonder your Japanese is so good.' } },
            { japanese: 'エアコンが 壊れて いる。暑い わけだ。', reading: 'エアコンが こわれて いる。あつい わけだ。', romaji: 'eakon ga kowarete iru. atsui wake da', translation: { 'pt-BR': 'O ar-condicionado está quebrado. Então é por isso que está tão quente.', en: 'The air conditioner is broken. No wonder it is so hot.' } },
            { japanese: '肉が 嫌いな わけでは ありません。今日は 食べたくないだけです。', reading: 'にくが きらいな わけでは ありません。きょうは たべたくないだけです。', romaji: 'niku ga kirai na wake de wa arimasen. kyou wa tabetaku nai dake desu', translation: { 'pt-BR': 'Não é que eu não goste de carne. Só não estou com vontade hoje.', en: 'It is not that I dislike meat. I just do not feel like it today.' } },
            { japanese: '高い 店が いつも おいしい わけでは ない。', reading: 'たかい みせが いつも おいしい わけでは ない。', romaji: 'takai mise ga itsumo oishii wake de wa nai', translation: { 'pt-BR': 'Restaurante caro nem sempre é gostoso.', en: 'Expensive restaurants are not always good.' } },
            { japanese: '車で 来たので、お酒を 飲む わけには いきません。', reading: 'くるまで きたので、おさけを のむ わけには いきません。', romaji: 'kuruma de kita node, osake o nomu wake ni wa ikimasen', translation: { 'pt-BR': 'Vim de carro, então não posso beber.', en: 'I came by car, so I cannot very well drink.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Não é falta de capacidade',
          text: 'わけには いかない não fala do que você sabe ou consegue fazer: você até poderia beber, mas veio de carro. Para “não sei nadar”, use a forma potencial, およげません. およぐ わけには いきません quer dizer outra coisa: nadar agora não ficaria bem.',
        },
      ],
      quiz: [
        {
          id: 'wake-q1',
          prompt: { 'pt-BR': 'Complete: “Ele morou dez anos no Japão. Então é por isso que fala tão bem.”', en: 'Fill in: “He lived in Japan for ten years. No wonder he speaks so well.”' },
          japanese: 'かれは じゅうねん にほんに すんで いた。にほんごが じょうずな ＿＿だ。',
          options: [ja('わけ'), ja('ばかり'), ja('ように')],
          answer: 0,
          explanation: 'Uma conclusão a partir do que foi dito: わけだ.',
        },
        {
          id: 'wake-q2',
          prompt: { 'pt-BR': 'Complete: “Não é que eu não goste de peixe.”', en: 'Fill in: “It is not that I dislike fish.”' },
          japanese: 'さかなが きらいな ＿＿。',
          options: [ja('わけでは ありません'), ja('わけです'), ja('わけには いきません')],
          answer: 0,
          explanation: 'わけでは ない: “não é que…”. わけです seria “então é por isso que não gosto”.',
        },
        {
          id: 'wake-q3',
          prompt: { 'pt-BR': 'Complete: “Vim de carro, então não posso beber.”', en: 'Fill in: “I came by car, so I cannot drink.”' },
          japanese: 'くるまで きたので、おさけを のむ ＿＿。',
          options: [ja('わけには いきません'), ja('わけでは ありません'), ja('わけです')],
          answer: 0,
          explanation: 'Você poderia beber, mas o bom senso não deixa: わけには いかない.',
        },
        {
          id: 'wake-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'にほんじんが みんな なっとうを たべる わけでは ない。',
          options: [
            { 'pt-BR': 'Nem todo japonês come natto.', en: 'Not every Japanese person eats natto.' },
            { 'pt-BR': 'Nenhum japonês come natto.', en: 'No Japanese person eats natto.' },
            { 'pt-BR': 'É por isso que os japoneses comem natto.', en: 'That is why Japanese people eat natto.' },
            { 'pt-BR': 'Os japoneses não podem comer natto.', en: 'Japanese people cannot eat natto.' },
          ],
          answer: 0,
          explanation: 'わけでは ない com みんな: “não é que todos…”, ou seja, nem todos.',
        },
        {
          id: 'wake-q5',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('さかなが きらいだ わけでは ありません。'), ja('エアコンが こわれて いる。あつい わけだ。'), ja('しけんが あるので、やすむ わけには いきません。'), ja('たかい ものが いつも いい わけでは ない。')],
          answer: 0,
          explanation: 'Antes de わけ, adjetivo em な leva な: きらいな わけでは ありません.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'rashii-ppoi',
      title: { 'pt-BR': 'らしい e っぽい: pelo visto, típico de, meio', en: 'らしい and っぽい: apparently, typical of, -ish' },
      summary: {
        'pt-BR': 'Pelo visto ele já foi embora; um dia bem de primavera; ando meio esquecido.',
        en: 'Apparently he has already left; a real spring day; I have been a bit forgetful.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'らしい depois da forma comum diz algo que você ouviu, leu ou deduziu de indícios de fora: “parece que”, “pelo visto”. Você passa a informação adiante sem se responsabilizar por ela. Substantivos e adjetivos em な entram direto, sem だ: びょうきらしい, ひまらしい.',
        },
        {
          kind: 'paragraph',
          text: 'Depois de um substantivo, らしい também pode querer dizer “típico de”, “com tudo o que se espera de”: はるらしい ひ é um dia que tem tudo de primavera. Nesse uso, ele se conjuga como adjetivo em い: こどもらしく ない.',
        },
        {
          kind: 'paragraph',
          text: 'っぽい é da conversa. Depois de substantivo, é “meio”, “com cara de”: こどもっぽい (infantil), しろっぽい (esbranquiçado). Depois do verbo sem ます, é “que tende a”: わすれっぽい (esquecido), おこりっぽい (que se irrita fácil).',
        },
        {
          kind: 'examples',
          items: [
            { japanese: '田中さんは もう 帰ったらしいです。', reading: 'たなかさんは もう かえったらしいです。', romaji: 'Tanaka-san wa mou kaetta rashii desu', translation: { 'pt-BR': 'Pelo visto, o Tanaka já foi embora.', en: 'Apparently Tanaka has already gone home.' } },
            { japanese: 'ニュースで 聞いたんですが、来週 台風が 来るらしいです。', reading: 'ニュースで きいたんですが、らいしゅう たいふうが くるらしいです。', romaji: 'nyuusu de kiita n desu ga, raishuu taifuu ga kuru rashii desu', translation: { 'pt-BR': 'Ouvi no noticiário que parece que vem um tufão na semana que vem.', en: 'I heard on the news that a typhoon is apparently coming next week.' } },
            { japanese: '今日は 春らしい 暖かい 日ですね。', reading: 'きょうは はるらしい あたたかい ひですね。', romaji: 'kyou wa haru rashii atatakai hi desu ne', translation: { 'pt-BR': 'Hoje está um dia quente, bem de primavera.', en: 'It is a warm, real spring day today.' } },
            { japanese: '最近、忘れっぽく なって 困って います。', reading: 'さいきん、わすれっぽく なって こまって います。', romaji: 'saikin, wasureppoku natte komatte imasu', translation: { 'pt-BR': 'Ultimamente ando esquecido, e isso me incomoda.', en: 'I have been getting forgetful lately, and it bothers me.' } },
            { japanese: 'この 服は ちょっと 子どもっぽいかな。', reading: 'この ふくは ちょっと こどもっぽいかな。', romaji: 'kono fuku wa chotto kodomoppoi ka na', translation: { 'pt-BR': 'Será que esta roupa é meio infantil?', en: 'I wonder if these clothes are a bit childish.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'らしい, そうだ ou ようだ?',
          text: 'O そうだ de “dizem que” só repete o que você ouviu. らしい vem do que se ouviu ou de indícios, e soa como uma conclusão com certa distância. ようだ é a sua própria impressão, a partir do que você mesmo viu ou sentiu. E cuidado: こどもらしい elogia uma criança que age como criança; こどもっぽい critica um adulto que age como criança.',
        },
      ],
      quiz: [
        {
          id: 'rashii-q1',
          prompt: { 'pt-BR': 'Complete: “Pelo que ouvi, o Tanaka está doente.”', en: 'Fill in: “From what I hear, Tanaka is ill.”' },
          japanese: 'たなかさんは びょうき＿＿。',
          options: [ja('らしいです'), ja('だらしいです'), ja('のらしいです'), ja('なそうです')],
          answer: 0,
          explanation: 'Substantivo + らしい, sem だ: びょうきらしいです.',
        },
        {
          id: 'rashii-q2',
          prompt: { 'pt-BR': 'Complete: “Hoje está um dia bem de primavera.”', en: 'Fill in: “Today is a real spring day.”' },
          japanese: 'きょうは はる＿＿ ひですね。',
          options: [ja('らしい'), ja('らしく'), ja('だらしい'), ja('そうな')],
          answer: 0,
          explanation: 'Substantivo + らしい antes de outro substantivo: はるらしい ひ, um dia típico de primavera.',
        },
        {
          id: 'rashii-q3',
          prompt: { 'pt-BR': 'Complete: “Ultimamente ando esquecido.”', en: 'Fill in: “I have become forgetful lately.”' },
          japanese: 'さいきん、＿＿ なりました。',
          options: [ja('わすれっぽく'), ja('わすれっぽい'), ja('わすれるっぽく'), ja('わすれらしく')],
          answer: 0,
          explanation: 'Verbo sem ます + っぽい; antes de なる, o い vira く: わすれっぽく なりました.',
        },
        {
          id: 'rashii-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'あの ひとは ちょっと こどもっぽい。',
          options: [
            { 'pt-BR': 'Aquela pessoa é meio infantil.', en: 'That person is a bit childish.' },
            { 'pt-BR': 'Aquela pessoa gosta de crianças.', en: 'That person likes children.' },
            { 'pt-BR': 'Aquela pessoa tem muitos filhos.', en: 'That person has a lot of children.' },
            { 'pt-BR': 'Aquela pessoa é muito jovem.', en: 'That person is very young.' },
          ],
          answer: 0,
          explanation: 'こどもっぽい: com jeito de criança, quase sempre como crítica.',
        },
        {
          id: 'rashii-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'らいしゅう テストが あるらしいです。',
          options: [
            { 'pt-BR': 'Pelo que ouvi, semana que vem tem prova.', en: 'Apparently there is a test next week.' },
            { 'pt-BR': 'Com certeza tem prova semana que vem.', en: 'There is definitely a test next week.' },
            { 'pt-BR': 'Semana que vem tem uma prova típica.', en: 'There is a typical test next week.' },
            { 'pt-BR': 'Quero fazer a prova semana que vem.', en: 'I want to take the test next week.' },
          ],
          answer: 0,
          explanation: 'Forma comum (ある) + らしい: algo que você ouviu.',
        },
      ],
    },
    // ---------------------------------------------------------------- cause, topic and time
    {
      kind: 'lesson',
      id: 'okage-sei',
      title: { 'pt-BR': 'おかげで e せいで: graças a, por culpa de', en: 'おかげで and せいで: thanks to, because of' },
      summary: {
        'pt-BR': 'Graças ao professor, passei; por causa da chuva, o jogo foi cancelado; a culpa é minha.',
        en: 'Thanks to my teacher, I passed; because of the rain, the game was called off; it is my fault.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'おかげで e せいで apontam a causa de algo. A diferença está no resultado: com おかげで, ele é bom, e há gratidão; com せいで, ele é ruim, e há um tom de culpa.',
        },
        {
          kind: 'paragraph',
          text: 'Os dois vêm depois da forma comum. Substantivos levam の, e adjetivos em な, な: せんせいの おかげで, あめの せいで, しずかな おかげで.',
        },
        {
          kind: 'paragraph',
          text: 'No fim da frase, viram おかげです e せいです: “é graças a”, “a culpa é de”. E おかげさまで é a resposta educada quando perguntam se está tudo bem: “vai tudo bem, obrigado”.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: '先生の おかげで、試験に 合格しました。', reading: 'せんせいの おかげで、しけんに ごうかくしました。', romaji: 'sensei no okage de, shiken ni goukaku shimashita', translation: { 'pt-BR': 'Graças ao professor, passei na prova.', en: 'Thanks to my teacher, I passed the exam.' } },
            { japanese: '薬を 飲んだ おかげで、熱が 下がりました。', reading: 'くすりを のんだ おかげで、ねつが さがりました。', romaji: 'kusuri o nonda okage de, netsu ga sagarimashita', translation: { 'pt-BR': 'Tomei o remédio, e graças a isso a febre baixou.', en: 'Thanks to the medicine I took, my fever went down.' } },
            { japanese: '雨の せいで、試合が 中止に なりました。', reading: 'あめの せいで、しあいが ちゅうしに なりました。', romaji: 'ame no sei de, shiai ga chuushi ni narimashita', translation: { 'pt-BR': 'Por causa da chuva, o jogo foi cancelado.', en: 'Because of the rain, the game was called off.' } },
            { japanese: '夜 コーヒーを 飲んだ せいで、眠れませんでした。', reading: 'よる コーヒーを のんだ せいで、ねむれませんでした。', romaji: 'yoru koohii o nonda sei de, nemuremasen deshita', translation: { 'pt-BR': 'Tomei café à noite e por isso não consegui dormir.', en: 'I could not sleep because I drank coffee at night.' } },
            { japanese: '遅れたのは 私の せいです。すみません。', reading: 'おくれたのは わたしの せいです。すみません。', romaji: 'okureta no wa watashi no sei desu. sumimasen', translation: { 'pt-BR': 'O atraso foi culpa minha. Desculpe.', en: 'It is my fault we are late. I am sorry.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'O tom muda tudo',
          text: 'Não use せいで para algo bom: ✗ せんせいの せいで、ごうかくしました. Às vezes おかげで aparece com resultado ruim, mas aí é ironia: きみの おかげで、ちこくしたよ, “graças a você, cheguei atrasado”.',
        },
      ],
      quiz: [
        {
          id: 'okage-q1',
          prompt: { 'pt-BR': 'Complete: “Graças ao meu amigo, cheguei a tempo.”', en: 'Fill in: “Thanks to my friend, I made it in time.”' },
          japanese: 'ともだちの ＿＿、まにあいました。',
          options: [ja('おかげで'), ja('せいで'), ja('ように')],
          answer: 0,
          explanation: 'Resultado bom, com gratidão: おかげで.',
        },
        {
          id: 'okage-q2',
          prompt: { 'pt-BR': 'Complete: “Por causa da chuva, o piquenique foi cancelado.”', en: 'Fill in: “Because of the rain, the picnic was called off.”' },
          japanese: 'あめ＿＿ せいで、ピクニックが ちゅうしに なりました。',
          options: [ja('の'), ja('な'), ja('が'), ja('で')],
          answer: 0,
          explanation: 'Substantivo + の + せいで.',
        },
        {
          id: 'okage-q3',
          prompt: { 'pt-BR': 'Complete: “O quarto é silencioso e, graças a isso, durmo bem.”', en: 'Fill in: “The room is quiet, and thanks to that I sleep well.”' },
          japanese: 'この へやは しずか＿＿ おかげで、よく ねむれます。',
          options: [ja('な'), ja('の'), ja('だ'), ja('に')],
          answer: 0,
          explanation: 'Adjetivo em な + な + おかげで.',
        },
        {
          id: 'okage-q4',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('せんせいの せいで、ごうかくできました。'), ja('せんせいの おかげで、ごうかくできました。'), ja('あめの せいで、しあいが ちゅうしに なりました。'), ja('くすりの おかげで、げんきに なりました。')],
          answer: 0,
          explanation: 'Passar na prova é bom: おかげで. せいで é para resultados ruins.',
        },
        {
          id: 'okage-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'ねぶそくの せいで、あたまが いたい。',
          options: [
            { 'pt-BR': 'Estou com dor de cabeça porque dormi pouco.', en: 'I have a headache because I did not sleep enough.' },
            { 'pt-BR': 'Dormi pouco por causa da dor de cabeça.', en: 'I slept badly because of my headache.' },
            { 'pt-BR': 'Graças ao sono, a dor de cabeça passou.', en: 'Thanks to sleep, my headache went away.' },
            { 'pt-BR': 'Dormi bem e estou sem dor de cabeça.', en: 'I slept well and have no headache.' },
          ],
          answer: 0,
          explanation: 'せいで: a falta de sono é a culpada pela dor de cabeça.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'ni-tsuite-yotte',
      title: { 'pt-BR': 'について, にたいして, によって e によると', en: 'について, にたいして, によって and によると' },
      summary: {
        'pt-BR': 'Um relatório sobre o Japão, rígido com os alunos, muda de pessoa para pessoa, segundo a previsão.',
        en: 'A report on Japan, strict with the students, varies from person to person, according to the forecast.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'Estas quatro expressões vêm depois de um substantivo e funcionam como partículas.',
        },
        {
          kind: 'table',
          head: ['Expressão', 'Sentido', 'Exemplo'],
          rows: [
            ['に ついて', 'sobre, a respeito de (o assunto)', 'にほんの れきしに ついて しらべる'],
            ['に たいして', 'para com, em relação a (o alvo)', 'おきゃくさんに たいして ていねいに はなす'],
            ['に よって', 'por (quem fez), conforme, por causa de', 'ひとに よって かんがえかたが ちがう'],
            ['に よると', 'segundo (a fonte)', 'ニュースに よると、…'],
          ],
        },
        {
          kind: 'paragraph',
          text: 'に よって tem vários usos; os três mais comuns são: quem fez a ação, na passiva (この えは ピカソに よって かかれました); “depende de”, com verbos como ちがう e かわる; e a causa, em textos mais formais (じしんに よって, “por causa do terremoto”).',
        },
        {
          kind: 'paragraph',
          text: 'に よると apresenta a fonte de uma informação, e a frase costuma terminar com そうだ ou らしい.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: '日本の 文化に ついて レポートを 書きました。', reading: 'にほんの ぶんかに ついて レポートを かきました。', romaji: 'Nihon no bunka ni tsuite repooto o kakimashita', translation: { 'pt-BR': 'Escrevi um relatório sobre a cultura japonesa.', en: 'I wrote a report on Japanese culture.' } },
            { japanese: '先生は 学生に 対して とても 厳しいです。', reading: 'せんせいは がくせいに たいして とても きびしいです。', romaji: 'sensei wa gakusei ni taishite totemo kibishii desu', translation: { 'pt-BR': 'O professor é muito rígido com os alunos.', en: 'The teacher is very strict with the students.' } },
            { japanese: '考え方は 人に よって 違います。', reading: 'かんがえかたは ひとに よって ちがいます。', romaji: 'kangaekata wa hito ni yotte chigaimasu', translation: { 'pt-BR': 'O jeito de pensar muda de pessoa para pessoa.', en: 'Ways of thinking differ from person to person.' } },
            { japanese: 'この 小説は 有名な 作家に よって 書かれました。', reading: 'この しょうせつは ゆうめいな さっかに よって かかれました。', romaji: 'kono shousetsu wa yuumei na sakka ni yotte kakaremashita', translation: { 'pt-BR': 'Este romance foi escrito por um escritor famoso.', en: 'This novel was written by a famous author.' } },
            { japanese: '天気予報に よると、明日は 雪が 降るそうです。', reading: 'てんきよほうに よると、あしたは ゆきが ふるそうです。', romaji: 'tenki yohou ni yoru to, ashita wa yuki ga furu sou desu', translation: { 'pt-BR': 'Segundo a previsão do tempo, amanhã vai nevar.', en: 'According to the weather forecast, it will snow tomorrow.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'に ついて ou に たいして?',
          text: 'に ついて é o assunto de que se fala ou se pensa. に たいして é o alvo de uma atitude: ✗ せんせいは がくせいに ついて きびしい. O certo é せんせいは がくせいに たいして きびしい.',
        },
      ],
      quiz: [
        {
          id: 'nitsu-q1',
          prompt: { 'pt-BR': 'Complete: “Estou pesquisando sobre a história do Japão.”', en: 'Fill in: “I am researching the history of Japan.”' },
          japanese: 'にほんの れきし＿＿ しらべて います。',
          options: [ja('に ついて'), ja('に たいして'), ja('に よると'), ja('に よって')],
          answer: 0,
          explanation: 'O assunto da pesquisa: に ついて.',
        },
        {
          id: 'nitsu-q2',
          prompt: { 'pt-BR': 'Complete: “Ela é muito gentil com as crianças.”', en: 'Fill in: “She is very kind to children.”' },
          japanese: 'かのじょは こども＿＿ とても やさしいです。',
          options: [ja('に たいして'), ja('に ついて'), ja('に よって')],
          answer: 0,
          explanation: 'O alvo da gentileza: に たいして.',
        },
        {
          id: 'nitsu-q3',
          prompt: { 'pt-BR': 'Complete: “O preço muda conforme a estação do ano.”', en: 'Fill in: “The price changes depending on the season.”' },
          japanese: 'きせつ＿＿ ねだんが かわります。',
          options: [ja('に よって'), ja('に ついて'), ja('に よると'), ja('に たいして')],
          answer: 0,
          explanation: '“Conforme”, “depende de”: に よって.',
        },
        {
          id: 'nitsu-q4',
          prompt: { 'pt-BR': 'Complete: “Segundo o noticiário, ontem houve um grande terremoto.”', en: 'Fill in: “According to the news, there was a big earthquake yesterday.”' },
          japanese: 'ニュース＿＿、きのう おおきな じしんが あったそうです。',
          options: [ja('に よると'), ja('に よって'), ja('に ついて'), ja('に たいして')],
          answer: 0,
          explanation: 'A fonte da informação: に よると, com そうです no fim.',
        },
        {
          id: 'nitsu-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'この えは ゆうめいな がかに よって かかれました。',
          options: [
            { 'pt-BR': 'Este quadro foi pintado por um pintor famoso.', en: 'This picture was painted by a famous artist.' },
            { 'pt-BR': 'Este quadro é sobre um pintor famoso.', en: 'This picture is about a famous artist.' },
            { 'pt-BR': 'Segundo um pintor famoso, este quadro é bom.', en: 'According to a famous artist, this picture is good.' },
            { 'pt-BR': 'Este quadro muda conforme o pintor.', en: 'This picture changes depending on the artist.' },
          ],
          answer: 0,
          explanation: 'に よって com a passiva (かかれました): quem fez a ação.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'uchi-ni-aida',
      title: { 'pt-BR': 'うちに e あいだ: enquanto dá, durante', en: 'うちに and あいだ: while you still can, during' },
      summary: {
        'pt-BR': 'Coma enquanto está quente, vamos voltar antes que escureça, li enquanto esperava.',
        en: 'Eat it while it is hot, let’s go back before it gets dark, I read while I waited.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'うちに quer dizer “enquanto ainda dá”: aproveite agora, porque a situação vai mudar. Vem depois de adjetivos (あたたかい うちに, げんきな うちに) e de substantivos com の (こどもの うちに).',
        },
        {
          kind: 'paragraph',
          text: 'Com a forma ない, うちに é “antes que”: くらく ならない うちに, “antes que escureça”. Parece com まえに, mas traz urgência: depois pode ser tarde.',
        },
        {
          kind: 'paragraph',
          text: 'あいだ marca um período. Sozinho, diz que a outra ação dura o período inteiro; com に, diz que ela acontece em algum momento dentro dele.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Exemplo'],
          rows: [
            ['うちに', 'enquanto ainda dá, antes que mude', 'あたたかい うちに たべて'],
            ['ない うちに', 'antes que algo aconteça', 'あめが ふらない うちに かえる'],
            ['あいだ', 'durante o período inteiro', 'まって いる あいだ、ほんを よんで いた'],
            ['あいだに', 'em algum momento do período', 'ねて いる あいだに、じしんが あった'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '温かい うちに 食べて ください。', reading: 'あたたかい うちに たべて ください。', romaji: 'atatakai uchi ni tabete kudasai', translation: { 'pt-BR': 'Coma enquanto está quente.', en: 'Please eat it while it is hot.' } },
            { japanese: '若い うちに、いろいろな 国へ 行って みたいです。', reading: 'わかい うちに、いろいろな くにへ いって みたいです。', romaji: 'wakai uchi ni, iroiro na kuni e itte mitai desu', translation: { 'pt-BR': 'Quero conhecer vários países enquanto sou jovem.', en: 'I want to visit lots of countries while I am young.' } },
            { japanese: '暗く ならない うちに 帰りましょう。', reading: 'くらく ならない うちに かえりましょう。', romaji: 'kuraku naranai uchi ni kaerimashou', translation: { 'pt-BR': 'Vamos voltar antes que escureça.', en: 'Let’s head back before it gets dark.' } },
            { japanese: '電車を 待って いる 間、本を 読んで いました。', reading: 'でんしゃを まって いる あいだ、ほんを よんで いました。', romaji: 'densha o matte iru aida, hon o yonde imashita', translation: { 'pt-BR': 'Enquanto esperava o trem, fiquei lendo um livro.', en: 'I was reading a book the whole time I waited for the train.' } },
            { japanese: '寝て いる 間に、雨が 降った ようです。', reading: 'ねて いる あいだに、あめが ふった ようです。', romaji: 'nete iru aida ni, ame ga futta you desu', translation: { 'pt-BR': 'Parece que choveu enquanto eu dormia.', en: 'It seems it rained while I was asleep.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'あいだ ou あいだに?',
          text: 'Com ずっと, que fala do período inteiro, use あいだ: なつやすみの あいだ、ずっと いえに いました. ✗ なつやすみの あいだに、ずっと いえに いました não combina: あいだに é para algo que acontece num ponto do período.',
        },
      ],
      quiz: [
        {
          id: 'uchi-q1',
          prompt: { 'pt-BR': 'Complete: “Coma enquanto está quente.”', en: 'Fill in: “Eat it while it is hot.”' },
          japanese: 'あたたかい ＿＿ たべて ください。',
          options: [ja('うちに'), ja('まえに'), ja('ながら')],
          answer: 0,
          explanation: 'Enquanto ainda dá, antes que esfrie: うちに.',
        },
        {
          id: 'uchi-q2',
          prompt: { 'pt-BR': 'Complete: “Vamos voltar antes que comece a chover.”', en: 'Fill in: “Let’s go back before it starts to rain.”' },
          japanese: 'あめが ＿＿ うちに かえりましょう。',
          options: [ja('ふらない'), ja('ふる'), ja('ふった'), ja('ふって いる')],
          answer: 0,
          explanation: 'Forma ない + うちに: “antes que”.',
        },
        {
          id: 'uchi-q3',
          prompt: { 'pt-BR': 'Complete: “Fiquei em casa durante as férias inteiras.”', en: 'Fill in: “I stayed at home for the whole holiday.”' },
          japanese: 'やすみの ＿＿、ずっと いえに いました。',
          options: [ja('あいだ'), ja('あいだに'), ja('まえに')],
          answer: 0,
          explanation: 'A ação dura o período inteiro (ずっと): あいだ.',
        },
        {
          id: 'uchi-q4',
          prompt: { 'pt-BR': 'Complete: “Enquanto eu estava fora, alguém entrou no quarto.”', en: 'Fill in: “While I was out, someone came into the room.”' },
          japanese: 'わたしが でかけて いる ＿＿、だれかが へやに はいりました。',
          options: [ja('あいだに'), ja('あいだ'), ja('ながら')],
          answer: 0,
          explanation: 'Algo que aconteceu num ponto do período: あいだに.',
        },
        {
          id: 'uchi-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'わかい うちに、いろいろな ことを やって みたい。',
          options: [
            { 'pt-BR': 'Quero experimentar várias coisas enquanto sou jovem.', en: 'I want to try lots of things while I am young.' },
            { 'pt-BR': 'Quando era jovem, experimentei várias coisas.', en: 'When I was young, I tried lots of things.' },
            { 'pt-BR': 'Quero voltar a ser jovem.', en: 'I want to be young again.' },
            { 'pt-BR': 'Os jovens querem experimentar várias coisas.', en: 'Young people want to try lots of things.' },
          ],
          answer: 0,
          explanation: 'わかい うちに: enquanto ainda é jovem, antes que isso mude.',
        },
      ],
    },
    // ---------------------------------------------------------------- wishes, the causative-passive and keigo
    {
      kind: 'lesson',
      id: 'te-hoshii',
      title: { 'pt-BR': 'てほしい: quero que você faça', en: 'てほしい: wanting someone else to do it' },
      summary: {
        'pt-BR': 'Quero que o Tanaka venha, quero que meu pai pare de fumar, não quero que você conte a ninguém.',
        en: 'I want Tanaka to come, I want my father to quit smoking, I do not want you to tell anyone.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'たい é para o que você mesmo quer fazer. Para querer que outra pessoa faça algo, use a forma て + ほしい. Quem deve fazer vem com に: ちちに たばこを やめて ほしい.',
        },
        {
          kind: 'paragraph',
          text: 'て もらいたい quer dizer o mesmo e soa um pouco mais suave. As duas se conjugam como adjetivos em い: きて ほしかった, “eu queria que você tivesse vindo”.',
        },
        {
          kind: 'paragraph',
          text: 'Para não querer que alguém faça algo, use a forma ない + で ほしい: いわないで ほしい, “não quero que você conte”. Para coisas que não são pessoas, como a chuva, use が: あめが やんで ほしい.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Quem faz', 'Exemplo'],
          rows: [
            ['たい', 'eu', 'わたしは いきたい'],
            ['て ほしい', 'outra pessoa', 'ともだちに きて ほしい'],
            ['て もらいたい', 'outra pessoa (mais suave)', 'ともだちに きて もらいたい'],
            ['ないで ほしい', 'outra pessoa, que não faça', 'だれにも いわないで ほしい'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '明日の パーティーには、田中さんにも 来て ほしいです。', reading: 'あしたの パーティーには、たなかさんにも きて ほしいです。', romaji: 'ashita no paatii ni wa, Tanaka-san ni mo kite hoshii desu', translation: { 'pt-BR': 'Quero que o Tanaka também venha à festa de amanhã.', en: 'I would like Tanaka to come to tomorrow’s party too.' } },
            { japanese: '父に たばこを やめて ほしいです。', reading: 'ちちに たばこを やめて ほしいです。', romaji: 'chichi ni tabako o yamete hoshii desu', translation: { 'pt-BR': 'Quero que meu pai pare de fumar.', en: 'I want my father to quit smoking.' } },
            { japanese: 'この ことは 誰にも 言わないで ほしいんです。', reading: 'この ことは だれにも いわないで ほしいんです。', romaji: 'kono koto wa dare ni mo iwanaide hoshii n desu', translation: { 'pt-BR': 'Não quero que você conte isso a ninguém.', en: 'I would rather you did not tell anyone about this.' } },
            { japanese: '先生に 作文を 直して もらいたいです。', reading: 'せんせいに さくぶんを なおして もらいたいです。', romaji: 'sensei ni sakubun o naoshite moraitai desu', translation: { 'pt-BR': 'Queria que o professor corrigisse minha redação.', en: 'I would like my teacher to correct my essay.' } },
            { japanese: '雨が 早く やんで ほしい。', reading: 'あめが はやく やんで ほしい。', romaji: 'ame ga hayaku yande hoshii', translation: { 'pt-BR': 'Tomara que a chuva pare logo.', en: 'I wish the rain would stop soon.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'たい é só para você',
          text: '✗ ちちに たばこを やめたい está errado: やめたい seria você parando. Para o que outra pessoa deve fazer, use て ほしい. E com professores e chefes, て ほしい pode soar como cobrança; para pedir, prefira て いただけませんか.',
        },
      ],
      quiz: [
        {
          id: 'hoshii-q1',
          prompt: { 'pt-BR': 'Complete: “Quero que você venha amanhã também.”', en: 'Fill in: “I want you to come tomorrow too.”' },
          japanese: 'あしたも ＿＿ ほしいです。',
          options: [ja('きて'), ja('きたい'), ja('くる'), ja('きた')],
          answer: 0,
          explanation: 'Forma て + ほしい: きて ほしいです.',
        },
        {
          id: 'hoshii-q2',
          prompt: { 'pt-BR': 'Complete: “Quero que meu filho estude mais.”', en: 'Fill in: “I want my son to study more.”' },
          japanese: 'むすこ＿＿ もっと べんきょうして ほしいです。',
          options: [ja('に'), ja('を'), ja('で'), ja('と')],
          answer: 0,
          explanation: 'Quem deve fazer a ação vem com に.',
        },
        {
          id: 'hoshii-q3',
          prompt: { 'pt-BR': 'Complete: “Não quero que você chegue atrasado.”', en: 'Fill in: “I do not want you to be late.”' },
          japanese: 'ちこく＿＿ ほしいです。',
          options: [ja('しないで'), ja('しなくて'), ja('しない'), ja('して')],
          answer: 0,
          explanation: 'Forma ない + で ほしい: ちこくしないで ほしいです.',
        },
        {
          id: 'hoshii-q4',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('ちちに たばこを やめたいです。'), ja('ちちに たばこを やめて ほしいです。'), ja('ちちに たばこを やめて もらいたいです。'), ja('わたしは たばこを やめたいです。')],
          answer: 0,
          explanation: 'たい é para você mesmo. Para o seu pai parar, use て ほしい ou て もらいたい.',
        },
        {
          id: 'hoshii-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'はやく なつやすみに なって ほしい。',
          options: [
            { 'pt-BR': 'Quero que as férias de verão cheguem logo.', en: 'I wish the summer holidays would come soon.' },
            { 'pt-BR': 'Quero tirar as férias de verão mais cedo.', en: 'I want to take my summer holiday earlier.' },
            { 'pt-BR': 'As férias de verão chegaram cedo.', en: 'The summer holidays came early.' },
            { 'pt-BR': 'Não quero que as férias de verão acabem.', en: 'I do not want the summer holidays to end.' },
          ],
          answer: 0,
          explanation: 'て ほしい com algo que não é uma pessoa: você quer que aconteça.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'causativa-passiva',
      title: { 'pt-BR': 'A causativa-passiva: ser obrigado a fazer', en: 'The causative-passive: being made to do something' },
      summary: {
        'pt-BR': 'Me fizeram beber, me deixaram esperando uma hora, me obrigaram a dar opinião: o que você fez contra a vontade.',
        en: 'I was made to drink, I was kept waiting an hour, I was made to give my opinion: things you did against your will.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'Junte a causativa (fazer alguém agir) com a passiva (sofrer a ação) e você tem a causativa-passiva: “fui obrigado a”, “me fizeram”. Quem foi obrigado é o sujeito, e quem obrigou vem com に.',
        },
        {
          kind: 'table',
          head: ['', 'Causativa', 'Causativa-passiva'],
          rows: [
            ['grupo 1', 'のむ → のませる', 'のませられる, ou のまされる'],
            ['grupo 2', 'たべる → たべさせる', 'たべさせられる'],
            ['irregulares', 'する → させる · くる → こさせる', 'させられる · こさせられる'],
          ],
        },
        {
          kind: 'paragraph',
          text: 'No grupo 1, a forma longa せられる costuma encolher para される: のまされる, またされる, いわされる. Na conversa, a curta é a mais comum. Nos verbos terminados em す, porém, ela não existe: はなす só faz はなさせられる.',
        },
        {
          kind: 'paragraph',
          text: 'O tom é quase sempre de queixa: você fez algo que não queria.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: '子どもの とき、母に 野菜を 食べさせられました。', reading: 'こどもの とき、ははに やさいを たべさせられました。', romaji: 'kodomo no toki, haha ni yasai o tabesaseraremashita', translation: { 'pt-BR': 'Quando eu era criança, minha mãe me obrigava a comer verduras.', en: 'When I was a child, my mother made me eat vegetables.' } },
            { japanese: '先輩に お酒を 飲まされました。', reading: 'せんぱいに おさけを のまされました。', romaji: 'senpai ni osake o nomasaremashita', translation: { 'pt-BR': 'Um veterano me fez beber.', en: 'A senior colleague made me drink.' } },
            { japanese: '駅で 一時間も 待たされました。', reading: 'えきで いちじかんも またされました。', romaji: 'eki de ichijikan mo matasaremashita', translation: { 'pt-BR': 'Me deixaram esperando uma hora inteira na estação.', en: 'I was kept waiting at the station for a whole hour.' } },
            { japanese: '会議で 急に 意見を 言わされました。', reading: 'かいぎで きゅうに いけんを いわされました。', romaji: 'kaigi de kyuu ni iken o iwasaremashita', translation: { 'pt-BR': 'Na reunião, de repente me fizeram dar minha opinião.', en: 'At the meeting, I was suddenly made to give my opinion.' } },
            { japanese: '毎日 部屋の 掃除を させられます。', reading: 'まいにち へやの そうじを させられます。', romaji: 'mainichi heya no souji o saseraremasu', translation: { 'pt-BR': 'Todo dia me fazem limpar o quarto.', en: 'I am made to clean my room every day.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Três formas parecidas',
          text: 'のまれる é a passiva; のませる, a causativa, “fazer alguém beber”; のまされる, a causativa-passiva, “ser obrigado a beber”. E os verbos em す não encolhem: ✗ はなさされる, o certo é はなさせられる.',
        },
      ],
      quiz: [
        {
          id: 'caupas-q1',
          prompt: { 'pt-BR': 'Qual é a causativa-passiva de たべる?', en: 'What is the causative-passive of たべる?' },
          options: [ja('たべさせられる'), ja('たべさされる'), ja('たべられる'), ja('たべさせる')],
          answer: 0,
          explanation: 'Grupo 2: a causativa たべさせる vai para a passiva: たべさせられる. A forma curta é só do grupo 1.',
        },
        {
          id: 'caupas-q2',
          prompt: { 'pt-BR': 'Qual é a forma curta da causativa-passiva de まつ?', en: 'What is the short causative-passive of まつ?' },
          options: [ja('またされる'), ja('またれる'), ja('まちさせられる'), ja('またせる')],
          answer: 0,
          explanation: 'まつ → またせられる, que encolhe para またされる. またれる é a passiva, e またせる, a causativa.',
        },
        {
          id: 'caupas-q3',
          prompt: { 'pt-BR': 'Qual é a causativa-passiva de はなす?', en: 'What is the causative-passive of はなす?' },
          options: [ja('はなさせられる'), ja('はなさされる'), ja('はなされる'), ja('はなさせる')],
          answer: 0,
          explanation: 'Verbos em す não têm a forma curta: só はなさせられる.',
        },
        {
          id: 'caupas-q4',
          prompt: { 'pt-BR': 'Complete: “Fui obrigado pelo chefe a trabalhar até tarde.”', en: 'Fill in: “My boss made me work late.”' },
          japanese: 'じょうし＿＿ おそくまで はたらかされました。',
          options: [ja('に'), ja('を'), ja('で'), ja('へ')],
          answer: 0,
          explanation: 'Quem obrigou vem com に.',
        },
        {
          id: 'caupas-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'カラオケで うたを うたわされました。',
          options: [
            { 'pt-BR': 'No karaokê, me obrigaram a cantar.', en: 'At karaoke, I was made to sing.' },
            { 'pt-BR': 'No karaokê, deixei os outros cantarem.', en: 'At karaoke, I let the others sing.' },
            { 'pt-BR': 'No karaokê, cantaram uma música para mim.', en: 'At karaoke, someone sang a song for me.' },
            { 'pt-BR': 'No karaokê, eu quis cantar.', en: 'At karaoke, I wanted to sing.' },
          ],
          answer: 0,
          explanation: 'うたわされる é a forma curta de うたわせられる: cantar sem querer.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'keigo-basico',
      title: { 'pt-BR': 'Keigo básico: respeito e modéstia', en: 'Basic keigo: respect and modesty' },
      summary: {
        'pt-BR': 'O professor vem a que horas?, sirva-se, eu me chamo Ana: a linguagem de lojas, do trabalho e da sala de aula.',
        en: 'What time is the teacher coming?, please help yourself, my name is Ana: the language of shops, offices and classrooms.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'Além de です e ます, o japonês tem dois jeitos de mostrar respeito. そんけいご eleva quem faz a ação: o cliente, o professor, o chefe. けんじょうご rebaixa a sua própria ação, por modéstia diante dessas pessoas.',
        },
        {
          kind: 'paragraph',
          text: 'Alguns verbos muito usados têm formas próprias. Primeiro aprenda a reconhecê-las; usar vem com o tempo. Em quatro deles, o る vira い antes de ます: いらっしゃいます, おっしゃいます, なさいます e くださいます.',
        },
        {
          kind: 'table',
          head: ['Verbo comum', 'Respeito (そんけいご)', 'Modéstia (けんじょうご)'],
          rows: [
            ['いく・くる', 'いらっしゃる', 'まいる; うかがう (visitar)'],
            ['いる', 'いらっしゃる', 'おる'],
            ['いう', 'おっしゃる', 'もうす'],
            ['たべる・のむ', 'めしあがる', 'いただく'],
            ['みる', 'ごらんに なる', 'はいけんする'],
            ['する', 'なさる', 'いたす'],
            ['くれる', 'くださる', '—'],
            ['もらう', '—', 'いただく'],
            ['たずねる・きく', '—', 'うかがう'],
          ],
        },
        {
          kind: 'paragraph',
          text: 'Os outros verbos seguem dois moldes, com o verbo na forma ます sem o ます. Respeito: お + verbo + に なる, como おかえりに なる. Modéstia: お + verbo + する, como おもちする, “eu levo para o senhor”. Com muitas palavras de dois kanji, como あんない (案内), entra ご no lugar de お: ごあんないします, “eu acompanho o senhor”.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: '先生は 何時ごろ いらっしゃいますか。', reading: 'せんせいは なんじごろ いらっしゃいますか。', romaji: 'sensei wa nanji goro irasshaimasu ka', translation: { 'pt-BR': 'Por volta de que horas o professor vem?', en: 'About what time will the teacher come?' } },
            { japanese: 'お客様は もう お帰りに なりました。', reading: 'おきゃくさまは もう おかえりに なりました。', romaji: 'okyakusama wa mou okaeri ni narimashita', translation: { 'pt-BR': 'O cliente já foi embora.', en: 'The customer has already left.' } },
            { japanese: 'どうぞ 召し上がって ください。', reading: 'どうぞ めしあがって ください。', romaji: 'douzo meshiagatte kudasai', translation: { 'pt-BR': 'Sirva-se, por favor.', en: 'Please help yourself.' } },
            { japanese: 'はじめまして。アナと 申します。', reading: 'はじめまして。アナと もうします。', romaji: 'hajimemashite. Ana to moushimasu', translation: { 'pt-BR': 'Muito prazer. Eu me chamo Ana.', en: 'Nice to meet you. My name is Ana.' } },
            { japanese: '明日 三時に 伺います。', reading: 'あした さんじに うかがいます。', romaji: 'ashita sanji ni ukagaimasu', translation: { 'pt-BR': 'Amanhã, às três, eu vou até aí.', en: 'I will come by tomorrow at three.' } },
            { japanese: 'お荷物を お持ちします。', reading: 'おにもつを おもちします。', romaji: 'onimotsu o omochi shimasu', translation: { 'pt-BR': 'Eu levo a sua bagagem.', en: 'Let me carry your bags.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Nunca para você mesmo',
          text: 'そんけいご é só para os outros: ✗ わたしは あした いらっしゃいます. Para você, use けんじょうご: あした まいります. E ao falar da sua família ou da sua empresa com alguém de fora, eles ficam do seu lado, o da modéstia.',
        },
      ],
      quiz: [
        {
          id: 'keigo-q1',
          prompt: { 'pt-BR': 'Qual é a forma de respeito (そんけいご) de いう?', en: 'What is the honorific (そんけいご) form of いう?' },
          options: [ja('おっしゃる'), ja('もうす'), ja('いたす'), ja('めしあがる')],
          answer: 0,
          explanation: 'おっしゃる eleva quem fala. もうす é a forma de modéstia, para você.',
        },
        {
          id: 'keigo-q2',
          prompt: { 'pt-BR': 'Qual é a forma de modéstia (けんじょうご) de みる?', en: 'What is the humble (けんじょうご) form of みる?' },
          options: [ja('はいけんする'), ja('ごらんに なる'), ja('めしあがる'), ja('なさる')],
          answer: 0,
          explanation: 'はいけんする é para o que você vê. ごらんに なる é a forma de respeito, para o outro.',
        },
        {
          id: 'keigo-q3',
          prompt: { 'pt-BR': 'Complete: “(Para um cliente) Sirva-se, por favor.”', en: 'Fill in: “(To a customer) Please help yourself.”' },
          japanese: 'どうぞ ＿＿ ください。',
          options: [ja('めしあがって'), ja('いただいて'), ja('まいって'), ja('もうして')],
          answer: 0,
          explanation: 'Quem come é o cliente: respeito, めしあがる. いただく é modéstia, só para você.',
        },
        {
          id: 'keigo-q4',
          prompt: { 'pt-BR': 'Complete: “(Ao se apresentar) Eu me chamo Tanaka.”', en: 'Fill in: “(Introducing yourself) My name is Tanaka.”' },
          japanese: 'たなかと ＿＿。',
          options: [ja('もうします'), ja('おっしゃいます'), ja('いらっしゃいます'), ja('なさいます')],
          answer: 0,
          explanation: 'Para você mesmo, a forma de modéstia de いう: もうします.',
        },
        {
          id: 'keigo-q5',
          prompt: { 'pt-BR': 'Qual frase não soa natural?', en: 'Which sentence does not sound natural?' },
          options: [ja('わたしは あした そちらに いらっしゃいます。'), ja('せんせいは あした いらっしゃいます。'), ja('わたしは あした そちらに うかがいます。'), ja('おにもつを おもちします。')],
          answer: 0,
          explanation: 'いらっしゃる eleva quem faz a ação, então não serve para você. Diga うかがいます ou まいります.',
        },
      ],
    },
    // ---------------------------------------------------------------- concession, degree and substitution
    {
      kind: 'lesson',
      id: 'temo-tatoe',
      title: { 'pt-BR': 'ても: mesmo que, por mais que', en: 'ても: even if, no matter how' },
      summary: {
        'pt-BR': 'Mesmo que chova, o jogo acontece; por mais que eu treine, não melhoro; pergunte a quem for, a resposta é a mesma.',
        en: 'Even if it rains, the game goes ahead; however much I practise, I do not improve; whoever you ask, the answer is the same.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'A forma て + も quer dizer “mesmo que”: o resultado não muda. Com adjetivos em な e substantivos, fica でも.',
        },
        {
          kind: 'table',
          head: ['', 'Como formar', 'Exemplos'],
          rows: [
            ['verbo', 'forma て + も', 'いく → いっても · よむ → よんでも'],
            ['adjetivo em い', 'い vira くても', 'たかい → たかくても · いい → よくても'],
            ['adjetivo em な, substantivo', '+ でも', 'ひまでも · あめでも'],
            ['negativa', 'ない vira なくても', 'いかない → いかなくても'],
          ],
        },
        {
          kind: 'paragraph',
          text: 'たとえ, no começo da frase, reforça que é uma hipótese: “mesmo que, por acaso”. いくら reforça a quantidade ou o esforço: “por mais que”.',
        },
        {
          kind: 'paragraph',
          text: 'Com uma palavra interrogativa, ても quer dizer “não importa”: なにを しても (faça o que fizer), だれに きいても (pergunte a quem for), いつ いっても (vá quando for).',
        },
        {
          kind: 'examples',
          items: [
            { japanese: '雨が 降っても、試合は 行われます。', reading: 'あめが ふっても、しあいは おこなわれます。', romaji: 'ame ga futte mo, shiai wa okonawaremasu', translation: { 'pt-BR': 'Mesmo que chova, o jogo vai acontecer.', en: 'The game will go ahead even if it rains.' } },
            { japanese: 'たとえ 親に 反対されても、留学する つもりです。', reading: 'たとえ おやに はんたいされても、りゅうがくする つもりです。', romaji: 'tatoe oya ni hantai sarete mo, ryuugaku suru tsumori desu', translation: { 'pt-BR': 'Mesmo que meus pais sejam contra, pretendo estudar no exterior.', en: 'Even if my parents are against it, I intend to study abroad.' } },
            { japanese: 'いくら 練習しても、上手に なりません。', reading: 'いくら れんしゅうしても、じょうずに なりません。', romaji: 'ikura renshuu shite mo, jouzu ni narimasen', translation: { 'pt-BR': 'Por mais que eu treine, não melhoro.', en: 'No matter how much I practise, I do not get any better.' } },
            { japanese: 'この 店は 何を 食べても おいしいです。', reading: 'この みせは なにを たべても おいしいです。', romaji: 'kono mise wa nani o tabete mo oishii desu', translation: { 'pt-BR': 'Neste restaurante, tudo o que você come é gostoso.', en: 'Everything you eat at this restaurant is good.' } },
            { japanese: '誰に 聞いても、答えは 同じでした。', reading: 'だれに きいても、こたえは おなじでした。', romaji: 'dare ni kiite mo, kotae wa onaji deshita', translation: { 'pt-BR': 'Não importava a quem eu perguntasse, a resposta era a mesma.', en: 'No matter who I asked, the answer was the same.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'たとえ não combina com たら',
          text: 'Com たとえ, e com いくら no sentido de “por mais que”, a condição termina em ても: ✗ たとえ あめが ふったら、いきます. O certo é たとえ あめが ふっても、いきます.',
        },
      ],
      quiz: [
        {
          id: 'temo-q1',
          prompt: { 'pt-BR': 'Complete: “Mesmo que chova amanhã, eu vou.”', en: 'Fill in: “Even if it rains tomorrow, I will go.”' },
          japanese: 'あした あめが ＿＿、いきます。',
          options: [ja('ふっても'), ja('ふったら'), ja('ふれば')],
          answer: 0,
          explanation: '“Mesmo que”: forma て + も. ふったら e ふれば seriam “se chover”.',
        },
        {
          id: 'temo-q2',
          prompt: { 'pt-BR': 'Complete: “Por mais caro que seja, vou comprar.”', en: 'Fill in: “However expensive it is, I will buy it.”' },
          japanese: 'いくら ＿＿、かいます。',
          options: [ja('たかくても'), ja('たかいても'), ja('たかでも'), ja('たかかったら')],
          answer: 0,
          explanation: 'Adjetivo em い: o い vira くても.',
        },
        {
          id: 'temo-q3',
          prompt: { 'pt-BR': 'Complete: “Mesmo sendo domingo, a loja está aberta.”', en: 'Fill in: “Even though it is Sunday, the shop is open.”' },
          japanese: 'にちようび＿＿、みせは あいて います。',
          options: [ja('でも'), ja('ても'), ja('だっても'), ja('なのでも')],
          answer: 0,
          explanation: 'Substantivo + でも.',
        },
        {
          id: 'temo-q4',
          prompt: { 'pt-BR': 'Complete: “Ele não fica bravo, não importa o que façam.”', en: 'Fill in: “He does not get angry, whatever people do.”' },
          japanese: 'かれは ＿＿ おこりません。',
          options: [ja('なにを しても'), ja('なにを したら'), ja('なにも しても')],
          answer: 0,
          explanation: 'Palavra interrogativa + ても: なにを しても, “faça o que fizer”.',
        },
        {
          id: 'temo-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'たとえ はんたいされても、わたしは やめません。',
          options: [
            { 'pt-BR': 'Mesmo que sejam contra, eu não vou desistir.', en: 'Even if people oppose me, I will not give up.' },
            { 'pt-BR': 'Se forem contra, eu desisto.', en: 'If people oppose me, I will give up.' },
            { 'pt-BR': 'Como foram contra, desisti.', en: 'Since people opposed me, I gave up.' },
            { 'pt-BR': 'Ninguém foi contra, então continuei.', en: 'Nobody opposed me, so I carried on.' },
          ],
          answer: 0,
          explanation: 'たとえ…ても: mesmo nessa hipótese, o resultado não muda.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'ba-hodo',
      title: { 'pt-BR': 'ば〜ほど, ほど e くらい: quanto mais, a ponto de', en: 'ば〜ほど, ほど and くらい: the more…, so much that' },
      summary: {
        'pt-BR': 'Quanto mais estudo, mais interessante fica; estou tão cansado que não consigo andar; não está tão quente quanto no ano passado.',
        en: 'The more I study, the more interesting it gets; I am so tired I cannot walk; it is not as hot as last year.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'Para “quanto mais…, mais…”, repita a palavra: primeiro com ば, depois na forma do dicionário + ほど. よめば よむほど, “quanto mais leio”. Com adjetivos em い: やすければ やすいほど. Com adjetivos em な: しずかなら しずかなほど.',
        },
        {
          kind: 'paragraph',
          text: 'ほど sozinho mede o grau: “tanto que”, “a ponto de”. くらい (ou ぐらい) faz o mesmo e é muito comum na conversa: なきたいくらい うれしい, “tão feliz que dá vontade de chorar”.',
        },
        {
          kind: 'paragraph',
          text: 'Com negativa, ほど compara: A は B ほど 〜ない, “A não é tão… quanto B”.',
        },
        {
          kind: 'table',
          head: ['Molde', 'Sentido', 'Exemplo'],
          rows: [
            ['〜ば 〜ほど', 'quanto mais…, mais…', 'れんしゅうすれば するほど じょうずに なる'],
            ['〜ほど, 〜くらい', 'tanto que, a ponto de', 'なきたいほど うれしい'],
            ['A は B ほど 〜ない', 'A não é tão… quanto B', 'きょうは きのうほど さむく ない'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '日本語は 勉強すれば するほど おもしろく なります。', reading: 'にほんごは べんきょうすれば するほど おもしろく なります。', romaji: 'nihongo wa benkyou sureba suru hodo omoshiroku narimasu', translation: { 'pt-BR': 'Quanto mais estudo japonês, mais interessante ele fica.', en: 'The more I study Japanese, the more interesting it gets.' } },
            { japanese: '野菜は 新しければ 新しいほど おいしいです。', reading: 'やさいは あたらしければ あたらしいほど おいしいです。', romaji: 'yasai wa atarashikereba atarashii hodo oishii desu', translation: { 'pt-BR': 'Quanto mais fresca a verdura, mais gostosa.', en: 'The fresher vegetables are, the better they taste.' } },
            { japanese: '疲れて、もう 一歩も 歩けないほどです。', reading: 'つかれて、もう いっぽも あるけないほどです。', romaji: 'tsukarete, mou ippo mo arukenai hodo desu', translation: { 'pt-BR': 'Estou tão cansado que não consigo dar nem mais um passo.', en: 'I am so tired I cannot take another step.' } },
            { japanese: '泣きたいくらい うれしかったです。', reading: 'なきたいくらい うれしかったです。', romaji: 'nakitai kurai ureshikatta desu', translation: { 'pt-BR': 'Fiquei tão feliz que tive vontade de chorar.', en: 'I was so happy I could have cried.' } },
            { japanese: '今年の 夏は 去年ほど 暑く ないです。', reading: 'ことしの なつは きょねんほど あつく ないです。', romaji: 'kotoshi no natsu wa kyonen hodo atsuku nai desu', translation: { 'pt-BR': 'Este verão não está tão quente quanto o do ano passado.', en: 'This summer is not as hot as last year’s.' } },
            { japanese: '漢字は 思ったほど 難しく ありませんでした。', reading: 'かんじは おもったほど むずかしく ありませんでした。', romaji: 'kanji wa omotta hodo muzukashiku arimasen deshita', translation: { 'pt-BR': 'Os kanji não foram tão difíceis quanto eu pensava.', en: 'Kanji was not as hard as I thought.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Para comparar, ほど pede negativa',
          text: 'きょうは きのうほど さむく ない está certo. Na afirmativa, use より: きょうは きのうより さむい. ✗ きょうは きのうほど さむいです.',
        },
      ],
      quiz: [
        {
          id: 'hodo-q1',
          prompt: { 'pt-BR': 'Complete: “Quanto mais leio, melhor entendo.”', en: 'Fill in: “The more I read, the better I understand.”' },
          japanese: 'よめば ＿＿ よく わかります。',
          options: [ja('よむほど'), ja('よんだほど'), ja('よめるほど'), ja('よまないほど')],
          answer: 0,
          explanation: 'Primeiro com ば, depois o mesmo verbo na forma do dicionário + ほど.',
        },
        {
          id: 'hodo-q2',
          prompt: { 'pt-BR': 'Complete: “Quanto mais barato, melhor.”', en: 'Fill in: “The cheaper, the better.”' },
          japanese: 'やすければ ＿＿ いいです。',
          options: [ja('やすいほど'), ja('やすければほど'), ja('やすくほど'), ja('やすかったほど')],
          answer: 0,
          explanation: 'Adjetivo em い: やすければ やすいほど.',
        },
        {
          id: 'hodo-q3',
          prompt: { 'pt-BR': 'Complete: “Hoje não está tão frio quanto ontem.”', en: 'Fill in: “Today is not as cold as yesterday.”' },
          japanese: 'きょうは きのう＿＿ さむく ないです。',
          options: [ja('ほど'), ja('ばかり'), ja('しか')],
          answer: 0,
          explanation: 'A は B ほど 〜ない: “A não é tão… quanto B”.',
        },
        {
          id: 'hodo-q4',
          prompt: { 'pt-BR': 'Complete: “Eu estava tão cansado que nem consegui jantar.”', en: 'Fill in: “I was so tired I could not even eat dinner.”' },
          japanese: 'つかれて、ばんごはんも たべられない＿＿でした。',
          options: [ja('ほど'), ja('ばかり'), ja('ながら')],
          answer: 0,
          explanation: 'ほど mede o grau: cansado “a ponto de” não conseguir jantar. くらい também serviria.',
        },
        {
          id: 'hodo-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'かんじは おもったほど むずかしく なかった。',
          options: [
            { 'pt-BR': 'O kanji não foi tão difícil quanto eu pensava.', en: 'Kanji was not as hard as I thought.' },
            { 'pt-BR': 'O kanji foi mais difícil do que eu pensava.', en: 'Kanji was harder than I thought.' },
            { 'pt-BR': 'O kanji foi tão difícil quanto eu pensava.', en: 'Kanji was as hard as I thought.' },
            { 'pt-BR': 'Pensei muito, e o kanji ficou fácil.', en: 'I thought hard, and kanji became easy.' },
          ],
          answer: 0,
          explanation: 'ほど com negativa: “não tão… quanto”.',
        },
      ],
    },
    {
      kind: 'lesson',
      id: 'kawari-ni-kekka',
      title: { 'pt-BR': 'かわりに e けっか: em vez de, como resultado', en: 'かわりに and けっか: instead of, as a result' },
      summary: {
        'pt-BR': 'Fui no lugar do meu pai; ensino português e, em troca, aprendo japonês; depois de pensar bem, decidi.',
        en: 'I went in my father’s place; I teach Portuguese and learn Japanese in exchange; after thinking it over, I decided.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'かわりに quer dizer “no lugar de”, “em vez de”. Com substantivo, use の かわりに: ちちの かわりに. Com verbo, a forma do dicionário: でんしゃに のる かわりに、あるいた.',
        },
        {
          kind: 'paragraph',
          text: 'Também pode ser “em troca”: uma coisa compensa a outra. ポルトガルごを おしえる かわりに、にほんごを おしえて もらう.',
        },
        {
          kind: 'paragraph',
          text: 'けっか é “resultado”. た けっか liga uma ação ao que ela produziu: “depois de…, o resultado foi”. その けっか, no começo da frase, retoma o que veio antes: “como resultado”.',
        },
        {
          kind: 'table',
          head: ['Forma', 'Sentido', 'Exemplo'],
          rows: [
            ['の かわりに', 'no lugar de (alguém, algo)', 'ちちの かわりに いく'],
            ['る かわりに', 'em vez de fazer', 'でんしゃに のる かわりに あるく'],
            ['かわりに (troca)', 'em troca de', 'おしえる かわりに おしえて もらう'],
            ['た けっか', 'depois de fazer, o resultado foi', 'かんがえた けっか、やめた'],
            ['その けっか', 'como resultado (no começo da frase)', 'その けっか、…'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: '父の 代わりに、私が 会議に 出ました。', reading: 'ちちの かわりに、わたしが かいぎに でました。', romaji: 'chichi no kawari ni, watashi ga kaigi ni demashita', translation: { 'pt-BR': 'Fui à reunião no lugar do meu pai.', en: 'I attended the meeting in my father’s place.' } },
            { japanese: 'エレベーターに 乗る 代わりに、階段を 使って います。', reading: 'エレベーターに のる かわりに、かいだんを つかって います。', romaji: 'erebeetaa ni noru kawari ni, kaidan o tsukatte imasu', translation: { 'pt-BR': 'Em vez de pegar o elevador, uso a escada.', en: 'Instead of taking the lift, I use the stairs.' } },
            { japanese: '友だちに ポルトガル語を 教える 代わりに、日本語を 教えて もらって います。', reading: 'ともだちに ポルトガルごを おしえる かわりに、にほんごを おしえて もらって います。', romaji: 'tomodachi ni porutogarugo o oshieru kawari ni, nihongo o oshiete moratte imasu', translation: { 'pt-BR': 'Ensino português a um amigo e, em troca, ele me ensina japonês.', en: 'I teach a friend Portuguese, and in exchange he teaches me Japanese.' } },
            { japanese: 'よく 考えた 結果、会社を 辞める ことに しました。', reading: 'よく かんがえた けっか、かいしゃを やめる ことに しました。', romaji: 'yoku kangaeta kekka, kaisha o yameru koto ni shimashita', translation: { 'pt-BR': 'Depois de pensar bem, decidi sair da empresa.', en: 'After thinking it over carefully, I decided to quit my job.' } },
            { japanese: '毎日 練習しました。その 結果、試合に 勝てました。', reading: 'まいにち れんしゅうしました。その けっか、しあいに かてました。', romaji: 'mainichi renshuu shimashita. sono kekka, shiai ni katemashita', translation: { 'pt-BR': 'Treinei todos os dias. Como resultado, consegui ganhar o jogo.', en: 'I practised every day. As a result, I was able to win the match.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'けっか pede passado',
          text: 'O resultado vem depois da ação, então o verbo antes de けっか fica no passado: しらべた けっか, nunca ✗ しらべる けっか. Com substantivo, use の: しけんの けっか.',
        },
      ],
      quiz: [
        {
          id: 'kawari-q1',
          prompt: { 'pt-BR': 'Complete: “Fui à reunião no lugar do chefe.”', en: 'Fill in: “I went to the meeting in my boss’s place.”' },
          japanese: 'じょうしの ＿＿、かいぎに でました。',
          options: [ja('かわりに'), ja('おかげで'), ja('あいだに')],
          answer: 0,
          explanation: '“No lugar de”: の かわりに.',
        },
        {
          id: 'kawari-q2',
          prompt: { 'pt-BR': 'Complete: “Hoje vou de bicicleta em vez de pegar o ônibus.”', en: 'Fill in: “Today I will cycle instead of taking the bus.”' },
          japanese: 'きょうは バスに のる ＿＿、じてんしゃで いきます。',
          options: [ja('かわりに'), ja('うちに'), ja('ところ')],
          answer: 0,
          explanation: 'Verbo na forma do dicionário + かわりに: “em vez de”.',
        },
        {
          id: 'kawari-q3',
          prompt: { 'pt-BR': 'Complete: “Pensei bem e, como resultado, decidi não ir.”', en: 'Fill in: “I thought it over and, as a result, decided not to go.”' },
          japanese: 'よく かんがえた ＿＿、いかない ことに しました。',
          options: [ja('けっか'), ja('かわりに'), ja('うちに')],
          answer: 0,
          explanation: 'た けっか: depois de pensar, o resultado foi a decisão.',
        },
        {
          id: 'kawari-q4',
          prompt: { 'pt-BR': 'Complete: “Depois de pesquisar, descobri a causa.”', en: 'Fill in: “After looking into it, I found the cause.”' },
          japanese: '＿＿ けっか、げんいんが わかりました。',
          options: [ja('しらべた'), ja('しらべる'), ja('しらべて'), ja('しらべない')],
          answer: 0,
          explanation: 'Antes de けっか, o verbo fica no passado.',
        },
        {
          id: 'kawari-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'ちちの かわりに、わたしが りょうりを つくりました。',
          options: [
            { 'pt-BR': 'Fiz a comida no lugar do meu pai.', en: 'I cooked in my father’s place.' },
            { 'pt-BR': 'Cozinhei para o meu pai.', en: 'I cooked for my father.' },
            { 'pt-BR': 'Meu pai cozinhou no meu lugar.', en: 'My father cooked in my place.' },
            { 'pt-BR': 'Cozinhei junto com o meu pai.', en: 'I cooked together with my father.' },
          ],
          answer: 0,
          explanation: 'ちちの かわりに: no lugar do pai, quem cozinhou fui eu.',
        },
      ],
    },
  ],
};
