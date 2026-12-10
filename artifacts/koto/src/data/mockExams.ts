import type { Exam } from '../types/exams';
// The .ts extension lets scripts/count-missing-translations.mjs import this file under plain Node.
import { sameInEveryLocale } from '../strings/locale.ts';

/**
 * Two short practice exams, written for the Koto and inspired by the JLPT's format. They are not
 * official: the JLPT is run by the Japan Foundation and JEES, and it has a listening section these
 * do not. Question ids are stable; saved attempts refer to them.
 *
 * The text is written once per locale. The Japanese (japaneseText, reading and the Japanese
 * options) is the same in every locale; the English is written for an English speaker preparing
 * for the JLPT, not translated word for word.
 */
export const mockExams: Exam[] = [
  {
    id: 'exam-n5-mini',
    slug: 'jlpt-n5-mini',
    title: { 'pt-BR': 'Mini simulado N5', en: 'N5 mini mock exam' },
    level: 'N5',
    description: {
      'pt-BR':
        'Dezesseis questões de vocabulário, kana e kanji, gramática e leitura no nível N5, inspiradas no formato do JLPT. Para quem já leu o hiragana e quer medir o básico.',
      en: 'Sixteen questions on vocabulary, kana and kanji, grammar and reading at N5 level, inspired by the JLPT format. For learners who can already read hiragana and want to check the basics.',
    },
    estimatedMinutes: 15,
    sections: [
      {
        id: 'n5-vocab',
        title: { 'pt-BR': 'Vocabulário', en: 'Vocabulary' },
        type: 'vocabulary',
        timeLimitMinutes: 4,
        questions: [
          {
            id: 'n5-q1',
            type: 'vocabulary',
            prompt: { 'pt-BR': 'Qual é o significado de 水 (みず)?', en: 'What does 水 (みず) mean?' },
            japaneseText: '水',
            reading: 'みず',
            options: [
              { id: 'a', text: { 'pt-BR': 'fogo', en: 'fire' } },
              { id: 'b', text: { 'pt-BR': 'água', en: 'water' } },
              { id: 'c', text: { 'pt-BR': 'terra', en: 'earth' } },
              { id: 'd', text: { 'pt-BR': 'vento', en: 'wind' } },
            ],
            correctOptionId: 'b',
            explanation: {
              'pt-BR': '水 (みず, mizu) significa "água". É um kanji fundamental do N5.',
              en: '水 (みず, mizu) means "water". It is one of the core N5 kanji.',
            },
            tags: ['kanji', 'vocabulário', 'n5'],
            difficulty: 1,
          },
          {
            id: 'n5-q3',
            type: 'vocabulary',
            prompt: { 'pt-BR': 'O que significa "ありがとう"?', en: 'What does "ありがとう" mean?' },
            japaneseText: 'ありがとう',
            options: [
              { id: 'a', text: { 'pt-BR': 'olá', en: 'hello' } },
              { id: 'b', text: { 'pt-BR': 'tchau', en: 'bye' } },
              { id: 'c', text: { 'pt-BR': 'obrigado', en: 'thank you' } },
              { id: 'd', text: { 'pt-BR': 'com licença', en: 'excuse me' } },
            ],
            correctOptionId: 'c',
            explanation: {
              'pt-BR': 'ありがとう (arigatou) é a forma casual de "obrigado" em japonês.',
              en: 'ありがとう (arigatou) is the casual way to say "thank you" in Japanese.',
            },
            tags: ['saudações', 'n5'],
            difficulty: 1,
          },
          {
            id: 'n5-q4',
            type: 'vocabulary',
            prompt: { 'pt-BR': 'Qual é o significado de 学校 (がっこう)?', en: 'What does 学校 (がっこう) mean?' },
            japaneseText: '学校',
            reading: 'がっこう',
            options: [
              { id: 'a', text: { 'pt-BR': 'biblioteca', en: 'library' } },
              { id: 'b', text: { 'pt-BR': 'hospital', en: 'hospital' } },
              { id: 'c', text: { 'pt-BR': 'escola', en: 'school' } },
              { id: 'd', text: { 'pt-BR': 'estação', en: 'station' } },
            ],
            correctOptionId: 'c',
            explanation: {
              'pt-BR':
                '学校 (がっこう, gakkou) significa "escola". 学 significa aprendizado e 校 significa estabelecimento.',
              en: '学校 (がっこう, gakkou) means "school". 学 means learning and 校 means institution.',
            },
            tags: ['kanji', 'lugares', 'n5'],
            difficulty: 2,
          },
          {
            id: 'n5-q5',
            type: 'vocabulary',
            prompt: { 'pt-BR': 'Qual palavra significa "amanhã"?', en: 'Which word means "tomorrow"?' },
            options: [
              { id: 'a', text: sameInEveryLocale('昨日 (きのう)') },
              { id: 'b', text: sameInEveryLocale('今日 (きょう)') },
              { id: 'c', text: sameInEveryLocale('明日 (あした)') },
              { id: 'd', text: sameInEveryLocale('今 (いま)') },
            ],
            correctOptionId: 'c',
            explanation: {
              'pt-BR': '明日 (あした, ashita) significa "amanhã". 昨日 é ontem e 今日 é hoje.',
              en: '明日 (あした, ashita) means "tomorrow". 昨日 is yesterday and 今日 is today.',
            },
            tags: ['tempo', 'n5'],
            difficulty: 2,
          },
          {
            id: 'n5-q8',
            type: 'vocabulary',
            prompt: {
              'pt-BR': 'Falando de preço, qual é o oposto de たかい (caro)?',
              en: 'Talking about price, what is the opposite of たかい (expensive)?',
            },
            japaneseText: 'たかい',
            options: [
              { id: 'a', text: sameInEveryLocale('ひくい') },
              { id: 'b', text: sameInEveryLocale('やすい') },
              { id: 'c', text: sameInEveryLocale('おおきい') },
              { id: 'd', text: sameInEveryLocale('ながい') },
            ],
            correctOptionId: 'b',
            explanation: {
              'pt-BR':
                'たかい (takai) quer dizer tanto "caro" quanto "alto". Para preço, o oposto é やすい (yasui, barato); para altura, é ひくい (hikui, baixo). おおきい é "grande" e ながい é "comprido".',
              en: 'たかい (takai) means both "expensive" and "tall" or "high". For price, the opposite is やすい (yasui, cheap); for height, it is ひくい (hikui, low). おおきい is "big" and ながい is "long".',
            },
            tags: ['adjetivos', 'n5'],
            difficulty: 2,
          },
          {
            id: 'n5-q9',
            type: 'vocabulary',
            prompt: {
              'pt-BR': 'Qual verbo completa a frase? (Todas as manhãs eu ___ café.)',
              en: 'Which verb completes the sentence? (Every morning I ___ coffee.)',
            },
            japaneseText: 'まいあさ コーヒーを ＿＿。',
            options: [
              { id: 'a', text: sameInEveryLocale('たべます') },
              { id: 'b', text: sameInEveryLocale('よみます') },
              { id: 'c', text: sameInEveryLocale('のみます') },
              { id: 'd', text: sameInEveryLocale('ききます') },
            ],
            correctOptionId: 'c',
            explanation: {
              'pt-BR':
                'のみます (nomimasu) é "beber". たべます é "comer", よみます é "ler" e ききます é "ouvir". Repare que コーヒー tem a vogal longa marcada por ー: koohii.',
              en: 'のみます (nomimasu) means "to drink". たべます is "to eat", よみます is "to read" and ききます is "to listen". Notice that コーヒー marks its long vowel with ー: koohii.',
            },
            tags: ['verbos', 'n5'],
            difficulty: 1,
          },
        ],
      },
      {
        id: 'n5-script',
        title: { 'pt-BR': 'Kana e kanji', en: 'Kana and kanji' },
        type: 'vocabulary',
        timeLimitMinutes: 4,
        questions: [
          {
            id: 'n5-q2',
            type: 'vocabulary',
            prompt: { 'pt-BR': 'Qual kana representa o som "shi"?', en: 'Which kana stands for the sound "shi"?' },
            options: [
              { id: 'a', text: sameInEveryLocale('す') },
              { id: 'b', text: sameInEveryLocale('さ') },
              { id: 'c', text: sameInEveryLocale('し') },
              { id: 'd', text: sameInEveryLocale('せ') },
            ],
            correctOptionId: 'c',
            explanation: {
              'pt-BR': 'し (shi) é o hiragana da fileira SA para o som "shi".',
              en: 'し (shi) is the hiragana for the sound "shi", in the SA row.',
            },
            tags: ['hiragana', 'kana', 'n5'],
            difficulty: 1,
          },
          {
            id: 'n5-q7',
            type: 'reading',
            prompt: {
              'pt-BR': 'Qual katakana representa o som "tsu"?',
              en: 'Which katakana stands for the sound "tsu"?',
            },
            options: [
              { id: 'a', text: sameInEveryLocale('テ') },
              { id: 'b', text: sameInEveryLocale('ツ') },
              { id: 'c', text: sameInEveryLocale('ト') },
              { id: 'd', text: sameInEveryLocale('タ') },
            ],
            correctOptionId: 'b',
            explanation: {
              'pt-BR':
                'ツ (tsu) é o katakana correspondente ao hiragana つ. Cuidado para não confundir com シ (shi): em ツ os traços curtos descem de cima; em シ, sobem pela esquerda.',
              en: 'ツ (tsu) is the katakana for the hiragana つ. Be careful not to confuse it with シ (shi): in ツ the short strokes come down from the top; in シ, they climb up the left side.',
            },
            tags: ['katakana', 'kana', 'n5'],
            difficulty: 2,
          },
          {
            id: 'n5-q6',
            type: 'reading',
            prompt: { 'pt-BR': 'Como se lê o número 三?', en: 'How do you read the number 三?' },
            japaneseText: '三',
            options: [
              { id: 'a', text: sameInEveryLocale('ichi') },
              { id: 'b', text: sameInEveryLocale('ni') },
              { id: 'c', text: sameInEveryLocale('san') },
              { id: 'd', text: sameInEveryLocale('shi') },
            ],
            correctOptionId: 'c',
            explanation: {
              'pt-BR': '三 (さん, san) é o kanji para o número três.',
              en: '三 (さん, san) is the kanji for the number three.',
            },
            tags: ['números', 'kanji', 'n5'],
            difficulty: 1,
          },
          {
            id: 'n5-q10',
            type: 'reading',
            prompt: { 'pt-BR': 'Como se lê 先生 (professor)?', en: 'How do you read 先生 (teacher)?' },
            japaneseText: '先生',
            options: [
              { id: 'a', text: sameInEveryLocale('せんせ') },
              { id: 'b', text: sameInEveryLocale('せんせい') },
              { id: 'c', text: sameInEveryLocale('せいせん') },
              { id: 'd', text: sameInEveryLocale('さきせい') },
            ],
            correctOptionId: 'b',
            explanation: {
              'pt-BR':
                '先生 se escreve せんせい (sensei). O い depois de せ alonga a vogal, e na fala soa quase como "sensee". Sem o い, a palavra fica errada.',
              en: '先生 is written せんせい (sensei). The い after せ lengthens the vowel, so in speech it sounds close to "sen-seh" with the "eh" held for two beats. Without the い, the word is wrong.',
            },
            tags: ['kanji', 'vogais longas', 'n5'],
            difficulty: 2,
          },
          {
            id: 'n5-q11',
            type: 'reading',
            prompt: {
              'pt-BR': 'Qual destas palavras significa "selo (de carta)"?',
              en: 'Which of these words means "(postage) stamp"?',
            },
            options: [
              { id: 'a', text: sameInEveryLocale('きて') },
              { id: 'b', text: sameInEveryLocale('きいて') },
              { id: 'c', text: sameInEveryLocale('きって') },
              { id: 'd', text: sameInEveryLocale('きた') },
            ],
            correctOptionId: 'c',
            explanation: {
              'pt-BR':
                'きって (kitte) é "selo". O っ pequeno não tem som próprio: ele segura a consoante seguinte por uma batida. きて (kite) é "venha", きいて (kiite) é "ouça" e きた (kita) é "norte" ou "veio".',
              en: 'きって (kitte) means "stamp". The small っ has no sound of its own: it holds the next consonant for one beat. きて (kite) is "come", きいて (kiite) is "listen" and きた (kita) is "north" or "came".',
            },
            tags: ['hiragana', 'っ pequeno', 'n5'],
            difficulty: 3,
          },
        ],
      },
      {
        id: 'n5-grammar',
        title: { 'pt-BR': 'Gramática', en: 'Grammar' },
        type: 'grammar',
        timeLimitMinutes: 3,
        questions: [
          {
            id: 'n5-q12',
            type: 'grammar',
            prompt: {
              'pt-BR': 'Qual partícula completa a frase? (Eu sou estudante.)',
              en: 'Which particle completes the sentence? (I am a student.)',
            },
            japaneseText: 'わたし＿ がくせいです。',
            options: [
              { id: 'a', text: sameInEveryLocale('は') },
              { id: 'b', text: sameInEveryLocale('を') },
              { id: 'c', text: sameInEveryLocale('に') },
              { id: 'd', text: sameInEveryLocale('で') },
            ],
            correctOptionId: 'a',
            explanation: {
              'pt-BR':
                'は marca o tópico da frase: "quanto a mim, sou estudante". Como partícula, は se lê "wa", não "ha". を marca o objeto direto, に o destino ou o horário, e で o lugar de uma ação.',
              en: 'は marks the topic of the sentence: "as for me, I am a student". As a particle, は is read "wa", not "ha". を marks the direct object, に the destination or the time, and で the place where an action happens.',
            },
            tags: ['partículas', 'n5'],
            difficulty: 1,
          },
          {
            id: 'n5-q13',
            type: 'grammar',
            prompt: {
              'pt-BR': 'Qual partícula completa a frase? (Como pão todos os dias.)',
              en: 'Which particle completes the sentence? (I eat bread every day.)',
            },
            japaneseText: 'まいにち パン＿ たべます。',
            options: [
              { id: 'a', text: sameInEveryLocale('が') },
              { id: 'b', text: sameInEveryLocale('を') },
              { id: 'c', text: sameInEveryLocale('へ') },
              { id: 'd', text: sameInEveryLocale('に') },
            ],
            correctOptionId: 'b',
            explanation: {
              'pt-BR':
                'を (lida "o") marca o objeto direto: o que se come é パン. Aliás, パン veio do português "pão", trazido por comerciantes portugueses no século XVI.',
              en: 'を (read "o") marks the direct object: what is eaten is パン. Fun fact: パン (pan) comes from the Portuguese word for bread, "pão", brought to Japan by Portuguese traders in the 16th century.',
            },
            tags: ['partículas', 'n5'],
            difficulty: 1,
          },
          {
            id: 'n5-q14',
            type: 'grammar',
            prompt: {
              'pt-BR': 'Qual forma do verbo completa a frase? (Ontem eu vi um filme.)',
              en: 'Which verb form completes the sentence? (Yesterday I watched a movie.)',
            },
            japaneseText: 'きのう えいがを ＿＿。',
            options: [
              { id: 'a', text: sameInEveryLocale('みます') },
              { id: 'b', text: sameInEveryLocale('みません') },
              { id: 'c', text: sameInEveryLocale('みました') },
              { id: 'd', text: sameInEveryLocale('みましょう') },
            ],
            correctOptionId: 'c',
            explanation: {
              'pt-BR':
                'きのう (ontem) pede o passado: みました (mimashita, "vi"). みます é presente ou futuro, みません é a negativa e みましょう é "vamos ver".',
              en: 'きのう (yesterday) calls for the past tense: みました (mimashita, "watched"). みます is present or future, みません is the negative and みましょう is "let\'s watch".',
            },
            tags: ['verbos', 'passado', 'n5'],
            difficulty: 2,
          },
        ],
      },
      {
        id: 'n5-text',
        title: { 'pt-BR': 'Leitura', en: 'Reading' },
        type: 'reading',
        timeLimitMinutes: 4,
        questions: [
          {
            id: 'n5-q15',
            type: 'reading',
            prompt: { 'pt-BR': 'Leia o texto. De onde a Maria vem?', en: 'Read the text. Where is Maria from?' },
            japaneseText:
              'わたしは マリアです。ブラジルの サンパウロから きました。いま、とうきょうで にほんごを べんきょうして います。まいにち でんしゃで がっこうへ いきます。',
            options: [
              { id: 'a', text: { 'pt-BR': 'De Tóquio', en: 'Tokyo' } },
              { id: 'b', text: { 'pt-BR': 'De São Paulo, no Brasil', en: 'São Paulo, Brazil' } },
              { id: 'c', text: { 'pt-BR': 'De Portugal', en: 'Portugal' } },
              { id: 'd', text: { 'pt-BR': 'De uma cidade do Japão', en: 'A city in Japan' } },
            ],
            correctOptionId: 'b',
            explanation: {
              'pt-BR':
                '"ブラジルの サンパウロから きました" quer dizer "vim de São Paulo, no Brasil". から marca o ponto de origem. とうきょう é onde ela estuda agora.',
              en: '"ブラジルの サンパウロから きました" means "I came from São Paulo, Brazil". から marks the starting point. とうきょう (Tokyo) is where she studies now.',
            },
            tags: ['leitura', 'partículas', 'n5'],
            difficulty: 2,
          },
          {
            id: 'n5-q16',
            type: 'reading',
            prompt: {
              'pt-BR': 'Leia o texto. Como a Maria vai para a escola todos os dias?',
              en: 'Read the text. How does Maria get to school every day?',
            },
            japaneseText:
              'わたしは マリアです。ブラジルの サンパウロから きました。いま、とうきょうで にほんごを べんきょうして います。まいにち でんしゃで がっこうへ いきます。',
            options: [
              { id: 'a', text: { 'pt-BR': 'De ônibus', en: 'By bus' } },
              { id: 'b', text: { 'pt-BR': 'A pé', en: 'On foot' } },
              { id: 'c', text: { 'pt-BR': 'De trem', en: 'By train' } },
              { id: 'd', text: { 'pt-BR': 'De bicicleta', en: 'By bike' } },
            ],
            correctOptionId: 'c',
            explanation: {
              'pt-BR':
                '"でんしゃで" é "de trem": で marca o meio de transporte. Ônibus seria バス, a pé seria あるいて e bicicleta, じてんしゃ.',
              en: '"でんしゃで" means "by train": で marks the means of transportation. By bus would be バスで, on foot あるいて, and by bike じてんしゃで.',
            },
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
    title: { 'pt-BR': 'Mini simulado N4', en: 'N4 mini mock exam' },
    level: 'N4',
    description: {
      'pt-BR':
        'Dezesseis questões de vocabulário, kanji, gramática e leitura no nível N4, inspiradas no formato do JLPT. Para quem já domina o N5 e quer testar o passo seguinte.',
      en: 'Sixteen questions on vocabulary, kanji, grammar and reading at N4 level, inspired by the JLPT format. For learners who are comfortable with N5 and want to try the next step.',
    },
    estimatedMinutes: 20,
    sections: [
      {
        id: 'n4-vocab',
        title: { 'pt-BR': 'Vocabulário', en: 'Vocabulary' },
        type: 'vocabulary',
        timeLimitMinutes: 5,
        questions: [
          {
            id: 'n4-q1',
            type: 'vocabulary',
            prompt: { 'pt-BR': 'Qual é o significado de 電話 (でんわ)?', en: 'What does 電話 (でんわ) mean?' },
            japaneseText: '電話',
            reading: 'でんわ',
            options: [
              { id: 'a', text: { 'pt-BR': 'televisão', en: 'television' } },
              { id: 'b', text: { 'pt-BR': 'rádio', en: 'radio' } },
              { id: 'c', text: { 'pt-BR': 'telefone', en: 'telephone' } },
              { id: 'd', text: { 'pt-BR': 'computador', en: 'computer' } },
            ],
            correctOptionId: 'c',
            explanation: {
              'pt-BR': '電話 (でんわ, denwa) significa "telefone". 電 é eletricidade e 話 é conversa.',
              en: '電話 (でんわ, denwa) means "telephone". 電 is electricity and 話 is talk.',
            },
            tags: ['vocabulário', 'n4', 'tecnologia'],
            difficulty: 2,
          },
          {
            id: 'n4-q2',
            type: 'vocabulary',
            prompt: {
              'pt-BR': 'O que significa o verbo 教える (おしえる)?',
              en: 'What does the verb 教える (おしえる) mean?',
            },
            japaneseText: '教える',
            reading: 'おしえる',
            options: [
              { id: 'a', text: { 'pt-BR': 'aprender', en: 'to learn' } },
              { id: 'b', text: { 'pt-BR': 'ensinar', en: 'to teach' } },
              { id: 'c', text: { 'pt-BR': 'estudar', en: 'to study' } },
              { id: 'd', text: { 'pt-BR': 'pesquisar', en: 'to research' } },
            ],
            correctOptionId: 'b',
            explanation: {
              'pt-BR':
                '教える (おしえる, oshieru) significa "ensinar". O oposto é 習う (narau), que significa "aprender".',
              en: '教える (おしえる, oshieru) means "to teach". Its opposite is 習う (narau), which means "to learn".',
            },
            tags: ['verbos', 'n4'],
            difficulty: 2,
          },
          {
            id: 'n4-q3',
            type: 'vocabulary',
            prompt: { 'pt-BR': 'Qual é o significado de 旅行 (りょこう)?', en: 'What does 旅行 (りょこう) mean?' },
            japaneseText: '旅行',
            reading: 'りょこう',
            options: [
              { id: 'a', text: { 'pt-BR': 'férias', en: 'vacation' } },
              { id: 'b', text: { 'pt-BR': 'viagem', en: 'trip' } },
              { id: 'c', text: { 'pt-BR': 'passeio', en: 'stroll' } },
              { id: 'd', text: { 'pt-BR': 'trabalho', en: 'work' } },
            ],
            correctOptionId: 'b',
            explanation: {
              'pt-BR': '旅行 (りょこう, ryokou) significa "viagem". 旅 é a jornada e 行 é o ato de ir.',
              en: '旅行 (りょこう, ryokou) means "trip" or "travel". 旅 is the journey and 行 is the act of going.',
            },
            tags: ['vocabulário', 'n4', 'lugares'],
            difficulty: 3,
          },
          {
            id: 'n4-q6',
            type: 'vocabulary',
            prompt: { 'pt-BR': 'Qual é o significado de 準備 (じゅんび)?', en: 'What does 準備 (じゅんび) mean?' },
            japaneseText: '準備',
            reading: 'じゅんび',
            options: [
              { id: 'a', text: { 'pt-BR': 'reunião', en: 'meeting' } },
              { id: 'b', text: { 'pt-BR': 'explicação', en: 'explanation' } },
              { id: 'c', text: { 'pt-BR': 'preparação', en: 'preparation' } },
              { id: 'd', text: { 'pt-BR': 'mudança', en: 'moving house' } },
            ],
            correctOptionId: 'c',
            explanation: {
              'pt-BR':
                '準備 (じゅんび, junbi) é "preparação"; 準備する é "preparar". Reunião é 会議 (かいぎ), explicação é 説明 (せつめい) e mudança de casa é 引っ越し (ひっこし).',
              en: '準備 (じゅんび, junbi) means "preparation"; 準備する is "to prepare". Meeting is 会議 (かいぎ), explanation is 説明 (せつめい) and moving house is 引っ越し (ひっこし).',
            },
            tags: ['vocabulário', 'n4'],
            difficulty: 3,
          },
          {
            id: 'n4-q7',
            type: 'vocabulary',
            prompt: {
              'pt-BR': 'Qual verbo completa a frase? (Como dormi demais, ___ para a aula.)',
              en: 'Which verb completes the sentence? (I overslept, so I ___ for class.)',
            },
            japaneseText: 'ねぼうしたので、じゅぎょうに ＿＿。',
            options: [
              { id: 'a', text: sameInEveryLocale('おくれました') },
              { id: 'b', text: sameInEveryLocale('まにあいました') },
              { id: 'c', text: sameInEveryLocale('でかけました') },
              { id: 'd', text: sameInEveryLocale('あいました') },
            ],
            correctOptionId: 'a',
            explanation: {
              'pt-BR':
                'ねぼうする é "dormir demais, perder a hora". O resultado esperado é おくれました (okuremashita, "cheguei atrasado"). まにあいました seria "cheguei a tempo", o contrário do que a frase sugere.',
              en: 'ねぼうする means "to oversleep". The expected result is おくれました (okuremashita, "I was late"). まにあいました would be "I made it in time", the opposite of what the sentence suggests.',
            },
            tags: ['verbos', 'n4'],
            difficulty: 3,
          },
        ],
      },
      {
        id: 'n4-kanji',
        title: sameInEveryLocale('Kanji'),
        type: 'vocabulary',
        timeLimitMinutes: 4,
        questions: [
          {
            id: 'n4-q8',
            type: 'reading',
            prompt: { 'pt-BR': 'Como se lê 会議 (reunião)?', en: 'How do you read 会議 (meeting)?' },
            japaneseText: '会議',
            options: [
              { id: 'a', text: sameInEveryLocale('あいぎ') },
              { id: 'b', text: sameInEveryLocale('かいき') },
              { id: 'c', text: sameInEveryLocale('かいぎ') },
              { id: 'd', text: sameInEveryLocale('えぎ') },
            ],
            correctOptionId: 'c',
            explanation: {
              'pt-BR':
                '会議 se lê かいぎ (kaigi). Aqui 会 usa a leitura chinesa (on\'yomi) かい; a leitura japonesa あ aparece no verbo 会う (あう, encontrar-se).',
              en: '会議 is read かいぎ (kaigi). Here 会 uses its Chinese reading (on\'yomi) かい; the Japanese reading あ shows up in the verb 会う (あう, to meet).',
            },
            tags: ['kanji', 'leituras', 'n4'],
            difficulty: 3,
          },
          {
            id: 'n4-q9',
            type: 'reading',
            prompt: { 'pt-BR': 'Como se lê 特別 (especial)?', en: 'How do you read 特別 (special)?' },
            japaneseText: '特別',
            options: [
              { id: 'a', text: sameInEveryLocale('とくべち') },
              { id: 'b', text: sameInEveryLocale('とくべつ') },
              { id: 'c', text: sameInEveryLocale('どくべつ') },
              { id: 'd', text: sameInEveryLocale('とくへつ') },
            ],
            correctOptionId: 'b',
            explanation: {
              'pt-BR':
                '特別 se lê とくべつ (tokubetsu). Quem fala português tende a trocar つ (tsu) por ち (chi), porque o nosso "ti" soa parecido com ち; aqui o som é "tsu".',
              en: '特別 is read とくべつ (tokubetsu). つ (tsu) and ち (chi) are easy to mix up; here the sound is "tsu", like the "ts" at the end of "cats". どくべつ adds a dakuten that is not there, and とくへつ drops the one on べ.',
            },
            tags: ['kanji', 'leituras', 'n4'],
            difficulty: 3,
          },
          {
            id: 'n4-q10',
            type: 'reading',
            prompt: {
              'pt-BR': 'Qual kanji completa a frase? (Amanhã vou acordar cedo.)',
              en: 'Which kanji completes the sentence? (Tomorrow I will get up early.)',
            },
            japaneseText: 'あしたは ＿く おきます。',
            options: [
              { id: 'a', text: sameInEveryLocale('速') },
              { id: 'b', text: sameInEveryLocale('早') },
              { id: 'c', text: sameInEveryLocale('遅') },
              { id: 'd', text: sameInEveryLocale('近') },
            ],
            correctOptionId: 'b',
            explanation: {
              'pt-BR':
                'Os dois primeiros se leem はや, mas não são iguais: 早い (はやい) é "cedo", de tempo; 速い (はやい) é "rápido", de velocidade. 遅い (おそい) é "tarde" ou "lento" e 近い (ちかい) é "perto".',
              en: 'The first two are both read はや, but they are not the same: 早い (はやい) is "early", about time; 速い (はやい) is "fast", about speed. 遅い (おそい) is "late" or "slow" and 近い (ちかい) is "near".',
            },
            tags: ['kanji', 'homófonos', 'n4'],
            difficulty: 4,
          },
        ],
      },
      {
        id: 'n4-grammar',
        title: { 'pt-BR': 'Gramática', en: 'Grammar' },
        type: 'grammar',
        timeLimitMinutes: 6,
        questions: [
          {
            id: 'n4-q4',
            type: 'grammar',
            prompt: {
              'pt-BR': 'Qual partícula completa a frase? (Eu vou a Tóquio.)',
              en: 'Which particle completes the sentence? (I am going to Tokyo.)',
            },
            japaneseText: '東京＿行きます',
            options: [
              { id: 'a', text: sameInEveryLocale('は') },
              { id: 'b', text: sameInEveryLocale('が') },
              { id: 'c', text: sameInEveryLocale('に') },
              { id: 'd', text: sameInEveryLocale('で') },
            ],
            correctOptionId: 'c',
            explanation: {
              'pt-BR':
                'A partícula に (ni) indica direção ou destino com verbos de movimento como 行く (iku, ir).',
              en: 'The particle に (ni) marks the direction or destination with verbs of motion such as 行く (iku, to go).',
            },
            tags: ['gramática', 'partículas', 'n4'],
            difficulty: 3,
          },
          {
            id: 'n4-q5',
            type: 'grammar',
            prompt: { 'pt-BR': 'O que significa a forma ～てください?', en: 'What does the ～てください form mean?' },
            options: [
              { id: 'a', text: { 'pt-BR': 'por favor, não faça', en: 'please don\'t do it' } },
              { id: 'b', text: { 'pt-BR': 'por favor, faça', en: 'please do it' } },
              { id: 'c', text: { 'pt-BR': 'você pode fazer', en: 'you may do it' } },
              { id: 'd', text: { 'pt-BR': 'você deve fazer', en: 'you must do it' } },
            ],
            correctOptionId: 'b',
            explanation: {
              'pt-BR':
                '～てください é uma forma educada de pedido: "por favor, faça ～". Por exemplo: 見てください significa "por favor, olhe".',
              en: '～てください is a polite request: "please do ～". For example, 見てください means "please look".',
            },
            tags: ['gramática', 'formas verbais', 'n4'],
            difficulty: 3,
          },
          {
            id: 'n4-q11',
            type: 'grammar',
            prompt: {
              'pt-BR': 'Qual palavra completa a frase? (Como está chovendo, vou levar o guarda-chuva.)',
              en: 'Which word completes the sentence? (Since it is raining, I will take an umbrella.)',
            },
            japaneseText: '雨が ふって いる＿、かさを もって いきます。',
            options: [
              { id: 'a', text: sameInEveryLocale('けど') },
              { id: 'b', text: sameInEveryLocale('のに') },
              { id: 'c', text: sameInEveryLocale('から') },
              { id: 'd', text: sameInEveryLocale('まで') },
            ],
            correctOptionId: 'c',
            explanation: {
              'pt-BR':
                'から depois de uma oração indica o motivo: "porque está chovendo". けど é "mas", のに é "apesar de" (com tom de queixa) e まで é "até".',
              en: 'から after a clause gives the reason: "because it is raining". けど is "but", のに is "even though" (with a tone of complaint) and まで is "until".',
            },
            tags: ['gramática', 'conjunções', 'n4'],
            difficulty: 3,
          },
          {
            id: 'n4-q12',
            type: 'grammar',
            prompt: {
              'pt-BR': 'Qual forma completa o pedido de permissão? (Posso tirar fotos aqui?)',
              en: 'Which form completes the request for permission? (May I take photos here?)',
            },
            japaneseText: 'ここで しゃしんを ＿＿ も いいですか。',
            options: [
              { id: 'a', text: sameInEveryLocale('とる') },
              { id: 'b', text: sameInEveryLocale('とって') },
              { id: 'c', text: sameInEveryLocale('とり') },
              { id: 'd', text: sameInEveryLocale('とった') },
            ],
            correctOptionId: 'b',
            explanation: {
              'pt-BR':
                '～ても いいですか pede permissão ("posso ~?") e se monta com a forma て do verbo: とって (de とる, tirar foto).',
              en: '～ても いいですか asks for permission ("may I ~?") and is built on the て form of the verb: とって (from とる, to take a photo).',
            },
            tags: ['gramática', 'forma て', 'n4'],
            difficulty: 3,
          },
          {
            id: 'n4-q13',
            type: 'grammar',
            prompt: {
              'pt-BR': 'Qual forma completa a frase? (Consigo ler um pouco de kanji.)',
              en: 'Which form completes the sentence? (I can read a little kanji.)',
            },
            japaneseText: 'わたしは かんじが すこし ＿＿。',
            options: [
              { id: 'a', text: sameInEveryLocale('よみます') },
              { id: 'b', text: sameInEveryLocale('よまれます') },
              { id: 'c', text: sameInEveryLocale('よませます') },
              { id: 'd', text: sameInEveryLocale('よめます') },
            ],
            correctOptionId: 'd',
            explanation: {
              'pt-BR':
                'A forma potencial de よむ (ler) é よめる, e よめます é "consigo ler". Repare que o objeto vem com が: かんじが よめます. よまれます é a voz passiva e よませます, a causativa ("fazer ler").',
              en: 'The potential form of よむ (to read) is よめる, and よめます is "I can read". Notice that the object takes が: かんじが よめます. よまれます is the passive and よませます the causative ("to make someone read").',
            },
            tags: ['gramática', 'forma potencial', 'n4'],
            difficulty: 4,
          },
          {
            id: 'n4-q14',
            type: 'grammar',
            prompt: {
              'pt-BR': 'Qual forma completa a pergunta? (Você já foi ao Japão?)',
              en: 'Which form completes the question? (Have you ever been to Japan?)',
            },
            japaneseText: 'にほんへ ＿＿ ことが ありますか。',
            options: [
              { id: 'a', text: sameInEveryLocale('いった') },
              { id: 'b', text: sameInEveryLocale('いく') },
              { id: 'c', text: sameInEveryLocale('いって') },
              { id: 'd', text: sameInEveryLocale('いき') },
            ],
            correctOptionId: 'a',
            explanation: {
              'pt-BR':
                '～た ことが あります fala de experiência: "já fiz ~ alguma vez". Por isso o verbo vai para a forma た: いった (de いく, ir).',
              en: '～た ことが あります talks about experience: "I have done ~ before". That is why the verb takes the た form: いった (from いく, to go).',
            },
            tags: ['gramática', 'forma た', 'n4'],
            difficulty: 3,
          },
        ],
      },
      {
        id: 'n4-reading',
        title: { 'pt-BR': 'Leitura', en: 'Reading' },
        type: 'reading',
        timeLimitMinutes: 5,
        questions: [
          {
            id: 'n4-q15',
            type: 'reading',
            prompt: {
              'pt-BR': 'Leia o texto. O que diz a previsão do tempo?',
              en: 'Read the text. What does the weather forecast say?',
            },
            japaneseText:
              'らいしゅうの どようびに、ともだちと かまくらへ 行く つもりです。でも、てんきよほうに よると、どようびは 雨が ふるそうです。雨だったら、にちようびに 行こうと おもって います。',
            options: [
              { id: 'a', text: { 'pt-BR': 'Vai chover no domingo.', en: 'It will rain on Sunday.' } },
              { id: 'b', text: { 'pt-BR': 'Vai fazer sol no sábado.', en: 'It will be sunny on Saturday.' } },
              { id: 'c', text: { 'pt-BR': 'Vai chover no sábado.', en: 'It will rain on Saturday.' } },
              { id: 'd', text: { 'pt-BR': 'Vai nevar no fim de semana.', en: 'It will snow over the weekend.' } },
            ],
            correctOptionId: 'c',
            explanation: {
              'pt-BR':
                '"どようびは 雨が ふるそうです": ～そうです depois da forma simples do verbo indica algo que se ouviu de outra fonte, aqui a previsão do tempo (てんきよほう). A chuva é no sábado (どようび).',
              en: '"どようびは 雨が ふるそうです": ～そうです after the plain form of a verb marks something heard from another source, here the weather forecast (てんきよほう). The rain is on Saturday (どようび).',
            },
            tags: ['leitura', 'n4'],
            difficulty: 3,
          },
          {
            id: 'n4-q16',
            type: 'reading',
            prompt: {
              'pt-BR': 'Leia o texto. O que a pessoa pretende fazer se chover no sábado?',
              en: 'Read the text. What does the writer plan to do if it rains on Saturday?',
            },
            japaneseText:
              'らいしゅうの どようびに、ともだちと かまくらへ 行く つもりです。でも、てんきよほうに よると、どようびは 雨が ふるそうです。雨だったら、にちようびに 行こうと おもって います。',
            options: [
              { id: 'a', text: { 'pt-BR': 'Ir a Kamakura mesmo com chuva.', en: 'Go to Kamakura in the rain anyway.' } },
              { id: 'b', text: { 'pt-BR': 'Ir a Kamakura no domingo.', en: 'Go to Kamakura on Sunday.' } },
              { id: 'c', text: { 'pt-BR': 'Ficar em casa o fim de semana inteiro.', en: 'Stay home all weekend.' } },
              { id: 'd', text: { 'pt-BR': 'Ir sozinha no sábado.', en: 'Go alone on Saturday.' } },
            ],
            correctOptionId: 'b',
            explanation: {
              'pt-BR':
                '"雨だったら、にちようびに 行こうと おもって います": ～たら é "se", e a forma volitiva + と おもって います (行こうと おもって います) é "estou pensando em ir". Se chover, a pessoa vai no domingo (にちようび).',
              en: '"雨だったら、にちようびに 行こうと おもって います": ～たら is "if", and the volitional form + と おもって います (行こうと おもって います) is "I am thinking of going". If it rains, the writer will go on Sunday (にちようび).',
            },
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
