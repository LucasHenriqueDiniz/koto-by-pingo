import type { Exam } from '../types/exams';

/**
 * Two short practice exams, written for the Koto and inspired by the JLPT's format. They are not
 * official: the JLPT is run by the Japan Foundation and JEES, and it has a listening section these
 * do not. Question ids are stable; saved attempts refer to them.
 */
export const mockExams: Exam[] = [
  {
    id: 'exam-n5-mini',
    slug: 'jlpt-n5-mini',
    title: 'Mini simulado N5',
    level: 'N5',
    description:
      'Dezesseis questões de vocabulário, kana e kanji, gramática e leitura no nível N5, inspiradas no formato do JLPT. Para quem já leu o hiragana e quer medir o básico.',
    estimatedMinutes: 15,
    sections: [
      {
        id: 'n5-vocab',
        title: 'Vocabulário',
        type: 'vocabulary',
        timeLimitMinutes: 4,
        questions: [
          {
            id: 'n5-q1',
            type: 'vocabulary',
            prompt: 'Qual é o significado de 水 (みず)?',
            japaneseText: '水',
            reading: 'みず',
            options: [
              { id: 'a', text: 'fogo' },
              { id: 'b', text: 'água' },
              { id: 'c', text: 'terra' },
              { id: 'd', text: 'vento' },
            ],
            correctOptionId: 'b',
            explanation: '水 (みず, mizu) significa "água". É um kanji fundamental do N5.',
            tags: ['kanji', 'vocabulário', 'n5'],
            difficulty: 1,
          },
          {
            id: 'n5-q3',
            type: 'vocabulary',
            prompt: 'O que significa "ありがとう"?',
            japaneseText: 'ありがとう',
            options: [
              { id: 'a', text: 'olá' },
              { id: 'b', text: 'tchau' },
              { id: 'c', text: 'obrigado' },
              { id: 'd', text: 'com licença' },
            ],
            correctOptionId: 'c',
            explanation: 'ありがとう (arigatou) é a forma casual de "obrigado" em japonês.',
            tags: ['saudações', 'n5'],
            difficulty: 1,
          },
          {
            id: 'n5-q4',
            type: 'vocabulary',
            prompt: 'Qual é o significado de 学校 (がっこう)?',
            japaneseText: '学校',
            reading: 'がっこう',
            options: [
              { id: 'a', text: 'biblioteca' },
              { id: 'b', text: 'hospital' },
              { id: 'c', text: 'escola' },
              { id: 'd', text: 'estação' },
            ],
            correctOptionId: 'c',
            explanation: '学校 (がっこう, gakkou) significa "escola". 学 significa aprendizado e 校 significa estabelecimento.',
            tags: ['kanji', 'lugares', 'n5'],
            difficulty: 2,
          },
          {
            id: 'n5-q5',
            type: 'vocabulary',
            prompt: 'Qual palavra significa "amanhã"?',
            options: [
              { id: 'a', text: '昨日 (きのう)' },
              { id: 'b', text: '今日 (きょう)' },
              { id: 'c', text: '明日 (あした)' },
              { id: 'd', text: '今 (いま)' },
            ],
            correctOptionId: 'c',
            explanation: '明日 (あした, ashita) significa "amanhã". 昨日 é ontem e 今日 é hoje.',
            tags: ['tempo', 'n5'],
            difficulty: 2,
          },
          {
            id: 'n5-q8',
            type: 'vocabulary',
            prompt: 'Falando de preço, qual é o oposto de たかい (caro)?',
            japaneseText: 'たかい',
            options: [
              { id: 'a', text: 'ひくい' },
              { id: 'b', text: 'やすい' },
              { id: 'c', text: 'おおきい' },
              { id: 'd', text: 'ながい' },
            ],
            correctOptionId: 'b',
            explanation:
              'たかい (takai) quer dizer tanto "caro" quanto "alto". Para preço, o oposto é やすい (yasui, barato); para altura, é ひくい (hikui, baixo). おおきい é "grande" e ながい é "comprido".',
            tags: ['adjetivos', 'n5'],
            difficulty: 2,
          },
          {
            id: 'n5-q9',
            type: 'vocabulary',
            prompt: 'Qual verbo completa a frase? (Todas as manhãs eu ___ café.)',
            japaneseText: 'まいあさ コーヒーを ＿＿。',
            options: [
              { id: 'a', text: 'たべます' },
              { id: 'b', text: 'よみます' },
              { id: 'c', text: 'のみます' },
              { id: 'd', text: 'ききます' },
            ],
            correctOptionId: 'c',
            explanation:
              'のみます (nomimasu) é "beber". たべます é "comer", よみます é "ler" e ききます é "ouvir". Repare que コーヒー tem a vogal longa marcada por ー: koohii.',
            tags: ['verbos', 'n5'],
            difficulty: 1,
          },
        ],
      },
      {
        id: 'n5-script',
        title: 'Kana e kanji',
        type: 'vocabulary',
        timeLimitMinutes: 4,
        questions: [
          {
            id: 'n5-q2',
            type: 'vocabulary',
            prompt: 'Qual kana representa o som "shi"?',
            options: [
              { id: 'a', text: 'す' },
              { id: 'b', text: 'さ' },
              { id: 'c', text: 'し' },
              { id: 'd', text: 'せ' },
            ],
            correctOptionId: 'c',
            explanation: 'し (shi) é o hiragana da fileira SA para o som "shi".',
            tags: ['hiragana', 'kana', 'n5'],
            difficulty: 1,
          },
          {
            id: 'n5-q7',
            type: 'reading',
            prompt: 'Qual katakana representa o som "tsu"?',
            options: [
              { id: 'a', text: 'テ' },
              { id: 'b', text: 'ツ' },
              { id: 'c', text: 'ト' },
              { id: 'd', text: 'タ' },
            ],
            correctOptionId: 'b',
            explanation: 'ツ (tsu) é o katakana correspondente ao hiragana つ. Cuidado para não confundir com シ (shi): em ツ os traços curtos descem de cima; em シ, sobem pela esquerda.',
            tags: ['katakana', 'kana', 'n5'],
            difficulty: 2,
          },
          {
            id: 'n5-q6',
            type: 'reading',
            prompt: 'Como se lê o número 三?',
            japaneseText: '三',
            options: [
              { id: 'a', text: 'ichi' },
              { id: 'b', text: 'ni' },
              { id: 'c', text: 'san' },
              { id: 'd', text: 'shi' },
            ],
            correctOptionId: 'c',
            explanation: '三 (さん, san) é o kanji para o número três.',
            tags: ['números', 'kanji', 'n5'],
            difficulty: 1,
          },
          {
            id: 'n5-q10',
            type: 'reading',
            prompt: 'Como se lê 先生 (professor)?',
            japaneseText: '先生',
            options: [
              { id: 'a', text: 'せんせ' },
              { id: 'b', text: 'せんせい' },
              { id: 'c', text: 'せいせん' },
              { id: 'd', text: 'さきせい' },
            ],
            correctOptionId: 'b',
            explanation:
              '先生 se escreve せんせい (sensei). O い depois de せ alonga a vogal, e na fala soa quase como "sensee". Sem o い, a palavra fica errada.',
            tags: ['kanji', 'vogais longas', 'n5'],
            difficulty: 2,
          },
          {
            id: 'n5-q11',
            type: 'reading',
            prompt: 'Qual destas palavras significa "selo (de carta)"?',
            options: [
              { id: 'a', text: 'きて' },
              { id: 'b', text: 'きいて' },
              { id: 'c', text: 'きって' },
              { id: 'd', text: 'きた' },
            ],
            correctOptionId: 'c',
            explanation:
              'きって (kitte) é "selo". O っ pequeno não tem som próprio: ele segura a consoante seguinte por uma batida. きて (kite) é "venha", きいて (kiite) é "ouça" e きた (kita) é "norte" ou "veio".',
            tags: ['hiragana', 'っ pequeno', 'n5'],
            difficulty: 3,
          },
        ],
      },
      {
        id: 'n5-grammar',
        title: 'Gramática',
        type: 'grammar',
        timeLimitMinutes: 3,
        questions: [
          {
            id: 'n5-q12',
            type: 'grammar',
            prompt: 'Qual partícula completa a frase? (Eu sou estudante.)',
            japaneseText: 'わたし＿ がくせいです。',
            options: [
              { id: 'a', text: 'は' },
              { id: 'b', text: 'を' },
              { id: 'c', text: 'に' },
              { id: 'd', text: 'で' },
            ],
            correctOptionId: 'a',
            explanation:
              'は marca o tópico da frase: "quanto a mim, sou estudante". Como partícula, は se lê "wa", não "ha". を marca o objeto direto, に o destino ou o horário, e で o lugar de uma ação.',
            tags: ['partículas', 'n5'],
            difficulty: 1,
          },
          {
            id: 'n5-q13',
            type: 'grammar',
            prompt: 'Qual partícula completa a frase? (Como pão todos os dias.)',
            japaneseText: 'まいにち パン＿ たべます。',
            options: [
              { id: 'a', text: 'が' },
              { id: 'b', text: 'を' },
              { id: 'c', text: 'へ' },
              { id: 'd', text: 'に' },
            ],
            correctOptionId: 'b',
            explanation:
              'を (lida "o") marca o objeto direto: o que se come é パン. Aliás, パン veio do português "pão", trazido por comerciantes portugueses no século XVI.',
            tags: ['partículas', 'n5'],
            difficulty: 1,
          },
          {
            id: 'n5-q14',
            type: 'grammar',
            prompt: 'Qual forma do verbo completa a frase? (Ontem eu vi um filme.)',
            japaneseText: 'きのう えいがを ＿＿。',
            options: [
              { id: 'a', text: 'みます' },
              { id: 'b', text: 'みません' },
              { id: 'c', text: 'みました' },
              { id: 'd', text: 'みましょう' },
            ],
            correctOptionId: 'c',
            explanation:
              'きのう (ontem) pede o passado: みました (mimashita, "vi"). みます é presente ou futuro, みません é a negativa e みましょう é "vamos ver".',
            tags: ['verbos', 'passado', 'n5'],
            difficulty: 2,
          },
        ],
      },
      {
        id: 'n5-text',
        title: 'Leitura',
        type: 'reading',
        timeLimitMinutes: 4,
        questions: [
          {
            id: 'n5-q15',
            type: 'reading',
            prompt: 'Leia o texto. De onde a Maria vem?',
            japaneseText:
              'わたしは マリアです。ブラジルの サンパウロから きました。いま、とうきょうで にほんごを べんきょうして います。まいにち でんしゃで がっこうへ いきます。',
            options: [
              { id: 'a', text: 'De Tóquio' },
              { id: 'b', text: 'De São Paulo, no Brasil' },
              { id: 'c', text: 'De Portugal' },
              { id: 'd', text: 'De uma cidade do Japão' },
            ],
            correctOptionId: 'b',
            explanation:
              '"ブラジルの サンパウロから きました" quer dizer "vim de São Paulo, no Brasil". から marca o ponto de origem. とうきょう é onde ela estuda agora.',
            tags: ['leitura', 'partículas', 'n5'],
            difficulty: 2,
          },
          {
            id: 'n5-q16',
            type: 'reading',
            prompt: 'Leia o texto. Como a Maria vai para a escola todos os dias?',
            japaneseText:
              'わたしは マリアです。ブラジルの サンパウロから きました。いま、とうきょうで にほんごを べんきょうして います。まいにち でんしゃで がっこうへ いきます。',
            options: [
              { id: 'a', text: 'De ônibus' },
              { id: 'b', text: 'A pé' },
              { id: 'c', text: 'De trem' },
              { id: 'd', text: 'De bicicleta' },
            ],
            correctOptionId: 'c',
            explanation:
              '"でんしゃで" é "de trem": で marca o meio de transporte. Ônibus seria バス, a pé seria あるいて e bicicleta, じてんしゃ.',
            tags: ['leitura', 'partículas', 'n5'],
            difficulty: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'exam-n4-mini',
    slug: 'jlpt-n4-mini',
    title: 'Mini simulado N4',
    level: 'N4',
    description:
      'Dezesseis questões de vocabulário, kanji, gramática e leitura no nível N4, inspiradas no formato do JLPT. Para quem já domina o N5 e quer testar o passo seguinte.',
    estimatedMinutes: 20,
    sections: [
      {
        id: 'n4-vocab',
        title: 'Vocabulário',
        type: 'vocabulary',
        timeLimitMinutes: 5,
        questions: [
          {
            id: 'n4-q1',
            type: 'vocabulary',
            prompt: 'Qual é o significado de 電話 (でんわ)?',
            japaneseText: '電話',
            reading: 'でんわ',
            options: [
              { id: 'a', text: 'televisão' },
              { id: 'b', text: 'rádio' },
              { id: 'c', text: 'telefone' },
              { id: 'd', text: 'computador' },
            ],
            correctOptionId: 'c',
            explanation: '電話 (でんわ, denwa) significa "telefone". 電 é eletricidade e 話 é conversa.',
            tags: ['vocabulário', 'n4', 'tecnologia'],
            difficulty: 2,
          },
          {
            id: 'n4-q2',
            type: 'vocabulary',
            prompt: 'O que significa o verbo 教える (おしえる)?',
            japaneseText: '教える',
            reading: 'おしえる',
            options: [
              { id: 'a', text: 'aprender' },
              { id: 'b', text: 'ensinar' },
              { id: 'c', text: 'estudar' },
              { id: 'd', text: 'pesquisar' },
            ],
            correctOptionId: 'b',
            explanation: '教える (おしえる, oshieru) significa "ensinar". O oposto é 習う (narau), que significa "aprender".',
            tags: ['verbos', 'n4'],
            difficulty: 2,
          },
          {
            id: 'n4-q3',
            type: 'vocabulary',
            prompt: 'Qual é o significado de 旅行 (りょこう)?',
            japaneseText: '旅行',
            reading: 'りょこう',
            options: [
              { id: 'a', text: 'férias' },
              { id: 'b', text: 'viagem' },
              { id: 'c', text: 'passeio' },
              { id: 'd', text: 'trabalho' },
            ],
            correctOptionId: 'b',
            explanation: '旅行 (りょこう, ryokou) significa "viagem". 旅 é a jornada e 行 é o ato de ir.',
            tags: ['vocabulário', 'n4', 'lugares'],
            difficulty: 3,
          },
          {
            id: 'n4-q6',
            type: 'vocabulary',
            prompt: 'Qual é o significado de 準備 (じゅんび)?',
            japaneseText: '準備',
            reading: 'じゅんび',
            options: [
              { id: 'a', text: 'reunião' },
              { id: 'b', text: 'explicação' },
              { id: 'c', text: 'preparação' },
              { id: 'd', text: 'mudança' },
            ],
            correctOptionId: 'c',
            explanation:
              '準備 (じゅんび, junbi) é "preparação"; 準備する é "preparar". Reunião é 会議 (かいぎ), explicação é 説明 (せつめい) e mudança de casa é 引っ越し (ひっこし).',
            tags: ['vocabulário', 'n4'],
            difficulty: 3,
          },
          {
            id: 'n4-q7',
            type: 'vocabulary',
            prompt: 'Qual verbo completa a frase? (Como dormi demais, ___ para a aula.)',
            japaneseText: 'ねぼうしたので、じゅぎょうに ＿＿。',
            options: [
              { id: 'a', text: 'おくれました' },
              { id: 'b', text: 'まにあいました' },
              { id: 'c', text: 'でかけました' },
              { id: 'd', text: 'あいました' },
            ],
            correctOptionId: 'a',
            explanation:
              'ねぼうする é "dormir demais, perder a hora". O resultado esperado é おくれました (okuremashita, "cheguei atrasado"). まにあいました seria "cheguei a tempo", o contrário do que a frase sugere.',
            tags: ['verbos', 'n4'],
            difficulty: 3,
          },
        ],
      },
      {
        id: 'n4-kanji',
        title: 'Kanji',
        type: 'vocabulary',
        timeLimitMinutes: 4,
        questions: [
          {
            id: 'n4-q8',
            type: 'reading',
            prompt: 'Como se lê 会議 (reunião)?',
            japaneseText: '会議',
            options: [
              { id: 'a', text: 'あいぎ' },
              { id: 'b', text: 'かいき' },
              { id: 'c', text: 'かいぎ' },
              { id: 'd', text: 'えぎ' },
            ],
            correctOptionId: 'c',
            explanation:
              '会議 se lê かいぎ (kaigi). Aqui 会 usa a leitura chinesa (on\'yomi) かい; a leitura japonesa あ aparece no verbo 会う (あう, encontrar-se).',
            tags: ['kanji', 'leituras', 'n4'],
            difficulty: 3,
          },
          {
            id: 'n4-q9',
            type: 'reading',
            prompt: 'Como se lê 特別 (especial)?',
            japaneseText: '特別',
            options: [
              { id: 'a', text: 'とくべち' },
              { id: 'b', text: 'とくべつ' },
              { id: 'c', text: 'どくべつ' },
              { id: 'd', text: 'とくへつ' },
            ],
            correctOptionId: 'b',
            explanation:
              '特別 se lê とくべつ (tokubetsu). Quem fala português tende a trocar つ (tsu) por ち (chi), porque o nosso "ti" soa parecido com ち; aqui o som é "tsu".',
            tags: ['kanji', 'leituras', 'n4'],
            difficulty: 3,
          },
          {
            id: 'n4-q10',
            type: 'reading',
            prompt: 'Qual kanji completa a frase? (Amanhã vou acordar cedo.)',
            japaneseText: 'あしたは ＿く おきます。',
            options: [
              { id: 'a', text: '速' },
              { id: 'b', text: '早' },
              { id: 'c', text: '遅' },
              { id: 'd', text: '近' },
            ],
            correctOptionId: 'b',
            explanation:
              'Os dois primeiros se leem はや, mas não são iguais: 早い (はやい) é "cedo", de tempo; 速い (はやい) é "rápido", de velocidade. 遅い (おそい) é "tarde" ou "lento" e 近い (ちかい) é "perto".',
            tags: ['kanji', 'homófonos', 'n4'],
            difficulty: 4,
          },
        ],
      },
      {
        id: 'n4-grammar',
        title: 'Gramática',
        type: 'grammar',
        timeLimitMinutes: 6,
        questions: [
          {
            id: 'n4-q4',
            type: 'grammar',
            prompt: 'Qual partícula completa a frase? (Eu vou a Tóquio.)',
            japaneseText: '東京＿行きます',
            options: [
              { id: 'a', text: 'は' },
              { id: 'b', text: 'が' },
              { id: 'c', text: 'に' },
              { id: 'd', text: 'で' },
            ],
            correctOptionId: 'c',
            explanation: 'A partícula に (ni) indica direção ou destino com verbos de movimento como 行く (iku, ir).',
            tags: ['gramática', 'partículas', 'n4'],
            difficulty: 3,
          },
          {
            id: 'n4-q5',
            type: 'grammar',
            prompt: 'O que significa a forma ～てください?',
            options: [
              { id: 'a', text: 'por favor, não faça' },
              { id: 'b', text: 'por favor, faça' },
              { id: 'c', text: 'você pode fazer' },
              { id: 'd', text: 'você deve fazer' },
            ],
            correctOptionId: 'b',
            explanation: '～てください é uma forma educada de pedido: "por favor, faça ～". Por exemplo: 見てください significa "por favor, olhe".',
            tags: ['gramática', 'formas verbais', 'n4'],
            difficulty: 3,
          },
          {
            id: 'n4-q11',
            type: 'grammar',
            prompt: 'Qual palavra completa a frase? (Como está chovendo, vou levar o guarda-chuva.)',
            japaneseText: '雨が ふって いる＿、かさを もって いきます。',
            options: [
              { id: 'a', text: 'けど' },
              { id: 'b', text: 'のに' },
              { id: 'c', text: 'から' },
              { id: 'd', text: 'まで' },
            ],
            correctOptionId: 'c',
            explanation:
              'から depois de uma oração indica o motivo: "porque está chovendo". けど é "mas", のに é "apesar de" (com tom de queixa) e まで é "até".',
            tags: ['gramática', 'conjunções', 'n4'],
            difficulty: 3,
          },
          {
            id: 'n4-q12',
            type: 'grammar',
            prompt: 'Qual forma completa o pedido de permissão? (Posso tirar fotos aqui?)',
            japaneseText: 'ここで しゃしんを ＿＿ も いいですか。',
            options: [
              { id: 'a', text: 'とる' },
              { id: 'b', text: 'とって' },
              { id: 'c', text: 'とり' },
              { id: 'd', text: 'とった' },
            ],
            correctOptionId: 'b',
            explanation:
              '～ても いいですか pede permissão ("posso ~?") e se monta com a forma て do verbo: とって (de とる, tirar foto).',
            tags: ['gramática', 'forma て', 'n4'],
            difficulty: 3,
          },
          {
            id: 'n4-q13',
            type: 'grammar',
            prompt: 'Qual forma completa a frase? (Consigo ler um pouco de kanji.)',
            japaneseText: 'わたしは かんじが すこし ＿＿。',
            options: [
              { id: 'a', text: 'よみます' },
              { id: 'b', text: 'よまれます' },
              { id: 'c', text: 'よませます' },
              { id: 'd', text: 'よめます' },
            ],
            correctOptionId: 'd',
            explanation:
              'A forma potencial de よむ (ler) é よめる, e よめます é "consigo ler". Repare que o objeto vem com が: かんじが よめます. よまれます é a voz passiva e よませます, a causativa ("fazer ler").',
            tags: ['gramática', 'forma potencial', 'n4'],
            difficulty: 4,
          },
          {
            id: 'n4-q14',
            type: 'grammar',
            prompt: 'Qual forma completa a pergunta? (Você já foi ao Japão?)',
            japaneseText: 'にほんへ ＿＿ ことが ありますか。',
            options: [
              { id: 'a', text: 'いった' },
              { id: 'b', text: 'いく' },
              { id: 'c', text: 'いって' },
              { id: 'd', text: 'いき' },
            ],
            correctOptionId: 'a',
            explanation:
              '～た ことが あります fala de experiência: "já fiz ~ alguma vez". Por isso o verbo vai para a forma た: いった (de いく, ir).',
            tags: ['gramática', 'forma た', 'n4'],
            difficulty: 3,
          },
        ],
      },
      {
        id: 'n4-reading',
        title: 'Leitura',
        type: 'reading',
        timeLimitMinutes: 5,
        questions: [
          {
            id: 'n4-q15',
            type: 'reading',
            prompt: 'Leia o texto. O que diz a previsão do tempo?',
            japaneseText:
              'らいしゅうの どようびに、ともだちと かまくらへ 行く つもりです。でも、てんきよほうに よると、どようびは 雨が ふるそうです。雨だったら、にちようびに 行こうと おもって います。',
            options: [
              { id: 'a', text: 'Vai chover no domingo.' },
              { id: 'b', text: 'Vai fazer sol no sábado.' },
              { id: 'c', text: 'Vai chover no sábado.' },
              { id: 'd', text: 'Vai nevar no fim de semana.' },
            ],
            correctOptionId: 'c',
            explanation:
              '"どようびは 雨が ふるそうです": ～そうです depois da forma simples do verbo indica algo que se ouviu de outra fonte, aqui a previsão do tempo (てんきよほう). A chuva é no sábado (どようび).',
            tags: ['leitura', 'n4'],
            difficulty: 3,
          },
          {
            id: 'n4-q16',
            type: 'reading',
            prompt: 'Leia o texto. O que a pessoa pretende fazer se chover no sábado?',
            japaneseText:
              'らいしゅうの どようびに、ともだちと かまくらへ 行く つもりです。でも、てんきよほうに よると、どようびは 雨が ふるそうです。雨だったら、にちようびに 行こうと おもって います。',
            options: [
              { id: 'a', text: 'Ir a Kamakura mesmo com chuva.' },
              { id: 'b', text: 'Ir a Kamakura no domingo.' },
              { id: 'c', text: 'Ficar em casa o fim de semana inteiro.' },
              { id: 'd', text: 'Ir sozinha no sábado.' },
            ],
            correctOptionId: 'b',
            explanation:
              '"雨だったら、にちようびに 行こうと おもって います": ～たら é "se", e a forma volitiva + と おもって います (行こうと おもって います) é "estou pensando em ir". Se chover, a pessoa vai no domingo (にちようび).',
            tags: ['leitura', 'n4'],
            difficulty: 4,
          },
        ],
      },
    ],
  },
];

export function getExamBySlug(slug: string): Exam | undefined {
  return mockExams.find(e => e.slug === slug);
}

export function getAllQuestions(exam: Exam) {
  return exam.sections.flatMap(s => s.questions);
}

export function countQuestions(exam: Exam): number {
  return exam.sections.reduce((sum, section) => sum + section.questions.length, 0);
}
