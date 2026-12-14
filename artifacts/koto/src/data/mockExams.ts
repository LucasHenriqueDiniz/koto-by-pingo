import type { Exam } from '../types/exams';
// The .ts extension lets scripts/count-missing-translations.mjs import this file under plain Node.
import { sameInEveryLocale } from '../strings/locale.ts';

/**
 * Short practice exams, one per JLPT level, written for Pingo Japonês and inspired by the JLPT's format. They are not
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
  {
    id: 'exam-n3-mini',
    slug: 'jlpt-n3-mini',
    title: { 'pt-BR': 'Mini simulado N3', en: 'N3 mini mock exam' },
    level: 'N3',
    description: {
      'pt-BR':
        'Doze questões de vocabulário, kanji, gramática e leitura no nível N3, inspiradas no formato do JLPT. Para quem terminou o N4 e quer ver onde está no N3.',
      en: 'Twelve questions on vocabulary, kanji, grammar and reading at N3 level, inspired by the JLPT format. For learners who have finished N4 and want to see where they stand at N3.',
    },
    estimatedMinutes: 20,
    sections: [
      {
        id: 'n3-vocab',
        title: { 'pt-BR': 'Vocabulário', en: 'Vocabulary' },
        type: 'vocabulary',
        timeLimitMinutes: 4,
        questions: [
          {
            id: 'n3-q1',
            type: 'vocabulary',
            prompt: {
              'pt-BR': 'Qual é o significado de 我慢 (がまん)?',
              en: 'What does 我慢 (がまん) mean?',
            },
            japaneseText: '我慢',
            reading: 'がまん',
            options: [
              { id: 'a', text: { 'pt-BR': 'inveja', en: 'envy' } },
              { id: 'b', text: { 'pt-BR': 'paciência, aguentar algo', en: 'patience, putting up with something' } },
              { id: 'c', text: { 'pt-BR': 'atraso', en: 'lateness' } },
              { id: 'd', text: { 'pt-BR': 'poupança', en: 'savings' } },
            ],
            correctOptionId: 'b',
            explanation: {
              'pt-BR': '我慢 (がまん, gaman) é aguentar algo difícil sem reclamar: 痛いのを我慢する, aguentar a dor.',
              en: '我慢 (がまん, gaman) is putting up with something hard without complaining: 痛いのを我慢する, to bear the pain.',
            },
            tags: ['vocabulário', 'n3'],
            difficulty: 2,
          },
          {
            id: 'n3-q2',
            type: 'vocabulary',
            prompt: {
              'pt-BR': 'Qual palavra completa a frase? (Juntei um pouco por mês e comprei um computador novo.)',
              en: 'Which word completes the sentence? (I put a little aside every month and bought a new computer.)',
            },
            japaneseText: '毎月少しずつ＿＿して、新しいパソコンを買いました。',
            options: [
              { id: 'a', text: sameInEveryLocale('遅刻') },
              { id: 'b', text: sameInEveryLocale('感謝') },
              { id: 'c', text: sameInEveryLocale('貯金') },
              { id: 'd', text: sameInEveryLocale('緊張') },
            ],
            correctOptionId: 'c',
            explanation: {
              'pt-BR': '貯金 (ちょきん, chokin) é juntar dinheiro: 貯金する, poupar. Nenhuma das outras três palavras leva a comprar algo.',
              en: '貯金 (ちょきん, chokin) is saving money: 貯金する, to save up. None of the other three words ends in buying something.',
            },
            tags: ['vocabulário', 'n3'],
            difficulty: 3,
          },
          {
            id: 'n3-q3',
            type: 'vocabulary',
            prompt: {
              'pt-BR': 'Qual palavra completa a frase? (Cheguei atrasado à reunião e levei bronca do chefe.)',
              en: 'Which word completes the sentence? (I was late for the meeting and got told off by my boss.)',
            },
            japaneseText: '会議に＿＿して、部長に怒られました。',
            options: [
              { id: 'a', text: sameInEveryLocale('遅刻') },
              { id: 'b', text: sameInEveryLocale('我慢') },
              { id: 'c', text: sameInEveryLocale('得意') },
              { id: 'd', text: sameInEveryLocale('感謝') },
            ],
            correctOptionId: 'a',
            explanation: {
              'pt-BR': '遅刻 (ちこく, chikoku) é chegar atrasado: 会議に遅刻する, atrasar-se para a reunião. 得意 não vira verbo com する, e 我慢 e 感謝 não combinam com levar bronca.',
              en: '遅刻 (ちこく, chikoku) is being late: 会議に遅刻する, to be late for a meeting. 得意 does not take する, and 我慢 and 感謝 make no sense with being told off.',
            },
            tags: ['vocabulário', 'n3'],
            difficulty: 3,
          },
        ],
      },
      {
        id: 'n3-kanji',
        title: { 'pt-BR': 'Leitura de kanji', en: 'Kanji readings' },
        type: 'vocabulary',
        timeLimitMinutes: 4,
        questions: [
          {
            id: 'n3-q4',
            type: 'reading',
            prompt: {
              'pt-BR': 'Como se lê 苦手 (ser fraco em algo)?',
              en: 'How do you read 苦手 (being bad at something)?',
            },
            japaneseText: '苦手',
            options: [
              { id: 'a', text: sameInEveryLocale('くて') },
              { id: 'b', text: sameInEveryLocale('くしゅ') },
              { id: 'c', text: sameInEveryLocale('にがしゅ') },
              { id: 'd', text: sameInEveryLocale('にがて') },
            ],
            correctOptionId: 'd',
            explanation: {
              'pt-BR': '苦手 se lê にがて (nigate). As duas leituras são japonesas (kun\'yomi): 苦 como em 苦い (にがい, amargo) e 手 (て, mão).',
              en: '苦手 is read にがて (nigate). Both readings are Japanese (kun\'yomi): 苦 as in 苦い (にがい, bitter) and 手 (て, hand).',
            },
            tags: ['kanji', 'leituras', 'n3'],
            difficulty: 3,
          },
          {
            id: 'n3-q5',
            type: 'reading',
            prompt: {
              'pt-BR': 'Como se lê 断る (recusar)?',
              en: 'How do you read 断る (to refuse)?',
            },
            japaneseText: '断る',
            options: [
              { id: 'a', text: sameInEveryLocale('ことわる') },
              { id: 'b', text: sameInEveryLocale('たつる') },
              { id: 'c', text: sameInEveryLocale('だんる') },
              { id: 'd', text: sameInEveryLocale('はかる') },
            ],
            correctOptionId: 'a',
            explanation: {
              'pt-BR': '断る se lê ことわる (kotowaru). A leitura chinesa だん aparece em palavras como 判断 (はんだん, julgamento).',
              en: '断る is read ことわる (kotowaru). The Chinese reading だん shows up in words like 判断 (はんだん, judgement).',
            },
            tags: ['kanji', 'leituras', 'n3'],
            difficulty: 3,
          },
          {
            id: 'n3-q6',
            type: 'reading',
            prompt: {
              'pt-BR': 'Como se lê 支店 (filial)?',
              en: 'How do you read 支店 (branch office)?',
            },
            japaneseText: '支店',
            options: [
              { id: 'a', text: sameInEveryLocale('しみせ') },
              { id: 'b', text: sameInEveryLocale('してん') },
              { id: 'c', text: sameInEveryLocale('ささてん') },
              { id: 'd', text: sameInEveryLocale('しでん') },
            ],
            correctOptionId: 'b',
            explanation: {
              'pt-BR': '支店 se lê してん (shiten): as duas leituras são chinesas (on\'yomi). 店 sozinho se lê みせ, mas em palavras compostas costuma ser てん, como em 店員 (てんいん).',
              en: '支店 is read してん (shiten): both readings are Chinese (on\'yomi). On its own 店 is みせ, but in compounds it is usually てん, as in 店員 (てんいん).',
            },
            tags: ['kanji', 'leituras', 'n3'],
            difficulty: 3,
          },
        ],
      },
      {
        id: 'n3-grammar',
        title: { 'pt-BR': 'Gramática', en: 'Grammar' },
        type: 'grammar',
        timeLimitMinutes: 6,
        questions: [
          {
            id: 'n3-q7',
            type: 'grammar',
            prompt: {
              'pt-BR': 'Qual expressão completa a frase? (Pratico todo dia para conseguir entender o noticiário em japonês.)',
              en: 'Which expression completes the sentence? (I practise every day so that I can follow the news in Japanese.)',
            },
            japaneseText: '日本語のニュースが聞き取れる＿＿、毎日練習しています。',
            options: [
              { id: 'a', text: sameInEveryLocale('ために') },
              { id: 'b', text: sameInEveryLocale('ように') },
              { id: 'c', text: sameInEveryLocale('ところ') },
              { id: 'd', text: sameInEveryLocale('ばかり') },
            ],
            correctOptionId: 'b',
            explanation: {
              'pt-BR': '聞き取れる é a forma potencial, algo que não se faz por vontade. Antes de uma meta assim vem ように; ために pede um verbo de ação voluntária (聞き取るために).',
              en: '聞き取れる is the potential form, not something you do at will. A goal like that takes ように; ために needs a verb of will (聞き取るために).',
            },
            tags: ['gramática', 'ように', 'n3'],
            difficulty: 4,
          },
          {
            id: 'n3-q8',
            type: 'grammar',
            prompt: {
              'pt-BR': 'Qual expressão completa a frase? (Graças à professora, que ensinou com cuidado, passei na prova.)',
              en: 'Which expression completes the sentence? (Thanks to my teacher, who taught me carefully, I passed the exam.)',
            },
            japaneseText: '先生が丁寧に教えてくれた＿＿、試験に合格できました。',
            options: [
              { id: 'a', text: sameInEveryLocale('せいで') },
              { id: 'b', text: sameInEveryLocale('くせに') },
              { id: 'c', text: sameInEveryLocale('おかげで') },
              { id: 'd', text: sameInEveryLocale('うちに') },
            ],
            correctOptionId: 'c',
            explanation: {
              'pt-BR': 'おかげで liga uma causa a um resultado bom. せいで é para resultados ruins, くせに é "apesar de" com crítica, e うちに não vem depois do passado.',
              en: 'おかげで links a cause to a good result. せいで is for bad results, くせに is a critical "even though", and うちに does not follow the past tense.',
            },
            tags: ['gramática', 'おかげで', 'n3'],
            difficulty: 3,
          },
          {
            id: 'n3-q9',
            type: 'grammar',
            prompt: {
              'pt-BR': 'Qual expressão completa a frase? (A partir do mês que vem, vou trabalhar na filial de Osaka.) A decisão foi da empresa, não da pessoa.',
              en: 'Which expression completes the sentence? (From next month I will be working at the Osaka branch.) The company made the decision, not the speaker.',
            },
            japaneseText: '来月から大阪の支店で働く＿＿。',
            options: [
              { id: 'a', text: sameInEveryLocale('ことにしました') },
              { id: 'b', text: sameInEveryLocale('ばかりでした') },
              { id: 'c', text: sameInEveryLocale('ところでした') },
              { id: 'd', text: sameInEveryLocale('ことになりました') },
            ],
            correctOptionId: 'd',
            explanation: {
              'pt-BR': 'ことになる diz que algo ficou decidido por outros ou pelas circunstâncias. ことにする seria uma decisão da própria pessoa.',
              en: 'ことになる says something was decided by others or by circumstances. ことにする would be the speaker\'s own decision.',
            },
            tags: ['gramática', 'ことになる', 'n3'],
            difficulty: 4,
          },
          {
            id: 'n3-q10',
            type: 'grammar',
            prompt: {
              'pt-BR': 'Qual expressão completa a frase? (Por mais que eu pratique, não melhoro.)',
              en: 'Which expression completes the sentence? (However much I practise, I do not get any better.)',
            },
            japaneseText: 'いくら練習し＿＿、なかなか上手になりません。',
            options: [
              { id: 'a', text: sameInEveryLocale('ても') },
              { id: 'b', text: sameInEveryLocale('たら') },
              { id: 'c', text: sameInEveryLocale('ながら') },
              { id: 'd', text: sameInEveryLocale('てから') },
            ],
            correctOptionId: 'a',
            explanation: {
              'pt-BR': 'いくら〜ても é "por mais que": いくら練習しても, por mais que eu pratique. たら, ながら e てから não combinam com いくら.',
              en: 'いくら〜ても is "however much": いくら練習しても, however much I practise. たら, ながら and てから do not go with いくら.',
            },
            tags: ['gramática', 'ても', 'n3'],
            difficulty: 3,
          },
        ],
      },
      {
        id: 'n3-reading',
        title: { 'pt-BR': 'Leitura', en: 'Reading' },
        type: 'reading',
        timeLimitMinutes: 6,
        questions: [
          {
            id: 'n3-q11',
            type: 'reading',
            prompt: {
              'pt-BR': 'Leia o texto. Por que a pessoa foi se acostumando?',
              en: 'Read the text. Why did the writer get used to it?',
            },
            japaneseText: '先月から、駅の近くの図書館で週に二回ボランティアをしています。子どもたちに絵本を読んであげる仕事です。はじめは緊張して、うまく読めませんでした。でも、子どもたちが楽しそうに聞いてくれるので、だんだん慣れてきました。来月からは、土曜日にも行くことにしました。',
            options: [
              { id: 'a', text: { 'pt-BR': 'Porque treinou a leitura em casa.', en: 'Because of reading practice at home.' } },
              { id: 'b', text: { 'pt-BR': 'Porque a biblioteca deu um curso.', en: 'Because the library ran a course.' } },
              { id: 'c', text: { 'pt-BR': 'Porque as crianças ouviam contentes.', en: 'Because the children enjoyed listening.' } },
              { id: 'd', text: { 'pt-BR': 'Porque já lia para os irmãos.', en: 'Because of reading to siblings before.' } },
            ],
            correctOptionId: 'c',
            explanation: {
              'pt-BR': '"子どもたちが楽しそうに聞いてくれるので、だんだん慣れてきました": ので dá a causa. As crianças ouviam com cara de quem gostava (楽しそうに), e por isso a pessoa foi se acostumando.',
              en: '"子どもたちが楽しそうに聞いてくれるので、だんだん慣れてきました": ので gives the reason. The children listened as if they enjoyed it (楽しそうに), so the writer slowly got used to it.',
            },
            tags: ['leitura', 'n3'],
            difficulty: 3,
          },
          {
            id: 'n3-q12',
            type: 'reading',
            prompt: {
              'pt-BR': 'Leia o texto. O que a pessoa decidiu fazer?',
              en: 'Read the text. What has the writer decided to do?',
            },
            japaneseText: '先月から、駅の近くの図書館で週に二回ボランティアをしています。子どもたちに絵本を読んであげる仕事です。はじめは緊張して、うまく読めませんでした。でも、子どもたちが楽しそうに聞いてくれるので、だんだん慣れてきました。来月からは、土曜日にも行くことにしました。',
            options: [
              { id: 'a', text: { 'pt-BR': 'Parar no mês que vem.', en: 'Stop next month.' } },
              { id: 'b', text: { 'pt-BR': 'Ir também aos sábados.', en: 'Go on Saturdays as well.' } },
              { id: 'c', text: { 'pt-BR': 'Arrumar um emprego na biblioteca.', en: 'Get a job at the library.' } },
              { id: 'd', text: { 'pt-BR': 'Ler para adultos.', en: 'Read to adults.' } },
            ],
            correctOptionId: 'b',
            explanation: {
              'pt-BR': '"来月からは、土曜日にも行くことにしました": a partir do mês que vem, a pessoa vai também aos sábados; も em 土曜日にも quer dizer "também".',
              en: '"来月からは、土曜日にも行くことにしました": from next month the writer will go on Saturdays too; も in 土曜日にも means "as well".',
            },
            tags: ['leitura', 'n3'],
            difficulty: 3,
          },
        ],
      },
    ],
  },
  {
    id: 'exam-n2-mini',
    slug: 'jlpt-n2-mini',
    title: { 'pt-BR': 'Mini simulado N2', en: 'N2 mini mock exam' },
    level: 'N2',
    description: {
      'pt-BR':
        'Doze questões de vocabulário, kanji, gramática e leitura no nível N2, inspiradas no formato do JLPT. Para quem já lê textos do dia a dia e quer testar o N2.',
      en: 'Twelve questions on vocabulary, kanji, grammar and reading at N2 level, inspired by the JLPT format. For learners who already read everyday texts and want to try N2.',
    },
    estimatedMinutes: 25,
    sections: [
      {
        id: 'n2-vocab',
        title: { 'pt-BR': 'Vocabulário', en: 'Vocabulary' },
        type: 'vocabulary',
        timeLimitMinutes: 5,
        questions: [
          {
            id: 'n2-q1',
            type: 'vocabulary',
            prompt: {
              'pt-BR': 'Qual é o significado de 矛盾 (むじゅん)?',
              en: 'What does 矛盾 (むじゅん) mean?',
            },
            japaneseText: '矛盾',
            reading: 'むじゅん',
            options: [
              { id: 'a', text: { 'pt-BR': 'contradição', en: 'contradiction' } },
              { id: 'b', text: { 'pt-BR': 'compromisso', en: 'commitment' } },
              { id: 'c', text: { 'pt-BR': 'exagero', en: 'exaggeration' } },
              { id: 'd', text: { 'pt-BR': 'cobrança', en: 'reminder to pay' } },
            ],
            correctOptionId: 'a',
            explanation: {
              'pt-BR': '矛盾 (むじゅん, mujun) é contradição: 話に矛盾がある, a história se contradiz. Os kanji são "lança" e "escudo", de uma fábula chinesa.',
              en: '矛盾 (むじゅん, mujun) is a contradiction: 話に矛盾がある, the story contradicts itself. The kanji are "spear" and "shield", from a Chinese fable.',
            },
            tags: ['vocabulário', 'n2'],
            difficulty: 3,
          },
          {
            id: 'n2-q2',
            type: 'vocabulary',
            prompt: {
              'pt-BR': 'Qual palavra completa a frase? (O jogo seguia empatado e teve mais 30 minutos.)',
              en: 'Which word completes the sentence? (The match was still tied, so it went on for 30 more minutes.)',
            },
            japaneseText: '試合は同点のまま決着がつかず、30分＿＿された。',
            options: [
              { id: 'a', text: sameInEveryLocale('削除') },
              { id: 'b', text: sameInEveryLocale('延長') },
              { id: 'c', text: sameInEveryLocale('催促') },
              { id: 'd', text: sameInEveryLocale('矛盾') },
            ],
            correctOptionId: 'b',
            explanation: {
              'pt-BR': '延長 (えんちょう, enchou) é prorrogação: 延長される, ser prorrogado. Nenhuma das outras três palavras fala de tempo.',
              en: '延長 (えんちょう, enchou) is an extension, as in extra time: 延長される, to be extended. None of the other three words has to do with time.',
            },
            tags: ['vocabulário', 'n2'],
            difficulty: 3,
          },
          {
            id: 'n2-q3',
            type: 'vocabulary',
            prompt: {
              'pt-BR': 'Qual palavra completa a frase? (Como não houve resposta, cobrei de novo por e-mail.)',
              en: 'Which word completes the sentence? (There was no reply, so I chased it up again by email.)',
            },
            japaneseText: '返事がないので、もう一度メールで＿＿した。',
            options: [
              { id: 'a', text: sameInEveryLocale('乾燥') },
              { id: 'b', text: sameInEveryLocale('勘違い') },
              { id: 'c', text: sameInEveryLocale('噴火') },
              { id: 'd', text: sameInEveryLocale('催促') },
            ],
            correctOptionId: 'd',
            explanation: {
              'pt-BR': '催促 (さいそく, saisoku) é cobrar que alguém faça algo, como responder ou pagar. 勘違い é engano, 乾燥 é secagem e 噴火 é erupção; nenhum faz sentido com "sem resposta".',
              en: '催促 (さいそく, saisoku) is pressing someone to do something, such as reply or pay. 勘違い is a misunderstanding, 乾燥 is drying and 噴火 is an eruption; none of them makes sense after "no reply".',
            },
            tags: ['vocabulário', 'n2'],
            difficulty: 3,
          },
        ],
      },
      {
        id: 'n2-kanji',
        title: { 'pt-BR': 'Leitura de kanji', en: 'Kanji readings' },
        type: 'vocabulary',
        timeLimitMinutes: 5,
        questions: [
          {
            id: 'n2-q4',
            type: 'reading',
            prompt: {
              'pt-BR': 'Como se lê 険しい (íngreme)?',
              en: 'How do you read 険しい (steep)?',
            },
            japaneseText: '険しい',
            options: [
              { id: 'a', text: sameInEveryLocale('けんしい') },
              { id: 'b', text: sameInEveryLocale('けわしい') },
              { id: 'c', text: sameInEveryLocale('きびしい') },
              { id: 'd', text: sameInEveryLocale('あやしい') },
            ],
            correctOptionId: 'b',
            explanation: {
              'pt-BR': '険しい se lê けわしい (kewashii). きびしい é 厳しい (severo) e あやしい é 怪しい (suspeito); a leitura chinesa けん aparece em 危険 (きけん, perigo).',
              en: '険しい is read けわしい (kewashii). きびしい is 厳しい (strict) and あやしい is 怪しい (suspicious); the Chinese reading けん appears in 危険 (きけん, danger).',
            },
            tags: ['kanji', 'leituras', 'n2'],
            difficulty: 4,
          },
          {
            id: 'n2-q5',
            type: 'reading',
            prompt: {
              'pt-BR': 'Como se lê 補う (suprir, compensar)?',
              en: 'How do you read 補う (to make up for, supplement)?',
            },
            japaneseText: '補う',
            options: [
              { id: 'a', text: sameInEveryLocale('ほう') },
              { id: 'b', text: sameInEveryLocale('つくなう') },
              { id: 'c', text: sameInEveryLocale('おこなう') },
              { id: 'd', text: sameInEveryLocale('おぎなう') },
            ],
            correctOptionId: 'd',
            explanation: {
              'pt-BR': '補う se lê おぎなう (oginau). おこなう é 行う (realizar); a leitura chinesa ほ aparece em 補助 (ほじょ, auxílio).',
              en: '補う is read おぎなう (oginau). おこなう is 行う (to carry out); the Chinese reading ほ appears in 補助 (ほじょ, assistance).',
            },
            tags: ['kanji', 'leituras', 'n2'],
            difficulty: 4,
          },
          {
            id: 'n2-q6',
            type: 'reading',
            prompt: {
              'pt-BR': 'Como se lê 縮む (encolher)?',
              en: 'How do you read 縮む (to shrink)?',
            },
            japaneseText: '縮む',
            options: [
              { id: 'a', text: sameInEveryLocale('ちぢむ') },
              { id: 'b', text: sameInEveryLocale('ちじむ') },
              { id: 'c', text: sameInEveryLocale('しゅくむ') },
              { id: 'd', text: sameInEveryLocale('からむ') },
            ],
            correctOptionId: 'a',
            explanation: {
              'pt-BR': '縮む se lê ちぢむ (chijimu) e se escreve com ぢ: quando um ち é seguido do mesmo som com tenten, escreve-se ぢ e não じ, como em ちぢれる; o mesmo vale para つ, como em つづく. ちじむ tem a mesma pronúncia, mas a grafia está errada. からむ é 絡む (enroscar-se).',
              en: '縮む is read ちぢむ (chijimu) and spelled with ぢ: when a ち is followed by the same sound voiced, it is written ぢ, not じ, as in ちぢれる; the same goes for つ, as in つづく. ちじむ sounds the same but is misspelled. からむ is 絡む (to get tangled).',
            },
            tags: ['kanji', 'leituras', 'n2'],
            difficulty: 4,
          },
        ],
      },
      {
        id: 'n2-grammar',
        title: { 'pt-BR': 'Gramática', en: 'Grammar' },
        type: 'grammar',
        timeLimitMinutes: 7,
        questions: [
          {
            id: 'n2-q7',
            type: 'grammar',
            prompt: {
              'pt-BR': 'Qual expressão completa a frase? (Ele treinou tanto que não tem como perder.)',
              en: 'Which expression completes the sentence? (He trained so hard that there is no way he will lose.)',
            },
            japaneseText: 'あんなに練習したのだから、彼が負ける＿＿。',
            options: [
              { id: 'a', text: sameInEveryLocale('にちがいない') },
              { id: 'b', text: sameInEveryLocale('はずがない') },
              { id: 'c', text: sameInEveryLocale('おそれがある') },
              { id: 'd', text: sameInEveryLocale('ものだ') },
            ],
            correctOptionId: 'b',
            explanation: {
              'pt-BR': 'はずがない é "não tem como": pelo que se sabe (ele treinou muito), perder está fora de questão. にちがいない diria que ele com certeza perde, おそれがある que há risco de perder, e ものだ (o que é natural ou costume) não cabe aqui.',
              en: 'はずがない is "there is no way": from what we know (he trained hard), losing is out of the question. にちがいない would say he will certainly lose, おそれがある that he risks losing, and ものだ (what is natural or customary) does not fit here.',
            },
            tags: ['gramática', 'はずがない', 'n2'],
            difficulty: 4,
          },
          {
            id: 'n2-q8',
            type: 'grammar',
            prompt: {
              'pt-BR': 'Qual expressão completa a frase? (À medida que me acostumei com a vida no Japão, passei a falar japonês com naturalidade.)',
              en: 'Which expression completes the sentence? (As I got used to life in Japan, I began to speak Japanese naturally.)',
            },
            japaneseText: '日本での生活に慣れる＿＿、日本語も自然に話せるようになった。',
            options: [
              { id: 'a', text: sameInEveryLocale('にとって') },
              { id: 'b', text: sameInEveryLocale('として') },
              { id: 'c', text: sameInEveryLocale('につれて') },
              { id: 'd', text: sameInEveryLocale('にしては') },
            ],
            correctOptionId: 'c',
            explanation: {
              'pt-BR': 'につれて liga duas mudanças que andam juntas: uma avança e a outra acompanha. にとって e として vêm depois de substantivos, não de verbos.',
              en: 'につれて links two changes that move together: as one goes on, the other follows. にとって and として follow nouns, not verbs.',
            },
            tags: ['gramática', 'につれて', 'n2'],
            difficulty: 4,
          },
          {
            id: 'n2-q9',
            type: 'grammar',
            prompt: {
              'pt-BR': 'Qual expressão completa a frase? (Ele não fala só inglês: fala chinês e espanhol também.)',
              en: 'Which expression completes the sentence? (He speaks not only English but Chinese and Spanish too.)',
            },
            japaneseText: '彼は英語＿＿、中国語やスペイン語も話せる。',
            options: [
              { id: 'a', text: sameInEveryLocale('のみならず') },
              { id: 'b', text: sameInEveryLocale('をめぐって') },
              { id: 'c', text: sameInEveryLocale('にかんして') },
              { id: 'd', text: sameInEveryLocale('にもとづいて') },
            ],
            correctOptionId: 'a',
            explanation: {
              'pt-BR': '〜のみならず〜も é "não só… mas também", a versão escrita de だけでなく. をめぐって, にかんして e にもとづいて falam do assunto ou da base de algo e não combinam com o も de 中国語やスペイン語も.',
              en: '〜のみならず〜も is "not only… but also", the written form of だけでなく. をめぐって, にかんして and にもとづいて speak of a topic or a basis and do not fit the も in 中国語やスペイン語も.',
            },
            tags: ['gramática', 'のみならず', 'n2'],
            difficulty: 3,
          },
          {
            id: 'n2-q10',
            type: 'grammar',
            prompt: {
              'pt-BR': 'Qual expressão completa a frase? (Dormindo tão pouco, você pode acabar causando um acidente.)',
              en: 'Which expression completes the sentence? (Sleeping this little, you could end up causing an accident.)',
            },
            japaneseText: 'こんなに寝不足では、事故を起こし＿＿。',
            options: [
              { id: 'a', text: sameInEveryLocale('かねる') },
              { id: 'b', text: sameInEveryLocale('がたい') },
              { id: 'c', text: sameInEveryLocale('ようがない') },
              { id: 'd', text: sameInEveryLocale('かねない') },
            ],
            correctOptionId: 'd',
            explanation: {
              'pt-BR': 'かねない avisa que algo ruim pode acontecer. かねる é "não posso fazer", がたい é "difícil de" e ようがない é "não há como"; nenhum serve para um risco.',
              en: 'かねない warns that something bad could happen. かねる is "I cannot do it", がたい is "hard to" and ようがない is "there is no way to"; none of them states a risk.',
            },
            tags: ['gramática', 'かねない', 'n2'],
            difficulty: 4,
          },
        ],
      },
      {
        id: 'n2-reading',
        title: { 'pt-BR': 'Leitura', en: 'Reading' },
        type: 'reading',
        timeLimitMinutes: 8,
        questions: [
          {
            id: 'n2-q11',
            type: 'reading',
            prompt: {
              'pt-BR': 'Leia o texto. Que problema o texto menciona?',
              en: 'Read the text. What problem does the text mention?',
            },
            japaneseText: '駅前の商店街では、今年から毎月第一日曜日に「歩行者天国」を実施している。車が通らないため、子ども連れの家族が安心して買い物を楽しめるようになった。一方で、近くに住む人からは「車で家に帰れなくて不便だ」という声も上がっている。商店街の組合は、時間を短くするなど、住民の意見をもとに改善を検討するという。',
            options: [
              { id: 'a', text: { 'pt-BR': 'As lojas passaram a vender menos.', en: 'The shops sell less now.' } },
              { id: 'b', text: { 'pt-BR': 'Há crianças demais na rua.', en: 'There are too many children in the street.' } },
              { id: 'c', text: { 'pt-BR': 'Moradores não conseguem voltar para casa de carro.', en: 'Residents cannot drive home.' } },
              { id: 'd', text: { 'pt-BR': 'O evento acontece todos os domingos.', en: 'The event is held every Sunday.' } },
            ],
            correctOptionId: 'c',
            explanation: {
              'pt-BR': '"近くに住む人からは「車で家に帰れなくて不便だ」という声も上がっている": quem mora perto reclama que não consegue chegar em casa de carro. O evento é só no primeiro domingo do mês (毎月第一日曜日).',
              en: '"近くに住む人からは「車で家に帰れなくて不便だ」という声も上がっている": people living nearby complain that they cannot drive home. The event is only on the first Sunday of each month (毎月第一日曜日).',
            },
            tags: ['leitura', 'n2'],
            difficulty: 4,
          },
          {
            id: 'n2-q12',
            type: 'reading',
            prompt: {
              'pt-BR': 'Leia o texto. O que a associação dos comerciantes pretende fazer?',
              en: 'Read the text. What does the shopkeepers\' association plan to do?',
            },
            japaneseText: '駅前の商店街では、今年から毎月第一日曜日に「歩行者天国」を実施している。車が通らないため、子ども連れの家族が安心して買い物を楽しめるようになった。一方で、近くに住む人からは「車で家に帰れなくて不便だ」という声も上がっている。商店街の組合は、時間を短くするなど、住民の意見をもとに改善を検討するという。',
            options: [
              { id: 'a', text: { 'pt-BR': 'Cancelar o evento a partir do mês que vem.', en: 'Cancel the event from next month.' } },
              { id: 'b', text: { 'pt-BR': 'Estudar mudanças com base na opinião dos moradores.', en: 'Look into changes based on what residents say.' } },
              { id: 'c', text: { 'pt-BR': 'Fazer o evento todos os fins de semana.', en: 'Hold the event every weekend.' } },
              { id: 'd', text: { 'pt-BR': 'Construir um estacionamento perto das lojas.', en: 'Build a car park near the shops.' } },
            ],
            correctOptionId: 'b',
            explanation: {
              'pt-BR': '"時間を短くするなど、住民の意見をもとに改善を検討する": をもとに é "com base em", e 検討する é estudar uma mudança, não decidir já.',
              en: '"時間を短くするなど、住民の意見をもとに改善を検討する": をもとに is "based on", and 検討する is looking into a change, not deciding it yet.',
            },
            tags: ['leitura', 'n2'],
            difficulty: 4,
          },
        ],
      },
    ],
  },
  {
    id: 'exam-n1-mini',
    slug: 'jlpt-n1-mini',
    title: { 'pt-BR': 'Mini simulado N1', en: 'N1 mini mock exam' },
    level: 'N1',
    description: {
      'pt-BR':
        'Doze questões de vocabulário, kanji, gramática e leitura no nível N1, inspiradas no formato do JLPT. Para quem lê jornal em japonês e quer testar o nível mais alto.',
      en: 'Twelve questions on vocabulary, kanji, grammar and reading at N1 level, inspired by the JLPT format. For learners who read Japanese newspapers and want to try the top level.',
    },
    estimatedMinutes: 25,
    sections: [
      {
        id: 'n1-vocab',
        title: { 'pt-BR': 'Vocabulário', en: 'Vocabulary' },
        type: 'vocabulary',
        timeLimitMinutes: 5,
        questions: [
          {
            id: 'n1-q1',
            type: 'vocabulary',
            prompt: {
              'pt-BR': 'Qual é o significado de 根拠 (こんきょ)?',
              en: 'What does 根拠 (こんきょ) mean?',
            },
            japaneseText: '根拠',
            reading: 'こんきょ',
            options: [
              { id: 'a', text: { 'pt-BR': 'fronteira', en: 'border' } },
              { id: 'b', text: { 'pt-BR': 'desconto', en: 'discount' } },
              { id: 'c', text: { 'pt-BR': 'fundamento, base', en: 'grounds, basis' } },
              { id: 'd', text: { 'pt-BR': 'lembrança', en: 'keepsake' } },
            ],
            correctOptionId: 'c',
            explanation: {
              'pt-BR': '根拠 (こんきょ, konkyo) é o fundamento de uma afirmação: 根拠のない話, uma história sem base.',
              en: '根拠 (こんきょ, konkyo) is what a claim rests on: 根拠のない話, a story with no basis.',
            },
            tags: ['vocabulário', 'n1'],
            difficulty: 4,
          },
          {
            id: 'n1-q2',
            type: 'vocabulary',
            prompt: {
              'pt-BR': 'Qual palavra completa a frase? (A negociação se arrastou, e as duas empresas enfim concordaram em ceder uma à outra.)',
              en: 'Which word completes the sentence? (The talks dragged on, and the two companies finally agreed to meet each other halfway.)',
            },
            japaneseText: '交渉が長引き、両社はついに互いに＿＿することで合意した。',
            options: [
              { id: 'a', text: sameInEveryLocale('譲歩') },
              { id: 'b', text: sameInEveryLocale('誇張') },
              { id: 'c', text: sameInEveryLocale('腐敗') },
              { id: 'd', text: sameInEveryLocale('秩序') },
            ],
            correctOptionId: 'a',
            explanation: {
              'pt-BR': '譲歩 (じょうほ, jouho) é ceder numa negociação. 誇張 é exagero, 腐敗 é apodrecimento ou corrupção, e 秩序 (ordem) não vira verbo com する.',
              en: '譲歩 (じょうほ, jouho) is giving ground in a negotiation. 誇張 is exaggeration, 腐敗 is decay or corruption, and 秩序 (order) does not take する.',
            },
            tags: ['vocabulário', 'n1'],
            difficulty: 4,
          },
          {
            id: 'n1-q3',
            type: 'vocabulary',
            prompt: {
              'pt-BR': 'Qual palavra completa a frase? (O pagamento está atrasado há três meses, e a empresa entrou em contato.)',
              en: 'Which word completes the sentence? (Payment has been held up for three months, and the company got in touch.)',
            },
            japaneseText: '支払いが三か月も＿＿いるので、会社から連絡が来た。',
            options: [
              { id: 'a', text: sameInEveryLocale('廃れて') },
              { id: 'b', text: sameInEveryLocale('紛れて') },
              { id: 'c', text: sameInEveryLocale('滞って') },
              { id: 'd', text: sameInEveryLocale('携わって') },
            ],
            correctOptionId: 'c',
            explanation: {
              'pt-BR': '滞る (とどこおる, todokooru) é ficar parado ou atrasado, e 支払いが滞る é o pagamento atrasar. 携わる pediria に (仕事に携わる), e 廃れる (cair em desuso) e 紛れる não falam de atraso.',
              en: '滞る (とどこおる, todokooru) is to stall or fall behind, and 支払いが滞る is payment falling into arrears. 携わる would need に (仕事に携わる), and 廃れる (to fall out of use) and 紛れる say nothing about delay.',
            },
            tags: ['vocabulário', 'n1'],
            difficulty: 5,
          },
        ],
      },
      {
        id: 'n1-kanji',
        title: { 'pt-BR': 'Leitura de kanji', en: 'Kanji readings' },
        type: 'vocabulary',
        timeLimitMinutes: 5,
        questions: [
          {
            id: 'n1-q4',
            type: 'reading',
            prompt: {
              'pt-BR': 'Como se lê 著しい (acentuado, marcante)?',
              en: 'How do you read 著しい (marked, remarkable)?',
            },
            japaneseText: '著しい',
            options: [
              { id: 'a', text: sameInEveryLocale('ちょしい') },
              { id: 'b', text: sameInEveryLocale('いちじるしい') },
              { id: 'c', text: sameInEveryLocale('あらわしい') },
              { id: 'd', text: sameInEveryLocale('いちじしい') },
            ],
            correctOptionId: 'b',
            explanation: {
              'pt-BR': '著しい se lê いちじるしい (ichijirushii). A leitura chinesa ちょ aparece em 著者 (ちょしゃ, autor).',
              en: '著しい is read いちじるしい (ichijirushii). The Chinese reading ちょ appears in 著者 (ちょしゃ, author).',
            },
            tags: ['kanji', 'leituras', 'n1'],
            difficulty: 5,
          },
          {
            id: 'n1-q5',
            type: 'reading',
            prompt: {
              'pt-BR': 'Como se lê 欺く (enganar)?',
              en: 'How do you read 欺く (to deceive)?',
            },
            japaneseText: '欺く',
            options: [
              { id: 'a', text: sameInEveryLocale('ぎく') },
              { id: 'b', text: sameInEveryLocale('あさむく') },
              { id: 'c', text: sameInEveryLocale('おどむく') },
              { id: 'd', text: sameInEveryLocale('あざむく') },
            ],
            correctOptionId: 'd',
            explanation: {
              'pt-BR': '欺く se lê あざむく (azamuku), com ざ. A leitura chinesa ぎ aparece em 詐欺 (さぎ, fraude).',
              en: '欺く is read あざむく (azamuku), with ざ. The Chinese reading ぎ appears in 詐欺 (さぎ, fraud).',
            },
            tags: ['kanji', 'leituras', 'n1'],
            difficulty: 5,
          },
          {
            id: 'n1-q6',
            type: 'reading',
            prompt: {
              'pt-BR': 'Como se lê 賄う (custear)?',
              en: 'How do you read 賄う (to cover costs)?',
            },
            japaneseText: '賄う',
            options: [
              { id: 'a', text: sameInEveryLocale('まかなう') },
              { id: 'b', text: sameInEveryLocale('わいなう') },
              { id: 'c', text: sameInEveryLocale('まかう') },
              { id: 'd', text: sameInEveryLocale('うまなう') },
            ],
            correctOptionId: 'a',
            explanation: {
              'pt-BR': '賄う se lê まかなう (makanau): 費用を賄う, cobrir as despesas. A leitura chinesa わい aparece em 賄賂 (わいろ, propina).',
              en: '賄う is read まかなう (makanau): 費用を賄う, to cover the costs. The Chinese reading わい appears in 賄賂 (わいろ, bribe).',
            },
            tags: ['kanji', 'leituras', 'n1'],
            difficulty: 5,
          },
        ],
      },
      {
        id: 'n1-grammar',
        title: { 'pt-BR': 'Gramática', en: 'Grammar' },
        type: 'grammar',
        timeLimitMinutes: 7,
        questions: [
          {
            id: 'n1-q7',
            type: 'grammar',
            prompt: {
              'pt-BR': 'Qual expressão completa a frase? (Assim que o sinal tocou, os alunos saíram correndo da sala.)',
              en: 'Which expression completes the sentence? (The moment the bell rang, the students rushed out of the classroom.)',
            },
            japaneseText: 'ベルが鳴る＿＿、生徒たちは教室を飛び出した。',
            options: [
              { id: 'a', text: sameInEveryLocale('をよそに') },
              { id: 'b', text: sameInEveryLocale('とはいえ') },
              { id: 'c', text: sameInEveryLocale('やいなや') },
              { id: 'd', text: sameInEveryLocale('ばこそ') },
            ],
            correctOptionId: 'c',
            explanation: {
              'pt-BR': 'やいなや é "assim que": uma coisa acontece e a outra vem logo em seguida. をよそに vem depois de substantivo, ばこそ pede a forma em ば (鳴ればこそ), e とはいえ ("ainda assim") não faz sentido aqui.',
              en: 'やいなや is "the moment": one thing happens and the next follows at once. をよそに follows a noun, ばこそ needs the ば form (鳴ればこそ), and とはいえ ("even so") makes no sense here.',
            },
            tags: ['gramática', 'やいなや', 'n1'],
            difficulty: 4,
          },
          {
            id: 'n1-q8',
            type: 'grammar',
            prompt: {
              'pt-BR': 'Qual expressão completa a frase? (Estava tão ocupado que não tive tempo nem de almoçar.)',
              en: 'Which expression completes the sentence? (I was so busy I did not even have time for lunch.)',
            },
            japaneseText: '忙しすぎて、昼ご飯を食べる時間＿＿なかった。',
            options: [
              { id: 'a', text: sameInEveryLocale('すら') },
              { id: 'b', text: sameInEveryLocale('なり') },
              { id: 'c', text: sameInEveryLocale('ゆえに') },
              { id: 'd', text: sameInEveryLocale('めく') },
            ],
            correctOptionId: 'a',
            explanation: {
              'pt-BR': 'すら é "nem sequer", com algo tão básico que surpreende faltar. なり, ゆえに e めく não cabem antes de なかった.',
              en: 'すら is "not even", for something so basic it is surprising to lack. なり, ゆえに and めく do not fit before なかった.',
            },
            tags: ['gramática', 'すら', 'n1'],
            difficulty: 4,
          },
          {
            id: 'n1-q9',
            type: 'grammar',
            prompt: {
              'pt-BR': 'Qual expressão completa a frase? (Por causa da neve forte, o jogo teve de ser cancelado.)',
              en: 'Which expression completes the sentence? (Because of heavy snow, the match had to be called off.)',
            },
            japaneseText: '大雪のため、試合は中止＿＿。',
            options: [
              { id: 'a', text: sameInEveryLocale('をきんじえなかった') },
              { id: 'b', text: sameInEveryLocale('にたりなかった') },
              { id: 'c', text: sameInEveryLocale('をよぎなくされた') },
              { id: 'd', text: sameInEveryLocale('にたえなかった') },
            ],
            correctOptionId: 'c',
            explanation: {
              'pt-BR': 'をよぎなくされる é ser forçado pelas circunstâncias: 中止をよぎなくされた, não teve jeito senão cancelar. をきんじえない vem com sentimentos (涙を禁じ得ない), e にたりない e にたえない não combinam com 中止.',
              en: 'をよぎなくされる is being forced by circumstances: 中止をよぎなくされた, there was no choice but to cancel. をきんじえない goes with feelings (涙を禁じ得ない), and にたりない and にたえない do not go with 中止.',
            },
            tags: ['gramática', 'をよぎなくされる', 'n1'],
            difficulty: 5,
          },
          {
            id: 'n1-q10',
            type: 'grammar',
            prompt: {
              'pt-BR': 'Qual expressão completa a frase? (Quando se chega a presidente da empresa, dizem que a agenda é marcada minuto a minuto.)',
              en: 'Which expression completes the sentence? (Once you are company president, they say your schedule is set to the minute.)',
            },
            japaneseText: '社長＿＿、毎日の予定は分単位で決まっているそうだ。',
            options: [
              { id: 'a', text: sameInEveryLocale('きわまりない') },
              { id: 'b', text: sameInEveryLocale('ともなると') },
              { id: 'c', text: sameInEveryLocale('をもって') },
              { id: 'd', text: sameInEveryLocale('ずじまい') },
            ],
            correctOptionId: 'b',
            explanation: {
              'pt-BR': 'ともなると é "quando se chega a": um cargo ou nível alto traz o que vem depois. きわまりない vem depois de adjetivos (失礼きわまりない), ずじまい depois de verbos (言わずじまい), e をもって ("por meio de") não faz sentido aqui.',
              en: 'ともなると is "once you reach": a high position or stage brings what follows. きわまりない follows adjectives (失礼きわまりない), ずじまい follows verbs (言わずじまい), and をもって ("by means of") makes no sense here.',
            },
            tags: ['gramática', 'ともなると', 'n1'],
            difficulty: 5,
          },
        ],
      },
      {
        id: 'n1-reading',
        title: { 'pt-BR': 'Leitura', en: 'Reading' },
        type: 'reading',
        timeLimitMinutes: 8,
        questions: [
          {
            id: 'n1-q11',
            type: 'reading',
            prompt: {
              'pt-BR': 'Leia o texto. Para que as casas são alugadas barato?',
              en: 'Read the text. Why are the houses let cheaply?',
            },
            japaneseText: '近年、地方の小さな町では、空き家を改装して若い世代に貸し出す取り組みが広がっている。家賃を低く抑えることで移住を促す狙いがあるが、課題も少なくない。古い建物は改修費がかさむうえ、仕事が見つからなければ、移り住んだ人もいずれ町を離れざるを得なくなる。住まいを用意するだけでなく、働く場をどう確保するかが問われている。',
            options: [
              { id: 'a', text: { 'pt-BR': 'Para atrair mais turistas para a cidade.', en: 'To bring more tourists to the town.' } },
              { id: 'b', text: { 'pt-BR': 'Para incentivar jovens a se mudarem para a cidade.', en: 'To encourage young people to move to the town.' } },
              { id: 'c', text: { 'pt-BR': 'Para juntar dinheiro para reformar as casas.', en: 'To raise money to repair the houses.' } },
              { id: 'd', text: { 'pt-BR': 'Para vender as casas mais tarde com lucro.', en: 'To sell the houses later at a profit.' } },
            ],
            correctOptionId: 'b',
            explanation: {
              'pt-BR': '"家賃を低く抑えることで移住を促す狙いがある": 狙い é o objetivo, e 移住を促す é incentivar que gente se mude. O texto fala de alugar para a geração mais jovem (若い世代).',
              en: '"家賃を低く抑えることで移住を促す狙いがある": 狙い is the aim, and 移住を促す is encouraging people to move in. The text speaks of letting to the younger generation (若い世代).',
            },
            tags: ['leitura', 'n1'],
            difficulty: 4,
          },
          {
            id: 'n1-q12',
            type: 'reading',
            prompt: {
              'pt-BR': 'Leia o texto. Segundo o texto, qual é o desafio agora?',
              en: 'Read the text. According to the text, what is the challenge now?',
            },
            japaneseText: '近年、地方の小さな町では、空き家を改装して若い世代に貸し出す取り組みが広がっている。家賃を低く抑えることで移住を促す狙いがあるが、課題も少なくない。古い建物は改修費がかさむうえ、仕事が見つからなければ、移り住んだ人もいずれ町を離れざるを得なくなる。住まいを用意するだけでなく、働く場をどう確保するかが問われている。',
            options: [
              { id: 'a', text: { 'pt-BR': 'Construir casas novas no centro.', en: 'Building new houses in the centre.' } },
              { id: 'b', text: { 'pt-BR': 'Baixar ainda mais o aluguel.', en: 'Cutting rents even further.' } },
              { id: 'c', text: { 'pt-BR': 'Proibir a venda de casas antigas.', en: 'Banning the sale of old houses.' } },
              { id: 'd', text: { 'pt-BR': 'Garantir trabalho para quem se muda para lá.', en: 'Making sure newcomers have work.' } },
            ],
            correctOptionId: 'd',
            explanation: {
              'pt-BR': '"住まいを用意するだけでなく、働く場をどう確保するかが問われている": não basta oferecer moradia; a questão é como garantir lugares de trabalho (働く場). Sem trabalho, quem se mudou acaba tendo de ir embora (離れざるを得なくなる).',
              en: '"住まいを用意するだけでなく、働く場をどう確保するかが問われている": offering housing is not enough; the question is how to secure places to work (働く場). Without work, newcomers end up having to leave (離れざるを得なくなる).',
            },
            tags: ['leitura', 'n1'],
            difficulty: 5,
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
