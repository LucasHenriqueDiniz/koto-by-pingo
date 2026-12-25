import type { PathLevel } from '../../types/path';
// .ts extensions let the content check import this file under plain Node.
import { sameInEveryLocale as ja } from '../../strings/locale.ts';
import { cureDolly, nhk } from './furtherReading.ts';

/**
 * Level 1: first words, the noun sentence and the basic particles. Examples are in kana with a space
 * between phrases, the way children's books and beginner textbooks write before kanji come in.
 * Romaji spells particles as they are read: は wa, を o, へ e.
 */

export const level1: PathLevel = {
  id: 'nivel-1',
  badge: '1',
  title: { 'pt-BR': 'Primeiras frases', en: 'First sentences' },
  summary: {
    'pt-BR': 'Cumprimentos, a frase “X は Y です”, perguntas, これ/それ/あれ e as partículas の, も, を, に, へ, で, と e が.',
    en: 'Greetings, the “X は Y です” sentence, questions, これ/それ/あれ and the particles の, も, を, に, へ, で, と and が.',
  },
  tools: [
    { href: '/vocabulario', label: { 'pt-BR': 'Vocabulário', en: 'Vocabulary' } },
    { href: '/guias', label: { 'pt-BR': 'Guias', en: 'Guides' } },
  ],
  steps: [
    // ---------------------------------------------------------------- 1
    {
      kind: 'lesson',
      id: 'primeiras-palavras',
      title: { 'pt-BR': 'Cumprimentos e primeiras palavras', en: 'Greetings and first words' },
      summary: {
        'pt-BR': 'Bom dia, obrigado, com licença, sim e não: frases prontas para usar hoje.',
        en: 'Good morning, thank you, excuse me, yes and no: set phrases to use today.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'Antes da gramática, algumas expressões prontas. Aprenda cada uma como um bloco, do jeito que se aprende “tudo bem?” em português: não precisa analisar as partes.',
        },
        {
          kind: 'table',
          head: ['Expressão', 'Quando usar'],
          rows: [
            ['おはよう ございます', 'bom dia, de manhã; entre amigos, só おはよう'],
            ['こんにちは', 'olá, boa tarde: durante o dia'],
            ['こんばんは', 'boa noite, ao encontrar alguém à noite'],
            ['おやすみなさい', 'boa noite, na hora de dormir'],
            ['ありがとう ございます', 'obrigado (educado); entre amigos, só ありがとう'],
            ['すみません', 'com licença; desculpe; também agradece quando alguém teve trabalho por você'],
            ['はい / いいえ', 'sim / não'],
            ['さようなら', 'tchau, numa despedida mais longa; no dia a dia, amigos dizem じゃあね ou またね'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'おはよう ございます。', romaji: 'ohayou gozaimasu', translation: { 'pt-BR': 'Bom dia.', en: 'Good morning.' } },
            { japanese: 'こんにちは。', romaji: 'konnichiwa', translation: { 'pt-BR': 'Olá. / Boa tarde.', en: 'Hello. / Good afternoon.' } },
            { japanese: 'ありがとう ございます。', romaji: 'arigatou gozaimasu', translation: { 'pt-BR': 'Muito obrigado.', en: 'Thank you very much.' } },
            { japanese: 'すみません。', romaji: 'sumimasen', translation: { 'pt-BR': 'Com licença. / Desculpe.', en: 'Excuse me. / Sorry.' } },
            { japanese: 'はじめまして。', romaji: 'hajimemashite', translation: { 'pt-BR': 'Muito prazer (ao conhecer alguém).', en: 'Nice to meet you (on first meeting).' } },
            {
              japanese: 'よろしく おねがいします。',
              romaji: 'yoroshiku onegaishimasu',
              translation: { 'pt-BR': 'Conto com você. (fecha uma apresentação)', en: 'I look forward to working with you. (closes an introduction)' },
            },
          ],
        },
        {
          kind: 'tip',
          title: 'Por que こんにちは termina em “wa”',
          text: 'こんにちは e こんばんは começaram como frases (“quanto a hoje…”, “quanto a esta noite…”), e nelas は era a partícula de tópico, que se lê “wa”. A escrita ficou: por isso se escreve は e se lê “wa”. Você vai usar essa partícula na próxima lição.',
        },
      ],
      quiz: [
        {
          id: 'saudacoes-q1',
          prompt: { 'pt-BR': 'Você chega ao trabalho de manhã. O que diz?', en: 'You arrive at work in the morning. What do you say?' },
          options: [ja('おはよう ございます'), ja('こんばんは'), ja('おやすみなさい'), ja('さようなら')],
          answer: 0,
          explanation: 'De manhã se diz おはよう ございます. こんばんは é para a noite, おやすみなさい é na hora de dormir e さようなら é despedida.',
        },
        {
          id: 'saudacoes-q2',
          prompt: { 'pt-BR': 'Como se lê こんにちは?', en: 'How do you read こんにちは?' },
          japanese: 'こんにちは',
          options: [ja('konnichiha'), ja('konnichiwa'), ja('konichiwa'), ja('konnichiba')],
          answer: 1,
          explanation: 'O は final se lê “wa”, como a partícula de tópico. E são dois “n”: ん (n) e に (ni), konnichiwa.',
        },
        {
          id: 'saudacoes-q3',
          prompt: { 'pt-BR': 'O que se diz na hora de ir dormir?', en: 'What do you say when going to bed?' },
          options: [ja('こんばんは'), ja('おやすみなさい'), ja('こんにちは'), ja('すみません')],
          answer: 1,
          explanation: 'おやすみなさい é o “boa noite” de quem vai dormir. こんばんは é o “boa noite” de quem chega ou encontra alguém.',
        },
        {
          id: 'saudacoes-q4',
          prompt: { 'pt-BR': 'Você esbarra em alguém na rua. O que diz?', en: 'You bump into someone in the street. What do you say?' },
          options: [ja('すみません'), ja('はじめまして'), ja('おはよう'), ja('いいえ')],
          answer: 0,
          explanation: 'すみません serve para pedir desculpas e para pedir licença. はじめまして é só para quando se conhece alguém.',
        },
        {
          id: 'saudacoes-q5',
          prompt: { 'pt-BR': 'Você acaba de conhecer alguém. Qual é a primeira coisa a dizer?', en: 'You have just met someone. What do you say first?' },
          options: [ja('はじめまして'), ja('おやすみなさい'), ja('さようなら'), ja('いいえ')],
          answer: 0,
          explanation: 'はじめまして (“muito prazer”) abre a primeira conversa. Depois de se apresentar, fecha-se com よろしく おねがいします.',
        },
        {
          id: 'saudacoes-q6',
          prompt: { 'pt-BR': 'O que significa いいえ?', en: 'What does いいえ mean?' },
          japanese: 'いいえ',
          options: [
            { 'pt-BR': 'não', en: 'no' },
            { 'pt-BR': 'sim', en: 'yes' },
            { 'pt-BR': 'obrigado', en: 'thank you' },
            { 'pt-BR': 'bom', en: 'good' },
          ],
          answer: 0,
          explanation: 'いいえ é “não”; はい é “sim”. Cuidado para não confundir com いい (bom).',
        },
      ],
    },
    // ---------------------------------------------------------------- 2
    {
      kind: 'lesson',
      id: 'x-wa-y-desu',
      title: { 'pt-BR': 'X は Y です: a primeira frase', en: 'X は Y です: the first sentence' },
      summary: {
        'pt-BR': 'O tópico com は e o “é / sou” educado com です.',
        en: 'The topic with は and the polite “is / am” with です.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'A frase mais útil do começo tem a forma X は Y です: “quanto a X, é Y”. A partícula は marca o tópico, aquilo de que a frase está falando. です fecha a frase de forma educada e faz o papel de “é”, “sou” ou “são”.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'わたしは がくせいです。', romaji: 'watashi wa gakusei desu', translation: { 'pt-BR': 'Eu sou estudante.', en: 'I am a student.' } },
            { japanese: 'わたしは マリアです。', romaji: 'watashi wa Maria desu', translation: { 'pt-BR': 'Eu sou a Maria.', en: 'I am Maria.' } },
            { japanese: 'わたしは ブラジルじんです。', romaji: 'watashi wa burajirujin desu', translation: { 'pt-BR': 'Eu sou brasileiro(a).', en: 'I am Brazilian.' } },
            { japanese: 'たなかさんは せんせいです。', romaji: 'Tanaka-san wa sensei desu', translation: { 'pt-BR': 'O(A) Tanaka é professor(a).', en: 'Tanaka is a teacher.' } },
            { japanese: 'きょうは にちようびです。', romaji: 'kyou wa nichiyoubi desu', translation: { 'pt-BR': 'Hoje é domingo.', en: 'Today is Sunday.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Escreve は, lê “wa”',
          text: 'Quando は é partícula, ela se lê “wa”. Dentro de palavras continua “ha”: はな (hana, flor). É só ler a frase em voz alta algumas vezes que acostuma.',
        },
        {
          kind: 'paragraph',
          text: 'O japonês não tem artigo (o, a, um) nem plural obrigatório: がくせい pode ser “estudante”, “o estudante” ou “estudantes”. E ele deixa de fora o que já está claro. Se todos sabem que você fala de si, basta がくせいです (“sou estudante”).',
        },
        {
          kind: 'tip',
          title: 'さん é para os outros',
          text: 'さん vai depois do nome de outra pessoa, como “senhor” ou “senhora”, e serve para homens e mulheres. Nunca use さん no seu próprio nome.',
        },
      ],
      quiz: [
        {
          id: 'desu-q1',
          prompt: { 'pt-BR': 'Complete com a partícula certa.', en: 'Fill in the right particle.' },
          japanese: 'わたし＿＿ がくせいです。',
          options: [ja('は'), ja('を'), ja('か'), ja('へ')],
          answer: 0,
          explanation: 'は marca o tópico: “quanto a mim, (sou) estudante”. Na frase X は Y です, o X sempre vem com は.',
        },
        {
          id: 'desu-q2',
          prompt: { 'pt-BR': 'Como se lê a partícula は em わたしは?', en: 'How is the particle は read in わたしは?' },
          options: [ja('wa'), ja('ha'), ja('ba'), ja('a')],
          answer: 0,
          explanation: 'Como partícula, は se lê “wa”: watashi wa.',
        },
        {
          id: 'desu-q3',
          prompt: { 'pt-BR': 'O que significa a frase?', en: 'What does the sentence mean?' },
          japanese: 'たなかさんは せんせいです。',
          options: [
            { 'pt-BR': 'O Tanaka é professor.', en: 'Tanaka is a teacher.' },
            { 'pt-BR': 'Eu sou o Tanaka.', en: 'I am Tanaka.' },
            { 'pt-BR': 'O Tanaka é estudante.', en: 'Tanaka is a student.' },
            { 'pt-BR': 'O professor chama Tanaka?', en: 'Is the teacher called Tanaka?' },
          ],
          answer: 0,
          explanation: 'たなかさん é o tópico (com は) e せんせい é o que se diz dele: “o Tanaka é professor”.',
        },
        {
          id: 'desu-q4',
          prompt: { 'pt-BR': 'Como dizer “Eu sou brasileiro”?', en: 'How do you say “I am Brazilian”?' },
          options: [ja('わたしは ブラジルじんです。'), ja('わたしは ブラジルです。'), ja('わたしを ブラジルじんです。'), ja('ブラジルじんは わたしです。')],
          answer: 0,
          explanation: 'じん depois de um país forma a nacionalidade: ブラジルじん. わたしは ブラジルです fala do país, não da nacionalidade (ao pé da letra, “eu sou o Brasil”), e ブラジルじんは わたしです muda o tópico: “o brasileiro sou eu”.',
        },
        {
          id: 'desu-q5',
          prompt: { 'pt-BR': 'Você se chama Maria. Como se apresenta?', en: 'Your name is Maria. How do you introduce yourself?' },
          options: [ja('わたしは マリアです。'), ja('わたしは マリアさんです。'), ja('マリアさんは わたしです。'), ja('わたしを マリアです。')],
          answer: 0,
          explanation: 'さん é para o nome dos outros, nunca para o seu: わたしは マリアです.',
        },
        {
          id: 'desu-q6',
          prompt: { 'pt-BR': 'Qual é o papel de です no fim da frase?', en: 'What does です do at the end of the sentence?' },
          options: [
            { 'pt-BR': 'Fecha a frase de forma educada, como “é” ou “sou”', en: 'It ends the sentence politely, like “is” or “am”' },
            { 'pt-BR': 'Marca o tópico', en: 'It marks the topic' },
            { 'pt-BR': 'Transforma a frase em pergunta', en: 'It turns the sentence into a question' },
            { 'pt-BR': 'Coloca a frase no passado', en: 'It puts the sentence in the past' },
          ],
          answer: 0,
          explanation: 'です é o “é / sou” educado. Quem marca o tópico é は, e quem faz a pergunta é か, da próxima lição.',
        },
      ],
      furtherReading: [
        nhk(2, 'Apresentar-se com です, e por que わたしは quase sempre some da frase.'),
        cureDolly(3, 'Por que は é “quanto a…” e não “é”. Ela usa だ, a forma informal de です.'),
      ],
    },
    // ---------------------------------------------------------------- 3
    {
      kind: 'lesson',
      id: 'perguntas-e-negacao',
      title: { 'pt-BR': 'Perguntar com か e dizer “não é”', en: 'Asking with か and saying “is not”' },
      summary: {
        'pt-BR': 'Uma partícula no fim faz a pergunta; じゃないです nega.',
        en: 'One particle at the end makes a question; じゃないです negates.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'Para perguntar, ponha か no fim da frase. A ordem das palavras não muda. Na escrita japonesa, o か já faz a pergunta, então a frase termina com 。 e não com ponto de interrogação (em textos informais, aparece ？).',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'がくせいですか。', romaji: 'gakusei desu ka', translation: { 'pt-BR': 'Você é estudante?', en: 'Are you a student?' } },
            { japanese: 'はい、がくせいです。', romaji: 'hai, gakusei desu', translation: { 'pt-BR': 'Sim, sou estudante.', en: 'Yes, I am a student.' } },
            { japanese: 'いいえ、がくせいじゃないです。', romaji: 'iie, gakusei ja nai desu', translation: { 'pt-BR': 'Não, não sou estudante.', en: 'No, I am not a student.' } },
            { japanese: 'たなかさんは せんせいですか。', romaji: 'Tanaka-san wa sensei desu ka', translation: { 'pt-BR': 'O Tanaka é professor?', en: 'Is Tanaka a teacher?' } },
            { japanese: 'おなまえは なんですか。', romaji: 'onamae wa nan desu ka', translation: { 'pt-BR': 'Qual é o seu nome?', en: 'What is your name?' } },
          ],
        },
        {
          kind: 'table',
          head: ['', 'Afirmativa', 'Negativa'],
          rows: [
            ['comum e educada', 'がくせいです', 'がくせいじゃないです'],
            ['mais formal', 'がくせいです', 'がくせいでは ありません'],
          ],
        },
        {
          kind: 'paragraph',
          text: 'じゃないです e では ありません dizem a mesma coisa; では ありません é mais formal e aparece muito em livros e provas. Você também vai ouvir じゃ ありません, no meio do caminho entre as duas.',
        },
        {
          kind: 'tip',
          title: 'なん e なに',
          text: '“O quê” é なに, mas antes de です vira なん: なんですか (o que é?). おなまえ é なまえ (nome) com お, que deixa a palavra educada quando se fala do nome de outra pessoa.',
        },
      ],
      quiz: [
        {
          id: 'pergunta-q1',
          prompt: { 'pt-BR': 'Transforme em pergunta: がくせいです。', en: 'Make it a question: がくせいです。' },
          options: [ja('がくせいですか。'), ja('かがくせいです。'), ja('がくせいかです。'), ja('がくせいでか。')],
          answer: 0,
          explanation: 'か vai no fim da frase, depois de です. Nada mais muda.',
        },
        {
          id: 'pergunta-q2',
          prompt: { 'pt-BR': 'Como dizer “Não sou professor”?', en: 'How do you say “I am not a teacher”?' },
          options: [ja('せんせいじゃないです。'), ja('せんせいですじゃない。'), ja('せんせいないです。'), ja('じゃない せんせいです。')],
          answer: 0,
          explanation: 'A negação de です é じゃないです, que entra no lugar dele: せんせいじゃないです.',
        },
        {
          id: 'pergunta-q3',
          prompt: { 'pt-BR': 'Perguntaram がくせいですか. Você é estudante. O que responde?', en: 'You are asked がくせいですか. You are a student. What do you answer?' },
          options: [ja('はい、がくせいです。'), ja('いいえ、がくせいです。'), ja('はい、がくせいじゃないです。'), ja('はい、がくせいですか。')],
          answer: 0,
          explanation: 'はい (sim) e a frase afirmativa, sem か: はい、がくせいです.',
        },
        {
          id: 'pergunta-q4',
          prompt: { 'pt-BR': 'O que significa a pergunta?', en: 'What does the question mean?' },
          japanese: 'おなまえは なんですか。',
          options: [
            { 'pt-BR': 'Qual é o seu nome?', en: 'What is your name?' },
            { 'pt-BR': 'Onde você mora?', en: 'Where do you live?' },
            { 'pt-BR': 'Meu nome é…', en: 'My name is…' },
            { 'pt-BR': 'Você é estudante?', en: 'Are you a student?' },
          ],
          answer: 0,
          explanation: 'おなまえ é “o nome (de você)”, なん é “o quê”, e か faz a pergunta: “quanto ao seu nome, o que é?”.',
        },
        {
          id: 'pergunta-q5',
          prompt: { 'pt-BR': 'Qual é a forma mais formal de じゃないです?', en: 'Which is the more formal form of じゃないです?' },
          options: [ja('では ありません'), ja('じゃないか'), ja('ないです'), ja('でした')],
          answer: 0,
          explanation: 'では ありません é a negação formal de です. でした é o passado (“era”), não a negação.',
        },
        {
          id: 'pergunta-q6',
          prompt: { 'pt-BR': 'Complete para perguntar se o Tanaka é japonês.', en: 'Complete to ask whether Tanaka is Japanese.' },
          japanese: 'たなかさんは にほんじん＿＿。',
          options: [ja('ですか'), ja('かです'), ja('じゃない'), ja('は')],
          answer: 0,
          explanation: 'です e depois か: にほんじんですか (é japonês?).',
        },
      ],
      furtherReading: [
        nhk(1, 'A pergunta com か, em “onde fica?”. A palavra どこ (onde) é da nossa próxima lição.'),
      ],
    },
    // ---------------------------------------------------------------- 4
    {
      kind: 'lesson',
      id: 'kore-sore-are',
      title: { 'pt-BR': 'これ, それ, あれ: isto, isso, aquilo', en: 'これ, それ, あれ: this, that, that over there' },
      summary: {
        'pt-BR': 'Quatro prefixos que mostram onde as coisas estão: こ, そ, あ e ど.',
        en: 'Four prefixes that say where things are: こ, そ, あ and ど.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'O japonês aponta para as coisas com quatro prefixos: こ (perto de quem fala), そ (perto de quem ouve), あ (longe dos dois) e ど (a pergunta). Com eles se formam três séries de palavras.',
        },
        {
          kind: 'table',
          head: ['', 'こ: perto de mim', 'そ: perto de você', 'あ: longe dos dois', 'ど: pergunta'],
          rows: [
            ['coisa (sozinha)', 'これ isto', 'それ isso', 'あれ aquilo', 'どれ qual?'],
            ['antes de um substantivo', 'この este', 'その esse', 'あの aquele', 'どの qual?'],
            ['lugar', 'ここ aqui', 'そこ aí', 'あそこ lá', 'どこ onde?'],
          ],
        },
        {
          kind: 'paragraph',
          text: 'これ, それ e あれ ficam sozinhos, no lugar da coisa: これは ほんです (isto é um livro). この, その e あの nunca ficam sozinhos: sempre vem um substantivo logo depois, como この ひと (esta pessoa).',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'これは ほんです。', romaji: 'kore wa hon desu', translation: { 'pt-BR': 'Isto é um livro.', en: 'This is a book.' } },
            { japanese: 'それは なんですか。', romaji: 'sore wa nan desu ka', translation: { 'pt-BR': 'O que é isso (perto de você)?', en: 'What is that (near you)?' } },
            { japanese: 'あれは がっこうです。', romaji: 'are wa gakkou desu', translation: { 'pt-BR': 'Aquilo (lá longe) é uma escola.', en: 'That (over there) is a school.' } },
            { japanese: 'この ひとは せんせいです。', romaji: 'kono hito wa sensei desu', translation: { 'pt-BR': 'Esta pessoa é professora.', en: 'This person is a teacher.' } },
            { japanese: 'ここは えきです。', romaji: 'koko wa eki desu', translation: { 'pt-BR': 'Aqui é a estação.', en: 'This is the station.' } },
            { japanese: 'トイレは どこですか。', romaji: 'toire wa doko desu ka', translation: { 'pt-BR': 'Onde fica o banheiro?', en: 'Where is the toilet?' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Português também tem isso',
          text: '“Isto, isso, aquilo” e “aqui, aí, lá” funcionam quase igual: こ é “isto/aqui”, そ é “isso/aí”, あ é “aquilo/lá”. A diferença é que o japonês respeita a regra com mais cuidado, inclusive na fala.',
        },
      ],
      quiz: [
        {
          id: 'kosoado-q1',
          prompt: { 'pt-BR': 'Você está segurando o livro e fala dele. Complete.', en: 'You are holding the book and talking about it. Fill in the gap.' },
          japanese: '＿＿は ほんです。',
          options: [ja('これ'), ja('それ'), ja('あれ'), ja('どれ')],
          answer: 0,
          explanation: 'Perto de quem fala é こ: これ (isto).',
        },
        {
          id: 'kosoado-q2',
          prompt: {
            'pt-BR': 'A outra pessoa segura algo que você não conhece. Como pergunta o que é?',
            en: 'The other person holds something you do not know. How do you ask what it is?',
          },
          options: [ja('それは なんですか。'), ja('これは なんですか。'), ja('あれは なんですか。'), ja('どれは なんですか。')],
          answer: 0,
          explanation: 'Perto de quem ouve é そ: それ (isso). これ seria algo com você, e あれ algo longe dos dois.',
        },
        {
          id: 'kosoado-q3',
          prompt: { 'pt-BR': 'Complete: “Esta pessoa é professora.”', en: 'Fill in: “This person is a teacher.”' },
          japanese: '＿＿ ひとは せんせいです。',
          options: [ja('この'), ja('これ'), ja('ここ'), ja('どの')],
          answer: 0,
          explanation: 'Antes de um substantivo (ひと) vem この. これ fica sozinho, e ここ é lugar.',
        },
        {
          id: 'kosoado-q4',
          prompt: { 'pt-BR': 'Como perguntar “Onde fica o banheiro?”', en: 'How do you ask “Where is the toilet?”' },
          options: [ja('トイレは どこですか。'), ja('トイレは どれですか。'), ja('トイレは なんですか。'), ja('トイレは どのですか。')],
          answer: 0,
          explanation: 'どこ é “onde”. どれ é “qual (destes)”, なん é “o quê”, e どの precisa de um substantivo depois.',
        },
        {
          id: 'kosoado-q5',
          prompt: { 'pt-BR': 'O que significa あそこ?', en: 'What does あそこ mean?' },
          japanese: 'あそこ',
          options: [
            { 'pt-BR': 'lá, longe de nós dois', en: 'over there, far from both of us' },
            { 'pt-BR': 'aí, perto de você', en: 'there, near you' },
            { 'pt-BR': 'aqui', en: 'here' },
            { 'pt-BR': 'onde?', en: 'where?' },
          ],
          answer: 0,
          explanation: 'あ é longe dos dois, e a série dos lugares é ここ, そこ, あそこ, どこ.',
        },
        {
          id: 'kosoado-q6',
          prompt: { 'pt-BR': 'Qual destas palavras precisa de um substantivo logo depois?', en: 'Which of these words needs a noun right after it?' },
          options: [ja('その'), ja('それ'), ja('そこ'), ja('どれ')],
          answer: 0,
          explanation: 'その (esse) vem sempre com um substantivo: その ほん. それ, そこ e どれ ficam sozinhos.',
        },
      ],
      furtherReading: [
        nhk(9, 'Perguntar o que é uma coisa com これ, それ e あれ.'),
        cureDolly(20, 'A lógica de こ, そ, あ e ど. Pare quando chegar em こんな: o resto fica para bem mais tarde.'),
      ],
    },
    // ---------------------------------------------------------------- 5
    {
      kind: 'lesson',
      id: 'particula-no',
      title: { 'pt-BR': 'の: “de”, ligando substantivos', en: 'の: linking nouns' },
      summary: {
        'pt-BR': 'Meu livro, a bolsa do Tanaka, professor de japonês.',
        en: 'My book, Tanaka’s bag, a teacher of Japanese.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'の liga dois substantivos: A の B é “o B de A”. A ordem é a contrária do português: primeiro vem o dono ou a origem, depois a coisa. わたしの ほん é “o livro de mim”, ou seja, “meu livro”.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'わたしの ほん', romaji: 'watashi no hon', translation: { 'pt-BR': 'meu livro', en: 'my book' } },
            { japanese: 'たなかさんの かばん', romaji: 'Tanaka-san no kaban', translation: { 'pt-BR': 'a bolsa do Tanaka', en: 'Tanaka’s bag' } },
            { japanese: 'にほんごの せんせい', romaji: 'nihongo no sensei', translation: { 'pt-BR': 'professor de japonês', en: 'teacher of Japanese' } },
            { japanese: 'ブラジルの コーヒー', romaji: 'Burajiru no koohii', translation: { 'pt-BR': 'café do Brasil', en: 'coffee from Brazil' } },
            { japanese: 'これは わたしの ほんです。', romaji: 'kore wa watashi no hon desu', translation: { 'pt-BR': 'Este é o meu livro.', en: 'This is my book.' } },
            { japanese: 'その かさは だれのですか。', romaji: 'sono kasa wa dare no desu ka', translation: { 'pt-BR': 'De quem é esse guarda-chuva?', en: 'Whose umbrella is that?' } },
          ],
        },
        {
          kind: 'paragraph',
          text: 'Não é só posse. にほんごの せんせい é o professor que ensina japonês, e ブラジルの コーヒー é o café que vem do Brasil. Na maioria das vezes em que um substantivo explica outro, の fica entre eles; algumas palavras compostas já vêm coladas, como ばんごはん (jantar).',
        },
        {
          kind: 'tip',
          title: 'Meu, seu, de quem',
          text: 'わたしの é “meu/minha”, あなたの é “seu/sua” e だれの é “de quem”. Quando a coisa já está clara, ela pode sair: これは わたしのです (isto é meu).',
        },
      ],
      quiz: [
        {
          id: 'no-q1',
          prompt: { 'pt-BR': 'Como dizer “meu livro”?', en: 'How do you say “my book”?' },
          options: [ja('わたしの ほん'), ja('ほんの わたし'), ja('わたしは ほん'), ja('ほん わたしの')],
          answer: 0,
          explanation: 'O dono vem primeiro: わたしの ほん. ほんの わたし seria “o eu do livro”.',
        },
        {
          id: 'no-q2',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'たなかさんの かばん',
          options: [
            { 'pt-BR': 'a bolsa do Tanaka', en: 'Tanaka’s bag' },
            { 'pt-BR': 'o Tanaka da bolsa', en: 'the Tanaka of the bag' },
            { 'pt-BR': 'o Tanaka e a bolsa', en: 'Tanaka and the bag' },
            { 'pt-BR': 'o Tanaka tem uma bolsa?', en: 'Does Tanaka have a bag?' },
          ],
          answer: 0,
          explanation: 'A の B é “o B de A”: a bolsa (かばん) do Tanaka.',
        },
        {
          id: 'no-q3',
          prompt: { 'pt-BR': 'Complete: “De quem é este guarda-chuva?”', en: 'Fill in: “Whose umbrella is this?”' },
          japanese: 'これは だれ＿＿ かさですか。',
          options: [ja('の'), ja('は'), ja('か'), ja('を')],
          answer: 0,
          explanation: 'だれの é “de quem”, e o の liga だれ a かさ: だれの かさ.',
        },
        {
          id: 'no-q4',
          prompt: { 'pt-BR': 'Como dizer “professor de japonês”?', en: 'How do you say “teacher of Japanese”?' },
          options: [ja('にほんごの せんせい'), ja('せんせいの にほんご'), ja('にほんごは せんせい'), ja('にほんご せんせいの')],
          answer: 0,
          explanation: 'Primeiro o que explica, depois a coisa: にほんごの せんせい. せんせいの にほんご seria “o japonês do professor”.',
        },
        {
          id: 'no-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'これは わたしのです。',
          options: [
            { 'pt-BR': 'Isto é meu.', en: 'This is mine.' },
            { 'pt-BR': 'Eu sou isto.', en: 'I am this.' },
            { 'pt-BR': 'Isto é para mim?', en: 'Is this for me?' },
            { 'pt-BR': 'Isto não é meu.', en: 'This is not mine.' },
          ],
          answer: 0,
          explanation: 'わたしの sozinho é “meu”: a coisa ficou de fora porque já está clara.',
        },
        {
          id: 'no-q6',
          prompt: { 'pt-BR': 'Como dizer “café do Brasil”?', en: 'How do you say “coffee from Brazil”?' },
          options: [ja('ブラジルの コーヒー'), ja('コーヒーの ブラジル'), ja('ブラジルは コーヒー'), ja('ブラジルを コーヒー')],
          answer: 0,
          explanation: 'A origem vem primeiro, ligada por の: ブラジルの コーヒー.',
        },
      ],
      furtherReading: [
        nhk(8, 'O の para apresentar alguém: ともだちの あやかさん, “minha amiga Ayaka”.'),
      ],
    },
    // ---------------------------------------------------------------- 6
    {
      kind: 'lesson',
      id: 'particula-mo',
      title: { 'pt-BR': 'も: “também”', en: 'も: “also”' },
      summary: {
        'pt-BR': 'Eu também, este também, eu também não.',
        en: 'Me too, this one too, me neither.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'も significa “também”. Ela entra no lugar do は, nunca junto com ele: わたしも がくせいです (eu também sou estudante). Não existe わたしはも.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'わたしは がくせいです。', romaji: 'watashi wa gakusei desu', translation: { 'pt-BR': 'Eu sou estudante.', en: 'I am a student.' } },
            { japanese: 'たなかさんも がくせいです。', romaji: 'Tanaka-san mo gakusei desu', translation: { 'pt-BR': 'O Tanaka também é estudante.', en: 'Tanaka is a student too.' } },
            { japanese: 'これも わたしの ほんです。', romaji: 'kore mo watashi no hon desu', translation: { 'pt-BR': 'Este também é meu livro.', en: 'This is my book too.' } },
            {
              japanese: 'わたしも にほんじんじゃないです。',
              romaji: 'watashi mo nihonjin ja nai desu',
              translation: { 'pt-BR': 'Eu também não sou japonês.', en: 'I am not Japanese either.' },
            },
          ],
        },
        {
          kind: 'tip',
          title: 'Com negação, “também não”',
          text: 'Numa frase negativa, も vira “também não”: わたしも にほんじんじゃないです (eu também não sou japonês).',
        },
        {
          kind: 'paragraph',
          text: 'も faz o mesmo com を e が: entra no lugar delas (コーヒーも のみます, “bebo café também”). Com as outras partículas, como に e で, ele vem depois: にも, でも.',
        },
      ],
      quiz: [
        {
          id: 'mo-q1',
          prompt: { 'pt-BR': 'Complete: “O Tanaka também é estudante.”', en: 'Fill in: “Tanaka is a student too.”' },
          japanese: 'わたしは がくせいです。たなかさん＿＿ がくせいです。',
          options: [ja('も'), ja('は'), ja('の'), ja('か')],
          answer: 0,
          explanation: 'も é “também” e entra no lugar do は: たなかさんも.',
        },
        {
          id: 'mo-q2',
          prompt: { 'pt-BR': 'Qual frase está certa?', en: 'Which sentence is correct?' },
          options: [ja('わたしも がくせいです。'), ja('わたしはも がくせいです。'), ja('わたしもは がくせいです。'), ja('も わたし がくせいです。')],
          answer: 0,
          explanation: 'も substitui o は. As duas juntas (はも, もは) não existem.',
        },
        {
          id: 'mo-q3',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'これも わたしの ほんです。',
          options: [
            { 'pt-BR': 'Este também é meu livro.', en: 'This is my book too.' },
            { 'pt-BR': 'Este é meu livro.', en: 'This is my book.' },
            { 'pt-BR': 'Este não é meu livro.', en: 'This is not my book.' },
            { 'pt-BR': 'Meu livro também é este?', en: 'Is my book this one too?' },
          ],
          answer: 0,
          explanation: 'これも é “isto também”; o resto da frase é “é meu livro”.',
        },
        {
          id: 'mo-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'わたしも にほんじんじゃないです。',
          options: [
            { 'pt-BR': 'Eu também não sou japonês.', en: 'I am not Japanese either.' },
            { 'pt-BR': 'Eu também sou japonês.', en: 'I am Japanese too.' },
            { 'pt-BR': 'Eu não sou japonês, e você?', en: 'I am not Japanese, are you?' },
            { 'pt-BR': 'Nem todo japonês sou eu.', en: 'Not every Japanese person is me.' },
          ],
          answer: 0,
          explanation: 'も com uma frase negativa é “também não”.',
        },
        {
          id: 'mo-q5',
          prompt: {
            'pt-BR': 'Alguém diz: わたしは ブラジルじんです. Você também é brasileiro. O que responde?',
            en: 'Someone says わたしは ブラジルじんです. You are Brazilian too. What do you answer?',
          },
          options: [ja('わたしも ブラジルじんです。'), ja('わたしは ブラジルじんもです。'), ja('わたしの ブラジルじんです。'), ja('わたしも ブラジルじんですか。')],
          answer: 0,
          explanation: 'も fica logo depois de quem também é: わたしも. わたしは ブラジルじんもです não existe, e com か no fim a resposta virava pergunta.',
        },
      ],
    },
    // ---------------------------------------------------------------- 7
    {
      kind: 'lesson',
      id: 'verbos-e-wo',
      title: { 'pt-BR': 'Verbos em ます e o objeto com を', en: 'ます verbs and the object with を' },
      summary: {
        'pt-BR': 'Como, não como, comi, não comi; e a partícula を.',
        en: 'I eat, I don’t eat, I ate, I didn’t eat; and the particle を.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'Em japonês, o verbo vem no fim da frase. A forma em ます é a educada, a que se usa com quem não é da família ou amigo próximo. Ela muda o final para negar e para ir ao passado.',
        },
        {
          kind: 'table',
          head: ['', 'presente / futuro', 'negativa', 'passado', 'passado negativo'],
          rows: [
            ['comer', 'たべます', 'たべません', 'たべました', 'たべませんでした'],
            ['beber', 'のみます', 'のみません', 'のみました', 'のみませんでした'],
            ['ver', 'みます', 'みません', 'みました', 'みませんでした'],
            ['ler', 'よみます', 'よみません', 'よみました', 'よみませんでした'],
            ['fazer', 'します', 'しません', 'しました', 'しませんでした'],
          ],
        },
        {
          kind: 'paragraph',
          text: 'Não há um futuro separado: たべます é “como” ou “vou comer”, conforme o contexto. A partícula を marca o objeto, a coisa que recebe a ação. Escreve-se を e lê-se “o”. A ordem básica é: quem は, o quê を, verbo.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'パンを たべます。', romaji: 'pan o tabemasu', translation: { 'pt-BR': 'Como pão. / Vou comer pão.', en: 'I eat bread. / I will eat bread.' } },
            { japanese: 'わたしは コーヒーを のみません。', romaji: 'watashi wa koohii o nomimasen', translation: { 'pt-BR': 'Eu não bebo café.', en: 'I don’t drink coffee.' } },
            { japanese: 'きのう えいがを みました。', romaji: 'kinou eiga o mimashita', translation: { 'pt-BR': 'Ontem vi um filme.', en: 'Yesterday I watched a film.' } },
            { japanese: 'しゅくだいを しませんでした。', romaji: 'shukudai o shimasen deshita', translation: { 'pt-BR': 'Não fiz a lição de casa.', en: 'I didn’t do my homework.' } },
            { japanese: 'なにを よみますか。', romaji: 'nani o yomimasu ka', translation: { 'pt-BR': 'O que você vai ler?', en: 'What will you read?' } },
          ],
        },
        {
          kind: 'tip',
          title: 'を só existe como partícula',
          text: 'Hoje を quase só aparece como partícula. O som “o” dentro das palavras se escreve お: おちゃ, おかし.',
        },
      ],
      quiz: [
        {
          id: 'wo-q1',
          prompt: { 'pt-BR': 'Complete: “Como pão.”', en: 'Fill in: “I eat bread.”' },
          japanese: 'パン＿＿ たべます。',
          options: [ja('を'), ja('の'), ja('か'), ja('へ')],
          answer: 0,
          explanation: 'パン é o que se come, o objeto, então leva を.',
        },
        {
          id: 'wo-q2',
          prompt: { 'pt-BR': 'Como se lê a partícula を?', en: 'How is the particle を read?' },
          options: [ja('o'), ja('wa'), ja('e'), ja('n')],
          answer: 0,
          explanation: 'を se lê “o”, igual a お. Por isso o rōmaji escreve “pan o tabemasu”.',
        },
        {
          id: 'wo-q3',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'きのう えいがを みました。',
          options: [
            { 'pt-BR': 'Ontem vi um filme.', en: 'Yesterday I watched a film.' },
            { 'pt-BR': 'Amanhã vou ver um filme.', en: 'Tomorrow I will watch a film.' },
            { 'pt-BR': 'Ontem não vi um filme.', en: 'Yesterday I didn’t watch a film.' },
            { 'pt-BR': 'Ontem fiz um filme.', en: 'Yesterday I made a film.' },
          ],
          answer: 0,
          explanation: 'きのう é “ontem” e みました é o passado de みます (ver).',
        },
        {
          id: 'wo-q4',
          prompt: { 'pt-BR': 'Como dizer “Não bebo café”?', en: 'How do you say “I don’t drink coffee”?' },
          options: [ja('コーヒーを のみません。'), ja('コーヒーを のみました。'), ja('コーヒーを のみませんでした。'), ja('コーヒーを のみます。')],
          answer: 0,
          explanation: 'のみません é a negativa do presente. のみませんでした é “não bebi”, e のみました é “bebi”.',
        },
        {
          id: 'wo-q5',
          prompt: { 'pt-BR': 'O que significa たべませんでした?', en: 'What does たべませんでした mean?' },
          japanese: 'たべませんでした',
          options: [
            { 'pt-BR': 'não comi', en: 'I didn’t eat' },
            { 'pt-BR': 'não como', en: 'I don’t eat' },
            { 'pt-BR': 'comi', en: 'I ate' },
            { 'pt-BR': 'vou comer', en: 'I will eat' },
          ],
          answer: 0,
          explanation: 'ません é a negação e でした leva ao passado: ませんでした é “não (fiz)”.',
        },
        {
          id: 'wo-q6',
          prompt: { 'pt-BR': 'Onde fica o verbo numa frase em japonês?', en: 'Where does the verb go in a Japanese sentence?' },
          options: [
            { 'pt-BR': 'No fim', en: 'At the end' },
            { 'pt-BR': 'No começo', en: 'At the beginning' },
            { 'pt-BR': 'Logo depois do sujeito', en: 'Right after the subject' },
            { 'pt-BR': 'Em qualquer lugar', en: 'Anywhere' },
          ],
          answer: 0,
          explanation: 'O verbo fecha a frase, e as partículas mostram o papel de cada palavra antes dele.',
        },
      ],
      furtherReading: [
        nhk(4, 'Dizer o que você vai fazer, com を e a forma em ます. Os grupos de verbos ficam para o N5.'),
        cureDolly(2, 'O que を faz e por que o “eu” some. Ela usa たべる, a forma do dicionário, no lugar de たべます.'),
      ],
    },
    // ---------------------------------------------------------------- 8
    {
      kind: 'lesson',
      id: 'particulas-ni-e',
      title: { 'pt-BR': 'に e へ: para onde e quando', en: 'に and へ: where to and when' },
      summary: {
        'pt-BR': 'O destino de quem vai, vem ou volta, e a hora em que algo acontece.',
        en: 'The destination of going, coming and returning, and the time something happens.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'に e へ marcam o destino com verbos de movimento: いきます (ir), きます (vir), かえります (voltar). Com destino, as duas funcionam: がっこうに いきます e がっこうへ いきます dizem “vou para a escola”. へ se escreve へ e se lê “e”.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'がっこうに いきます。', romaji: 'gakkou ni ikimasu', translation: { 'pt-BR': 'Vou para a escola.', en: 'I go to school.' } },
            { japanese: 'にほんへ いきます。', romaji: 'Nihon e ikimasu', translation: { 'pt-BR': 'Vou para o Japão.', en: 'I am going to Japan.' } },
            { japanese: 'うちに かえります。', romaji: 'uchi ni kaerimasu', translation: { 'pt-BR': 'Volto para casa.', en: 'I go back home.' } },
          ],
        },
        {
          kind: 'paragraph',
          text: 'に também marca um momento exato: a hora, o dia da semana, a data. Palavras de tempo relativas, como きょう (hoje), あした (amanhã) e まいにち (todo dia), não levam に.',
        },
        {
          kind: 'table',
          head: ['Levam に', 'Não levam に'],
          rows: [
            ['しちじに (às sete)', 'きょう (hoje)'],
            ['にちようびに (no domingo)', 'あした (amanhã)'],
            ['ごがつに (em maio)', 'まいにち (todo dia)'],
          ],
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'しちじに おきます。', romaji: 'shichiji ni okimasu', translation: { 'pt-BR': 'Acordo às sete.', en: 'I get up at seven.' } },
            { japanese: 'にちようびに えいがを みます。', romaji: 'nichiyoubi ni eiga o mimasu', translation: { 'pt-BR': 'No domingo vou ver um filme.', en: 'On Sunday I will watch a film.' } },
            { japanese: 'あした とうきょうに いきます。', romaji: 'ashita Toukyou ni ikimasu', translation: { 'pt-BR': 'Amanhã vou a Tóquio.', en: 'Tomorrow I am going to Tokyo.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Mais uma partícula que muda de som',
          text: 'Como は (wa) e を (o), a partícula へ tem leitura própria: “e”. Dentro de palavras, へ continua “he”: へや (heya, quarto).',
        },
      ],
      quiz: [
        {
          id: 'ni-q1',
          prompt: { 'pt-BR': 'Complete: “Vou para a escola.”', en: 'Fill in: “I go to school.”' },
          japanese: 'がっこう＿＿ いきます。',
          options: [ja('に'), ja('を'), ja('の'), ja('か')],
          answer: 0,
          explanation: 'O destino de いきます leva に (ou へ, que não está entre as opções).',
        },
        {
          id: 'ni-q2',
          prompt: { 'pt-BR': 'Como se lê へ em にほんへ いきます?', en: 'How is へ read in にほんへ いきます?' },
          options: [ja('e'), ja('he'), ja('ha'), ja('we')],
          answer: 0,
          explanation: 'Como partícula, へ se lê “e”: Nihon e ikimasu.',
        },
        {
          id: 'ni-q3',
          prompt: { 'pt-BR': 'Complete: “Acordo às sete.”', en: 'Fill in: “I get up at seven.”' },
          japanese: 'しちじ＿＿ おきます。',
          options: [ja('に'), ja('を'), ja('へ'), ja('の')],
          answer: 0,
          explanation: 'Uma hora exata leva に. へ só marca destino, nunca tempo.',
        },
        {
          id: 'ni-q4',
          prompt: { 'pt-BR': 'Qual frase está certa?', en: 'Which sentence is correct?' },
          options: [
            ja('あした とうきょうに いきます。'),
            ja('あしたに とうきょうに いきます。'),
            ja('あした とうきょうを いきます。'),
            ja('あしたに とうきょう いきます。'),
          ],
          answer: 0,
          explanation: 'あした é tempo relativo e não leva に; o destino とうきょう leva に.',
        },
        {
          id: 'ni-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'うちに かえります。',
          options: [
            { 'pt-BR': 'Volto para casa.', en: 'I go back home.' },
            { 'pt-BR': 'Estou em casa.', en: 'I am at home.' },
            { 'pt-BR': 'Saio de casa.', en: 'I leave home.' },
            { 'pt-BR': 'Compro uma casa.', en: 'I buy a house.' },
          ],
          answer: 0,
          explanation: 'かえります é “voltar”, e に marca para onde: うちに, para casa.',
        },
        {
          id: 'ni-q6',
          prompt: { 'pt-BR': 'Qual destas palavras de tempo leva に?', en: 'Which of these time words takes に?' },
          options: [ja('しちじ'), ja('あした'), ja('きょう'), ja('まいにち')],
          answer: 0,
          explanation: 'しちじ (sete horas) é um momento exato. あした, きょう e まいにち são relativos e ficam sem に.',
        },
      ],
      furtherReading: [
        nhk(6, 'Perguntar se o trem vai para onde você quer, com に.'),
        cureDolly(8, 'に como o alvo da ação, e a diferença para へ. Não fala de horas, e usa いく no lugar de いきます.'),
      ],
    },
    // ---------------------------------------------------------------- 9
    {
      kind: 'lesson',
      id: 'particula-de',
      title: { 'pt-BR': 'で: onde a ação acontece, e com quê', en: 'で: where an action happens, and by what means' },
      summary: {
        'pt-BR': 'Estudo na biblioteca, vou de ônibus, como com hashi.',
        en: 'I study at the library, I go by bus, I eat with chopsticks.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'で marca o lugar onde uma ação acontece. Compare com に: に é para onde você vai, で é onde você faz alguma coisa.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'としょかんで べんきょうします。', romaji: 'toshokan de benkyou shimasu', translation: { 'pt-BR': 'Estudo na biblioteca.', en: 'I study at the library.' } },
            { japanese: 'うちで ばんごはんを たべます。', romaji: 'uchi de bangohan o tabemasu', translation: { 'pt-BR': 'Janto em casa.', en: 'I have dinner at home.' } },
            { japanese: 'としょかんに いきます。', romaji: 'toshokan ni ikimasu', translation: { 'pt-BR': 'Vou à biblioteca.', en: 'I go to the library.' } },
          ],
        },
        {
          kind: 'paragraph',
          text: 'で também marca o meio ou a ferramenta: o transporte (“de ônibus”), o instrumento (“com hashi”) e a língua (“em japonês”).',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'バスで がっこうに いきます。', romaji: 'basu de gakkou ni ikimasu', translation: { 'pt-BR': 'Vou para a escola de ônibus.', en: 'I go to school by bus.' } },
            { japanese: 'はしで たべます。', romaji: 'hashi de tabemasu', translation: { 'pt-BR': 'Como com hashi.', en: 'I eat with chopsticks.' } },
            { japanese: 'にほんごで はなします。', romaji: 'nihongo de hanashimasu', translation: { 'pt-BR': 'Falo em japonês.', en: 'I speak in Japanese.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Estar em um lugar é outra história',
          text: 'Para dizer onde algo ou alguém está (existe), o lugar leva に, não で. Isso aparece na lição do が, com あります e います.',
        },
      ],
      quiz: [
        {
          id: 'de-q1',
          prompt: { 'pt-BR': 'Complete: “Estudo na biblioteca.”', en: 'Fill in: “I study at the library.”' },
          japanese: 'としょかん＿＿ べんきょうします。',
          options: [ja('で'), ja('に'), ja('を'), ja('の')],
          answer: 0,
          explanation: 'Estudar é uma ação, e o lugar de uma ação leva で.',
        },
        {
          id: 'de-q2',
          prompt: { 'pt-BR': 'Complete: “Vou para a escola de ônibus.”', en: 'Fill in: “I go to school by bus.”' },
          japanese: 'バス＿＿ がっこうに いきます。',
          options: [ja('で'), ja('に'), ja('を'), ja('の')],
          answer: 0,
          explanation: 'O meio de transporte leva で: バスで.',
        },
        {
          id: 'de-q3',
          prompt: { 'pt-BR': 'Como dizer “Vou à biblioteca”?', en: 'How do you say “I go to the library”?' },
          options: [ja('としょかんに いきます。'), ja('としょかんで いきます。'), ja('としょかんを いきます。'), ja('としょかんの いきます。')],
          answer: 0,
          explanation: 'Para onde se vai leva に. としょかんで いきます não faz sentido: で é onde uma ação acontece.',
        },
        {
          id: 'de-q4',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'はしで たべます。',
          options: [
            { 'pt-BR': 'Como com hashi.', en: 'I eat with chopsticks.' },
            { 'pt-BR': 'Como hashi.', en: 'I eat chopsticks.' },
            { 'pt-BR': 'Não como com hashi.', en: 'I don’t eat with chopsticks.' },
            { 'pt-BR': 'Compro hashi.', en: 'I buy chopsticks.' },
          ],
          answer: 0,
          explanation: 'で marca o instrumento: com hashi. “Como hashi” seria はしを たべます.',
        },
        {
          id: 'de-q5',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'にほんごで はなします。',
          options: [
            { 'pt-BR': 'Falo em japonês.', en: 'I speak in Japanese.' },
            { 'pt-BR': 'Falo com japoneses.', en: 'I speak with Japanese people.' },
            { 'pt-BR': 'Falo do Japão.', en: 'I talk about Japan.' },
            { 'pt-BR': 'Estudo japonês.', en: 'I study Japanese.' },
          ],
          answer: 0,
          explanation: 'A língua usada leva で: にほんごで, em japonês.',
        },
        {
          id: 'de-q6',
          prompt: { 'pt-BR': 'Complete: “Janto em casa.”', en: 'Fill in: “I have dinner at home.”' },
          japanese: 'うち＿＿ ばんごはんを たべます。',
          options: [ja('で'), ja('に'), ja('を'), ja('へ')],
          answer: 0,
          explanation: 'Jantar é uma ação; o lugar onde ela acontece leva で.',
        },
      ],
      furtherReading: [
        nhk(5, 'Os dois usos de で lado a lado: o meio (pelo rádio) e o lugar (na universidade).'),
        cureDolly('8b', 'A pergunta que cada partícula responde. で vem no fim: “onde foi feito?” e “com quê?”.'),
      ],
    },
    // ---------------------------------------------------------------- 10
    {
      kind: 'lesson',
      id: 'particula-to',
      title: { 'pt-BR': 'と: “e” e “com”', en: 'と: “and” and “with”' },
      summary: {
        'pt-BR': 'Pão e ovo; um filme com um amigo.',
        en: 'Bread and eggs; a film with a friend.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'と liga substantivos: A と B é “A e B”, e a lista está completa (são só esses). と também é “com” alguém: ともだちと いきます, vou com um amigo.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'パンと たまごを たべます。', romaji: 'pan to tamago o tabemasu', translation: { 'pt-BR': 'Como pão e ovo.', en: 'I eat bread and eggs.' } },
            { japanese: 'ペンと ノートを かいました。', romaji: 'pen to nooto o kaimashita', translation: { 'pt-BR': 'Comprei uma caneta e um caderno.', en: 'I bought a pen and a notebook.' } },
            { japanese: 'ともだちと えいがを みます。', romaji: 'tomodachi to eiga o mimasu', translation: { 'pt-BR': 'Vejo um filme com um amigo.', en: 'I watch a film with a friend.' } },
            { japanese: 'かぞくと にほんへ いきます。', romaji: 'kazoku to Nihon e ikimasu', translation: { 'pt-BR': 'Vou ao Japão com a família.', en: 'I am going to Japan with my family.' } },
            { japanese: 'だれと いきますか。', romaji: 'dare to ikimasu ka', translation: { 'pt-BR': 'Com quem você vai?', en: 'Who are you going with?' } },
          ],
        },
        {
          kind: 'tip',
          title: 'Como “e”, と só liga substantivos',
          text: 'Para ligar duas frases (“e então…”), o japonês usa outras formas, como começar a próxima frase com そして. E “sozinho” não usa と: é ひとりで いきます (vou sozinho).',
        },
      ],
      quiz: [
        {
          id: 'to-q1',
          prompt: { 'pt-BR': 'Complete: “Como pão e ovo.”', en: 'Fill in: “I eat bread and eggs.”' },
          japanese: 'パン＿＿ たまごを たべます。',
          options: [ja('と'), ja('を'), ja('か'), ja('へ')],
          answer: 0,
          explanation: 'と liga os dois substantivos: パンと たまご. O を fica só no fim da lista.',
        },
        {
          id: 'to-q2',
          prompt: { 'pt-BR': 'O que significa?', en: 'What does it mean?' },
          japanese: 'ともだちと えいがを みます。',
          options: [
            { 'pt-BR': 'Vejo um filme com um amigo.', en: 'I watch a film with a friend.' },
            { 'pt-BR': 'Vejo um amigo e um filme.', en: 'I see a friend and a film.' },
            { 'pt-BR': 'Meu amigo vê um filme.', en: 'My friend watches a film.' },
            { 'pt-BR': 'Vejo o filme do amigo.', en: 'I watch my friend’s film.' },
          ],
          answer: 0,
          explanation: 'Pela forma, poderia ser “vejo um amigo e um filme”, mas não faz sentido: ともだちと aqui é “com um amigo”, e o que se vê é えいが, com を.',
        },
        {
          id: 'to-q3',
          prompt: { 'pt-BR': 'Como perguntar “Com quem você vai?”', en: 'How do you ask “Who are you going with?”' },
          options: [ja('だれと いきますか。'), ja('だれを いきますか。'), ja('だれの いきますか。'), ja('だれで いきますか。')],
          answer: 0,
          explanation: '“Com quem” é だれと.',
        },
        {
          id: 'to-q4',
          prompt: { 'pt-BR': 'Complete: “Vou ao Japão com a família.”', en: 'Fill in: “I am going to Japan with my family.”' },
          japanese: 'かぞく＿＿ にほんへ いきます。',
          options: [ja('と'), ja('を'), ja('の'), ja('か')],
          answer: 0,
          explanation: 'Com quem se vai leva と: かぞくと.',
        },
        {
          id: 'to-q5',
          prompt: { 'pt-BR': 'Como dizer “Vou sozinho”?', en: 'How do you say “I am going alone”?' },
          options: [ja('ひとりで いきます。'), ja('ひとりと いきます。'), ja('ひとりを いきます。'), ja('ひとりの いきます。')],
          answer: 0,
          explanation: '“Sozinho” é ひとりで. ひとりと seria “com uma pessoa”.',
        },
        {
          id: 'to-q6',
          prompt: { 'pt-BR': 'Como dizer “Comprei uma caneta e um caderno”?', en: 'How do you say “I bought a pen and a notebook”?' },
          options: [ja('ペンと ノートを かいました。'), ja('ペンの ノートを かいました。'), ja('ペンと ノートを かいます。'), ja('ペンを ノートを かいました。')],
          answer: 0,
          explanation: 'と liga os dois, を marca o que foi comprado, e かいました é o passado. ペンの ノート seria “o caderno da caneta”.',
        },
      ],
    },
    // ---------------------------------------------------------------- 11
    {
      kind: 'lesson',
      id: 'particula-ga',
      title: { 'pt-BR': 'が: o sujeito, “há” e “gostar”', en: 'が: the subject, “there is” and “to like”' },
      summary: {
        'pt-BR': 'あります e います, すき, e as perguntas com だれ e なに.',
        en: 'あります and います, すき, and questions with だれ and なに.',
      },
      blocks: [
        {
          kind: 'paragraph',
          text: 'が marca o sujeito: quem faz a ação ou o que existe. A diferença completa entre は e が leva tempo para assentar. Por enquanto, use が nos três casos desta lição e は para dizer de que você está falando.',
        },
        {
          kind: 'paragraph',
          text: 'Primeiro caso: dizer que algo existe. あります é para coisas e plantas; います é para pessoas e animais. O lugar onde algo está leva に.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'へやに テレビが あります。', romaji: 'heya ni terebi ga arimasu', translation: { 'pt-BR': 'Há uma televisão no quarto.', en: 'There is a television in the room.' } },
            { japanese: 'こうえんに いぬが います。', romaji: 'kouen ni inu ga imasu', translation: { 'pt-BR': 'Há um cachorro no parque.', en: 'There is a dog in the park.' } },
            { japanese: 'あした テストが あります。', romaji: 'ashita tesuto ga arimasu', translation: { 'pt-BR': 'Amanhã tem prova.', en: 'There is a test tomorrow.' } },
          ],
        },
        {
          kind: 'paragraph',
          text: 'Segundo caso: gostar e entender. Com すき (gostar), きらい (não gostar) e わかります (entender), a coisa leva が.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'わたしは ねこが すきです。', romaji: 'watashi wa neko ga suki desu', translation: { 'pt-BR': 'Eu gosto de gatos.', en: 'I like cats.' } },
            { japanese: 'にほんごが わかります。', romaji: 'nihongo ga wakarimasu', translation: { 'pt-BR': 'Entendo japonês.', en: 'I understand Japanese.' } },
          ],
        },
        {
          kind: 'paragraph',
          text: 'Terceiro caso: perguntas em que “quem” ou “o quê” é o sujeito. A palavra de pergunta leva が, nunca は, e a resposta também usa が.',
        },
        {
          kind: 'examples',
          items: [
            { japanese: 'だれが きますか。', romaji: 'dare ga kimasu ka', translation: { 'pt-BR': 'Quem vem?', en: 'Who is coming?' } },
            { japanese: 'たなかさんが きます。', romaji: 'Tanaka-san ga kimasu', translation: { 'pt-BR': 'O Tanaka vem.', en: 'Tanaka is coming.' } },
          ],
        },
        {
          kind: 'tip',
          title: 'あります ou います?',
          text: 'Pergunte se o que existe se mexe sozinho: pessoa e animal, います; coisa, planta e evento, あります. Por isso テストが あります: uma prova é um evento. Atenção: o lugar de um evento leva で, como numa ação: がっこうで テストが あります.',
        },
      ],
      quiz: [
        {
          id: 'ga-q1',
          prompt: { 'pt-BR': 'Complete: “Há um cachorro no parque.”', en: 'Fill in: “There is a dog in the park.”' },
          japanese: 'こうえんに いぬ＿＿ います。',
          options: [ja('が'), ja('を'), ja('で'), ja('と')],
          answer: 0,
          explanation: 'O que existe é o sujeito de います, e leva が.',
        },
        {
          id: 'ga-q2',
          prompt: { 'pt-BR': 'Complete: “Há uma televisão no quarto.”', en: 'Fill in: “There is a television in the room.”' },
          japanese: 'へやに テレビが ＿＿。',
          options: [ja('あります'), ja('います'), ja('です'), ja('いきます')],
          answer: 0,
          explanation: 'Uma televisão é uma coisa, então あります. います é para pessoas e animais.',
        },
        {
          id: 'ga-q3',
          prompt: { 'pt-BR': 'Complete: “Eu gosto de gatos.”', en: 'Fill in: “I like cats.”' },
          japanese: 'わたしは ねこ＿＿ すきです。',
          options: [ja('が'), ja('に'), ja('で'), ja('へ')],
          answer: 0,
          explanation: 'Com すき, a coisa de que se gosta leva が.',
        },
        {
          id: 'ga-q4',
          prompt: { 'pt-BR': 'Como perguntar “Quem vem?”', en: 'How do you ask “Who is coming?”' },
          options: [ja('だれが きますか。'), ja('だれは きますか。'), ja('だれを きますか。'), ja('だれで きますか。')],
          answer: 0,
          explanation: 'Quando “quem” é o sujeito, ele leva が. だれは não se usa.',
        },
        {
          id: 'ga-q5',
          prompt: { 'pt-BR': 'Complete: “Amanhã tem prova.”', en: 'Fill in: “There is a test tomorrow.”' },
          japanese: 'あした テスト＿＿ あります。',
          options: [ja('が'), ja('を'), ja('で'), ja('へ')],
          answer: 0,
          explanation: 'O que existe (a prova) leva が, e um evento usa あります.',
        },
        {
          id: 'ga-q6',
          prompt: { 'pt-BR': 'Complete: “Há um cachorro no parque.”', en: 'Fill in: “There is a dog in the park.”' },
          japanese: 'こうえん＿＿ いぬが います。',
          options: [ja('に'), ja('で'), ja('を'), ja('が')],
          answer: 0,
          explanation: 'Para dizer onde uma pessoa, um animal ou uma coisa está, o lugar leva に. で é para o lugar de uma ação (ou de um evento).',
        },
      ],
      furtherReading: [
        nhk(21, 'Dizer onde você está, com います, e a diferença para あります.'),
        nhk(23, 'Dizer do que você gosta, com が すきです.'),
      ],
    },
  ],
};
