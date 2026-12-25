import type { PathLevel } from '../../types/path';
// .ts extensions let the content check import this file under plain Node.
import { sameInEveryLocale as ja } from '../../strings/locale.ts';
import { cureDolly, nhk } from './furtherReading.ts';
import { arrival, bare, build, change, check, examples, hidden, line, mistake, part, pick, stop, text, tip, walk } from './write.ts';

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
    'pt-BR': 'Cumprimentos, a frase “X は Y です”, perguntas, これ/それ/あれ, os números, as horas e as partículas の, も, を, に, へ, で, と e が.',
    en: 'Greetings, the “X は Y です” sentence, questions, これ/それ/あれ, numbers, the time and the particles の, も, を, に, へ, で, と and が.',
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
        'pt-BR': 'Dizer quem você é: o assunto com は, o “sou” no fim com です, e o “eu” que some.',
        en: 'Say who you are: the topic with は, “am” at the end with です, and the “I” that disappears.',
      },
      blocks: [
        text('No fim desta aula você se apresenta em japonês.'),
        examples(
          line('はじめまして。', 'hajimemashite', ['Muito prazer.', 'Nice to meet you.']),
          line('わたしは マリアです。', 'watashi wa Maria desu', ['Eu sou a Maria.', 'I am Maria.']),
        ),
        part('O “sou” fica no fim'),
        text('A frase em japonês é uma caminhada. A chegada diz o que a pessoa é, ou o que acontece.'),
        walk(
          line('わたしは がくせいです。', 'watashi wa gakusei desu', ['Eu sou estudante.', 'I am a student.']),
          stop('topic', 'は', 'assunto', 'わたしは', 'eu', 'Estou falando de mim.'),
          arrival('がくせいです', 'estudante sou', 'がくせい é estudante. です é o “sou” educado, e fecha a frase.'),
        ),
        text('です serve para sou, é, somos e são: não muda com a pessoa.'),
        check(pick('desu-c1', ['きょう é hoje, にちようび é domingo. Como se diz “Hoje é domingo”?', 'きょう is today, にちようび is Sunday. How do you say “Today is Sunday”?'], ['きょうは にちようびです。', 'きょうは です にちようび。', 'ですは きょう にちようび。'], 'です fica na chegada.', { spoken: { japanese: 'きょうは にちようびです。' } })),
        part('A placa は diz o assunto'),
        text('は vem colada depois da palavra e avisa: “é disto que vou falar”. Como placa, ela se lê “wa”. Dentro de uma palavra continua “ha”, como em はな (flor).'),
        walk(
          line('たなかさんは せんせいです。', 'Tanaka-san wa sensei desu', ['O(A) Tanaka é professor(a).', 'Tanaka is a teacher.']),
          stop('topic', 'は', 'assunto', 'たなかさんは', 'Tanaka', 'Agora o assunto é o Tanaka. さん vai no nome dos outros, nunca no seu.'),
          arrival('せんせいです', 'professor é', 'O que ele é: professor.'),
        ),
        mistake('Achar que は quer dizer “é”. Quem faz esse papel é です.'),
        check(pick('desu-c2', ['Ponha a placa: “Eu sou brasileiro.”', 'Put the sign: “I am Brazilian.”'], ['は', 'です', 'さん'], 'ブラジル é Brasil; com じん no fim, é a pessoa de lá.', { japanese: 'わたし＿＿ ブラジルじんです。', spoken: { japanese: 'わたしは ブラジルじんです。' } })),
        part('O assunto pode sumir'),
        text('Você já faz isso: diz “sou estudante”, sem o “eu”. No japonês é ainda mais comum. A placa continua ali, escondida.'),
        walk(
          line('がくせいです。', 'gakusei desu', ['Sou estudante.', 'I am a student.']),
          hidden('わたしは', 'は', '(eu)', 'Ninguém falou, mas todos sabem de quem é a conversa.'),
          arrival('がくせいです', 'estudante sou', 'Uma frase inteira, com uma palavra e です.'),
        ),
        text('Uma diferença: “sou” já conta que é você. です não conta: pode ser eu, você ou o Tanaka. Quem responde é a conversa.'),
        check(pick('desu-c3', ['Perguntam a você sobre o Tanaka, e você responde: せんせいです。 Quem é professor?', 'You are asked about Tanaka, and you answer: せんせいです。 Who is a teacher?'], [['O Tanaka', 'Tanaka'], ['Você', 'You'], ['Quem perguntou', 'The person who asked']], 'A pergunta era sobre ele, então o assunto escondido é ele.')),
      ],
      quiz: [
        pick('desu-q1', ['Complete com a placa certa.', 'Fill in the right sign.'], ['は', 'を', 'か', 'へ'], 'は marca o assunto: “quanto a mim, sou estudante”.', { japanese: 'わたし＿＿ がくせいです。', spoken: { japanese: 'わたしは がくせいです。' } }),
        pick('desu-q2', ['Como se lê は em わたしは?', 'How is は read in わたしは?'], ['wa', 'ha', 'ba', 'a'], 'Como placa, は se lê “wa”: watashi wa.'),
        pick('desu-q3', ['O que significa a frase?', 'What does the sentence mean?'], [['O Tanaka é professor.', 'Tanaka is a teacher.'], ['Eu sou o Tanaka.', 'I am Tanaka.'], ['O Tanaka é estudante.', 'Tanaka is a student.'], ['O professor se chama Tanaka?', 'Is the teacher called Tanaka?']], 'たなかさん é o assunto (com は) e せんせい é o que se diz dele.', { japanese: 'たなかさんは せんせいです。', spoken: { japanese: 'たなかさんは せんせいです。' } }),
        pick('desu-q4', ['Como dizer “Eu sou brasileiro”?', 'How do you say “I am Brazilian”?'], ['わたしは ブラジルじんです。', 'わたしは ブラジルです。', 'わたしを ブラジルじんです。', 'わたしは です ブラジルじん。'], 'じん depois de um país forma a nacionalidade: ブラジルじん. Sem じん, a frase fala do país.', { spoken: { japanese: 'わたしは ブラジルじんです。' } }),
        build('desu-q7', ['Você é a Maria. Apresente-se: “Eu sou a Maria.”', 'You are Maria. Introduce yourself: “I am Maria.”'], ['わたしは', 'マリアです。'], ['マリアさんです。', 'わたしを'], 'さん é só para o nome dos outros.', { spoken: { japanese: 'わたしは マリアです。' }, also: [['マリアです。']] }),
        build('desu-q8', ['Diga: “O Tanaka é professor.”', 'Say: “Tanaka is a teacher.”'], ['たなかさんは', 'せんせいです。'], ['せんせいは', 'わたしは'], 'O assunto é o Tanaka, e です fecha a frase.', { spoken: { japanese: 'たなかさんは せんせいです。' } }),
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
        tip('Sem “o”, “a” e “um”', 'O japonês não tem artigo, e o plural quase nunca aparece: ほん pode ser “livro”, “o livro”, “um livro” ou “livros”. Quem diz qual é a conversa.'),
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
      id: 'numeros-e-horas',
      added: '2026-12-26',
      title: { 'pt-BR': 'なんじ: números até 12 e as horas', en: 'なんじ: numbers up to 12 and the time' },
      summary: {
        'pt-BR': 'Contar de 1 a 12, perguntar e dizer as horas, e “e meia” com はん.',
        en: 'Count from 1 to 12, ask and tell the time, and “half past” with はん.',
      },
      blocks: [
        text('No fim desta aula você pergunta e responde as horas.'),
        examples(
          line('いま なんじですか。', 'ima nanji desu ka', ['Que horas são agora?', 'What time is it now?']),
          line('さんじです。', 'sanji desu', ['São três horas.', 'It is three o’clock.']),
        ),
        part('De 1 a 12'),
        text('Toque para ouvir. Depois do dez, é só somar: 11 é “dez-um”.'),
        {
          kind: 'numbers',
          items: [
            { label: '1', japanese: 'いち', romaji: 'ichi' }, { label: '2', japanese: 'に', romaji: 'ni' }, { label: '3', japanese: 'さん', written: '三', romaji: 'san' },
            { label: '4', japanese: 'よん', romaji: 'yon' }, { label: '5', japanese: 'ご', romaji: 'go' }, { label: '6', japanese: 'ろく', romaji: 'roku' },
            { label: '7', japanese: 'なな', romaji: 'nana' }, { label: '8', japanese: 'はち', romaji: 'hachi' }, { label: '9', japanese: 'きゅう', romaji: 'kyuu' },
            { label: '10', japanese: 'じゅう', romaji: 'juu' }, { label: '11', japanese: 'じゅういち', romaji: 'juuichi' }, { label: '12', japanese: 'じゅうに', romaji: 'juuni' },
          ],
        },
        text('O 4, o 7 e o 9 mudam de nome em algumas palavras. As horas são uma delas.'),
        part('A hora é número + じ'),
        text('さん e じ: さんじ, três horas. Três horários mudam o número:'),
        {
          kind: 'numbers',
          items: [
            { label: '4h', japanese: 'よじ', romaji: 'yoji', odd: true }, { label: '7h', japanese: 'しちじ', romaji: 'shichiji', odd: true }, { label: '9h', japanese: 'くじ', romaji: 'kuji', odd: true },
          ],
        },
        check(pick('hora-c1', ['Que horas são?', 'What time is it?'], ['よじ', 'よんじ', 'しじ'], '4 horas é よじ.', { clock: [4, 0], spoken: { japanese: 'よじ' } })),
        part('E meia: はん'),
        text('Ponha はん (metade) depois da hora: さんじはん, três e meia.'),
        check(pick('hora-c2', ['Que horas são?', 'What time is it?'], ['しちじはん', 'しちはんじ', 'はんしちじ'], 'Primeiro a hora, depois はん.', { clock: [7, 30], spoken: { japanese: 'しちじはん' } })),
        tip('Para perguntar a alguém', 'Comece com すみません (com licença): すみません、いま なんじですか。'),
      ],
      quiz: [
        pick('hora-q1', ['Que número é este?', 'Which number is this?'], ['11', '12', '10', '1'], 'じゅう (dez) e いち (um): onze.', { japanese: 'じゅういち', spoken: { japanese: 'じゅういち' } }),
        pick('hora-q2', ['Que horas são?', 'What time is it?'], ['くじ', 'きゅうじ', 'ごじ', 'じゅうじ'], '9 horas é くじ: aqui o 9 muda de きゅう para く.', { clock: [9, 0], spoken: { japanese: 'くじ' } }),
        pick('hora-q3', ['Que horas são?', 'What time is it?'], ['ろくじはん', 'ろくじ', 'しちじはん', 'はんろくじ'], 'ろくじ e はん depois: seis e meia.', { clock: [6, 30], spoken: { japanese: 'ろくじはん' } }),
        pick('hora-q4', ['O que significa a pergunta?', 'What does the question mean?'], [['Que horas são agora?', 'What time is it now?'], ['O que é isto?', 'What is this?'], ['Que dia é hoje?', 'What day is it today?'], ['Onde fica?', 'Where is it?']], 'なんじ é “que horas”: なん (que) e じ (hora). いま é “agora”.', { japanese: 'いま なんじですか。', spoken: { japanese: 'いま なんじですか。' } }),
        build('hora-q5', ['テスト é prova. Diga: “A prova é às nove.”', 'テスト is a test. Say: “The test is at nine.”'], ['テストは', 'くじです。'], ['きゅうじです。', 'テストを'], '9 horas é くじ, e です fecha a frase.', { spoken: { japanese: 'テストは くじです。' } }),
        build('hora-q6', ['Pergunte a alguém: “Com licença, que horas são agora?”', 'Ask someone: “Excuse me, what time is it now?”'], ['すみません、', 'いま', 'なんじですか。'], ['なんですか。'], 'なんじ pergunta a hora. なんですか seria “o que é?”.', { spoken: { japanese: 'すみません、いま なんじですか。' } }),
      ],
    },
    // ---------------------------------------------------------------- 6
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
    // ---------------------------------------------------------------- 7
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
    // ---------------------------------------------------------------- 8
    {
      kind: 'lesson',
      id: 'verbos-e-wo',
      title: { 'pt-BR': 'Verbos em ます e o objeto com を', en: 'ます verbs and the object with を' },
      summary: {
        'pt-BR': 'Como, não como, o que você lê?: o verbo na chegada e a placa を.',
        en: 'I eat, I don’t eat, what do you read?: the verb at the arrival, and the sign を.',
      },
      blocks: [
        text('No fim desta aula você diz o que faz e o que não faz.'),
        examples(
          line('なにを よみますか。', 'nani o yomimasu ka', ['O que você vai ler?', 'What will you read?']),
          line('ほんを よみます。', 'hon o yomimasu', ['Vou ler um livro.', 'I will read a book.']),
        ),
        part('A ação fica na chegada'),
        text('Em português: “como pão”. Em japonês, a ação espera o fim: “pão como”.'),
        walk(
          line('わたしは パンを たべます。', 'watashi wa pan o tabemasu', ['Eu como pão.', 'I eat bread.']),
          stop('topic', 'は', 'assunto', 'わたしは', 'eu', 'Estou falando de mim.'),
          stop('object', 'を', 'o que se come', 'パンを', 'pão', 'を marca aquilo que recebe a ação. Lê-se “o”.'),
          arrival('たべます', 'como', 'A ação. O final ます é educado, como o です.'),
        ),
        text('O verbo não muda com a pessoa: たべます é como, come, comemos e comem. E serve também para o futuro: “vou comer”.'),
        check(pick('wo-c1', ['コーヒー é café, のみます é beber. Como se diz “Bebo café”?', 'コーヒー is coffee, のみます is to drink. How do you say “I drink coffee”?'], ['コーヒーを のみます。', 'のみます コーヒーを。', 'コーヒーは のみますを。'], 'O café leva を, e a ação fica no fim.', { spoken: { japanese: 'コーヒーを のみます。' } })),
        part('Para dizer “não”: ません'),
        text('Só a chegada muda: ます vira ません.'),
        change(['たべます', 'たべません', 'como, não como'], ['のみます', 'のみません', 'bebo, não bebo'], ['みます', 'みません', 'vejo, não vejo'], ['よみます', 'よみません', 'leio, não leio'], ['します', 'しません', 'faço, não faço']),
        examples(line('わたしは コーヒーを のみません。', 'watashi wa koohii o nomimasen', ['Eu não bebo café.', 'I don’t drink coffee.'])),
        mistake('Procurar uma palavra para “não” antes do verbo. Em japonês, o “não” é o final do verbo.'),
        check(pick('wo-c2', ['えいが é filme. Como se diz “Não vejo filmes”?', 'えいが is film. How do you say “I don’t watch films”?'], ['えいがを みません。', 'えいがを みます。', 'いいえ えいがを みます。'], 'み fica, e ます vira ません.', { spoken: { japanese: 'えいがを みません。' } })),
        tip('を só existe como placa', 'Hoje を quase só aparece como partícula. O som “o” dentro das palavras se escreve お: おちゃ, おかし.'),
      ],
      quiz: [
        pick('wo-q1', ['Complete: “Como pão.”', 'Fill in: “I eat bread.”'], ['を', 'の', 'か', 'へ'], 'O pão recebe a ação, então leva を.', { japanese: 'パン＿＿ たべます。', spoken: { japanese: 'パンを たべます。' } }),
        pick('wo-q2', ['Como se lê a partícula を?', 'How is the particle を read?'], ['o', 'wa', 'e', 'n'], 'を se lê “o”, igual a お: pan o tabemasu.'),
        pick('wo-q6', ['Onde fica o verbo numa frase em japonês?', 'Where does the verb go in a Japanese sentence?'], [['No fim', 'At the end'], ['No começo', 'At the beginning'], ['Logo depois do assunto', 'Right after the topic'], ['Em qualquer lugar', 'Anywhere']], 'O verbo é a chegada, e fecha a frase.'),
        pick('wo-q7', ['O que significa?', 'What does it mean?'], [['O que você vai ler?', 'What will you read?'], ['Você vai ler?', 'Will you read?'], ['Que livro é este?', 'Which book is this?'], ['Não vou ler.', 'I won’t read.']], 'なに é “o quê”, leva を porque é o que se lê, e か faz a pergunta.', { japanese: 'なにを よみますか。', spoken: { japanese: 'なにを よみますか。' } }),
        build('wo-q4', ['Diga: “Eu não bebo café.”', 'Say: “I don’t drink coffee.”'], ['わたしは', 'コーヒーを', 'のみません。'], ['のみます。', 'コーヒーか'], 'O café leva を, e ません diz o “não”.', { spoken: { japanese: 'わたしは コーヒーを のみません。' }, also: [['コーヒーを', 'のみません。'], ['コーヒーを', 'わたしは', 'のみません。']] }),
        build('wo-q8', ['しゅくだい é lição de casa. Diga: “Vou fazer a lição de casa.”', 'しゅくだい is homework. Say: “I will do my homework.”'], ['しゅくだいを', 'します。'], ['しません。', 'しゅくだいは'], 'します é fazer, e a lição leva を.', { spoken: { japanese: 'しゅくだいを します。' } }),
      ],
      furtherReading: [
        nhk(4, 'Dizer o que você vai fazer, com を e a forma em ます. Os grupos de verbos ficam para o N5.'),
        cureDolly(2, 'O que を faz e por que o “eu” some. Ela usa たべる, a forma do dicionário, no lugar de たべます.'),
      ],
    },
    {
      kind: 'lesson',
      id: 'ontem-mashita',
      added: '2026-12-26',
      title: { 'pt-BR': 'ました: ontem comi, ontem não comi', en: 'ました: I ate, I didn’t eat' },
      summary: {
        'pt-BR': 'O passado dos verbos em ます: vi um filme, não fiz a lição.',
        en: 'The past of ます verbs: I watched a film, I didn’t do my homework.',
      },
      blocks: [
        text('No fim desta aula você conta o que fez ontem.'),
        examples(
          line('きのう なにを しましたか。', 'kinou nani o shimashita ka', ['O que você fez ontem?', 'What did you do yesterday?']),
          line('えいがを みました。', 'eiga o mimashita', ['Vi um filme.', 'I watched a film.']),
        ),
        part('Já foi: ます vira ました'),
        walk(
          line('きのう えいがを みました。', 'kinou eiga o mimashita', ['Ontem vi um filme.', 'Yesterday I watched a film.']),
          bare('quando', 'きのう', 'ontem', 'きのう não leva placa. Palavras como ontem, hoje e amanhã ficam sozinhas.'),
          stop('object', 'を', 'o que se vê', 'えいがを', 'filme', 'A placa é a mesma de antes.'),
          arrival('みました', 'vi', 'み continua. ました diz que já aconteceu.'),
        ),
        text('É um final só para todas as pessoas: みました é vi, viu, vimos e viram.'),
        check(pick('mashita-c1', ['Como se diz “Comi pão”?', 'How do you say “I ate bread”?'], ['パンを たべました。', 'パンを たべます。', 'パンを たべません。'], 'たべます, como. たべました, comi.', { spoken: { japanese: 'パンを たべました。' } })),
        part('Não foi: ませんでした'),
        text('Pegue o “não” que você já sabe, ません, e ponha でした no fim.'),
        change(['たべません', 'たべませんでした', 'não como, não comi'], ['しません', 'しませんでした', 'não faço, não fiz']),
        examples(line('しゅくだいを しませんでした。', 'shukudai o shimasen deshita', ['Não fiz a lição de casa.', 'I didn’t do my homework.'])),
        text('でした também é o passado de です: がくせいでした é “eu era estudante”.'),
        check(pick('mashita-c2', ['Como se diz “Não bebi café”?', 'How do you say “I didn’t drink coffee”?'], ['コーヒーを のみませんでした。', 'コーヒーを のみません。', 'コーヒーを のみました。'], 'ません é “não”, e でした leva ao passado.', { spoken: { japanese: 'コーヒーを のみませんでした。' } })),
      ],
      quiz: [
        pick('mashita-q1', ['O que significa?', 'What does it mean?'], [['Ontem vi um filme.', 'Yesterday I watched a film.'], ['Amanhã vou ver um filme.', 'Tomorrow I will watch a film.'], ['Ontem não vi um filme.', 'Yesterday I didn’t watch a film.'], ['Ontem fiz um filme.', 'Yesterday I made a film.']], 'きのう é “ontem”, e みました é o passado de みます.', { japanese: 'きのう えいがを みました。', spoken: { japanese: 'きのう えいがを みました。' } }),
        pick('mashita-q2', ['O que significa?', 'What does it mean?'], [['não comi', 'I didn’t eat'], ['não como', 'I don’t eat'], ['comi', 'I ate'], ['vou comer', 'I will eat']], 'ません é o “não”, e でした leva ao passado.', { japanese: 'たべませんでした', spoken: { japanese: 'たべませんでした' } }),
        pick('mashita-q3', ['Qual é o passado de よみます (ler)?', 'What is the past of よみます (to read)?'], ['よみました', 'よみませんでした', 'よみます', 'よみません'], 'ます vira ました.', { spoken: { japanese: 'よみました' } }),
        pick('mashita-q4', ['Complete: “Ontem não fiz a lição de casa.”', 'Fill in: “I didn’t do my homework yesterday.”'], ['しませんでした', 'しません', 'しました', 'します'], 'きのう é ontem, e o “não” do passado é ませんでした.', { japanese: 'きのう しゅくだいを ＿＿。', spoken: { japanese: 'きのう しゅくだいを しませんでした。' } }),
        build('mashita-q5', ['Diga: “Ontem li um livro.”', 'Say: “Yesterday I read a book.”'], ['きのう', 'ほんを', 'よみました。'], ['よみます。', 'ほんは'], 'O livro leva を, e ました diz que já foi.', { spoken: { japanese: 'きのう ほんを よみました。' }, also: [['ほんを', 'きのう', 'よみました。']] }),
        build('mashita-q6', ['Pergunte: “O que você fez ontem?”', 'Ask: “What did you do yesterday?”'], ['きのう', 'なにを', 'しましたか。'], ['しますか。', 'なには'], 'なに leva を, porque é o que se faz. しましたか pergunta sobre o passado.', { spoken: { japanese: 'きのう なにを しましたか。' }, also: [['なにを', 'きのう', 'しましたか。']] }),
      ],
    },
    // ---------------------------------------------------------------- 9
    {
      kind: 'lesson',
      id: 'particulas-ni-e',
      title: { 'pt-BR': 'に e へ: para onde e quando', en: 'に and へ: where to and when' },
      summary: {
        'pt-BR': 'Vou para a escola, acordo às sete: に marca o ponto de chegada e a hora do relógio.',
        en: 'I go to school, I get up at seven: に marks the destination and the time on the clock.',
      },
      blocks: [
        text('No fim desta aula você diz aonde vai e a que horas.'),
        examples(
          line('がっこうに いきます。', 'gakkou ni ikimasu', ['Vou para a escola.', 'I go to school.']),
          line('しちじに おきます。', 'shichiji ni okimasu', ['Acordo às sete.', 'I get up at seven.']),
        ),
        part('に: o ponto onde você chega'),
        walk(
          line('あした とうきょうに いきます。', 'ashita Toukyou ni ikimasu', ['Amanhã vou a Tóquio.', 'Tomorrow I am going to Tokyo.']),
          bare('quando', 'あした', 'amanhã', 'Sem placa: amanhã depende do dia em que se fala.'),
          stop('place', 'に', 'para onde', 'とうきょうに', 'Tóquio', 'に é o ponto onde a viagem termina.'),
          arrival('いきます', 'vou', 'いきます é ir. O destino é に.'),
        ),
        text('Três verbos andam com essa placa: いきます (ir), きます (vir) e かえります (voltar).'),
        examples(line('うちに かえります。', 'uchi ni kaerimasu', ['Volto para casa.', 'I go back home.'])),
        text('Com destino, você também vai ouvir へ, que aponta a direção. As duas estão certas. Como placa, へ se lê “e”.'),
        examples(line('にほんへ いきます。', 'Nihon e ikimasu', ['Vou para o Japão.', 'I am going to Japan.'])),
        check(pick('ni-c1', ['えき é estação. Complete: “Vou para a estação.”', 'えき is station. Fill in: “I am going to the station.”'], ['に', 'を', 'は'], 'A estação é o destino.', { japanese: 'えき＿＿ いきます。', spoken: { japanese: 'えきに いきます。' } })),
        part('に: o ponto no relógio'),
        text('A hora também é um ponto. Hora, dia da semana e mês levam に, como o “às” e o “no” do português.'),
        examples(line('にちようびに えいがを みます。', 'nichiyoubi ni eiga o mimasu', ['No domingo vou ver um filme.', 'On Sunday I will watch a film.'])),
        text('Já きょう (hoje), あした (amanhã), きのう (ontem) e まいにち (todo dia) ficam sem placa. Em português também: ninguém diz “no amanhã”.'),
        mistake('Pôr に em tudo que é tempo. Nessas frases não se diz あしたに: é só あした.'),
        check(pick('ni-c2', ['Complete: “Volto às seis.”', 'Fill in: “I go back at six.”'], ['に', 'へ', 'を'], 'Seis horas é um ponto no relógio. へ só serve para lugar.', { japanese: 'ろくじ＿＿ かえります。', spoken: { japanese: 'ろくじに かえります。' } })),
      ],
      quiz: [
        pick('ni-q1', ['Complete: “Vou para a escola.”', 'Fill in: “I go to school.”'], ['に', 'を', 'の', 'か'], 'O destino de いきます leva に. へ também estaria certo.', { japanese: 'がっこう＿＿ いきます。', spoken: { japanese: 'がっこうに いきます。' } }),
        pick('ni-q2', ['Como se lê へ em にほんへ いきます?', 'How is へ read in にほんへ いきます?'], ['e', 'he', 'ha', 'we'], 'Como placa, へ se lê “e”. Dentro de palavras continua “he”, como em へや (quarto).'),
        pick('ni-q4', ['Qual frase está certa?', 'Which sentence is correct?'], ['あした とうきょうに いきます。', 'あしたに とうきょうに いきます。', 'あした とうきょうを いきます。', 'あしたに とうきょう いきます。'], 'あした fica sem placa, e o destino leva に.', { spoken: { japanese: 'あした とうきょうに いきます。' } }),
        pick('ni-q6', ['Qual destas palavras de tempo leva に?', 'Which of these time words takes に?'], ['しちじ', 'あした', 'きょう', 'まいにち'], 'しちじ é um ponto no relógio. Hoje, amanhã e todo dia ficam sem placa.'),
        build('ni-q7', ['Diga: “Acordo às sete.”', 'Say: “I get up at seven.”'], ['しちじに', 'おきます。'], ['しちじを', 'しちじへ'], 'A hora leva に.', { spoken: { japanese: 'しちじに おきます。' } }),
        build('ni-q8', ['Diga: “No domingo vou para o Japão.”', 'Say: “On Sunday I am going to Japan.”'], ['にちようびに', 'にほんに', 'いきます。'], ['にほんを', 'にちようびへ'], 'Duas placas に: o dia e o destino.', { spoken: { japanese: 'にちようびに にほんに いきます。' }, also: [['にほんに', 'にちようびに', 'いきます。']] }),
      ],
      furtherReading: [
        nhk(6, 'Perguntar se o trem vai para onde você quer, com に.'),
        cureDolly(8, 'に como o alvo da ação, e a diferença para へ. Não fala de horas, e usa いく no lugar de いきます.'),
      ],
    },
    // ---------------------------------------------------------------- 10
    {
      kind: 'lesson',
      id: 'particula-de',
      title: { 'pt-BR': 'で: onde a ação acontece, e com quê', en: 'で: where an action happens, and by what means' },
      summary: {
        'pt-BR': 'Estudo na biblioteca, vou de ônibus, como com hashi: o palco e a ferramenta da ação.',
        en: 'I study at the library, I go by bus, I eat with chopsticks: the stage and the tool of an action.',
      },
      blocks: [
        text('No fim desta aula você diz onde faz as coisas, e com quê.'),
        part('で: o palco da ação'),
        walk(
          line('としょかんで べんきょうします。', 'toshokan de benkyou shimasu', ['Estudo na biblioteca.', 'I study at the library.']),
          stop('place', 'で', 'onde se faz', 'としょかんで', 'na biblioteca', 'A biblioteca é o palco: a ação acontece ali dentro.'),
          arrival('べんきょうします', 'estudo', 'べんきょうします é estudar. É uma ação, por isso o lugar leva で.'),
        ),
        text('Em português, “na escola” serve para tudo. Em japonês, olhe para a chegada. Se é ir, vir ou voltar, o lugar é o destino: に. Se é fazer algo, o lugar é o palco: で.'),
        examples(
          line('としょかんに いきます。', 'toshokan ni ikimasu', ['Vou à biblioteca.', 'I go to the library.']),
          line('うちで ばんごはんを たべます。', 'uchi de bangohan o tabemasu', ['Janto em casa.', 'I have dinner at home.']),
        ),
        mistake('Traduzir “em” sempre por に. “Como em casa” é うちで たべます, porque comer é uma ação.'),
        check(pick('de-c1', ['Complete: “Leio um livro na escola.”', 'Fill in: “I read a book at school.”'], ['で', 'に', 'を'], 'Ler é uma ação, e a escola é o palco.', { japanese: 'がっこう＿＿ ほんを よみます。', spoken: { japanese: 'がっこうで ほんを よみます。' } })),
        part('で: a ferramenta'),
        text('A mesma placa marca com o que você faz: o transporte, o instrumento e a língua. Em português são três palavras: “de” ônibus, “com” hashi, “em” japonês.'),
        walk(
          line('バスで がっこうに いきます。', 'basu de gakkou ni ikimasu', ['Vou para a escola de ônibus.', 'I go to school by bus.']),
          stop('place', 'で', 'com quê', 'バスで', 'de ônibus', 'O ônibus é a ferramenta da viagem.'),
          stop('place', 'に', 'para onde', 'がっこうに', 'escola', 'O destino continua com に.'),
          arrival('いきます', 'vou', 'As duas placas cabem na mesma frase.'),
        ),
        examples(
          line('はしで たべます。', 'hashi de tabemasu', ['Como com hashi.', 'I eat with chopsticks.']),
          line('にほんごで はなします。', 'nihongo de hanashimasu', ['Falo em japonês.', 'I speak in Japanese.']),
        ),
        check(pick('de-c2', ['でんしゃ é trem. Como se diz “Volto de trem”?', 'でんしゃ is train. How do you say “I go back by train”?'], ['でんしゃで かえります。', 'でんしゃに かえります。', 'でんしゃを かえります。'], 'O trem é o meio, e não o destino.', { spoken: { japanese: 'でんしゃで かえります。' } })),
      ],
      quiz: [
        pick('de-q1', ['Complete: “Estudo na biblioteca.”', 'Fill in: “I study at the library.”'], ['で', 'に', 'を', 'の'], 'Estudar é uma ação, e o lugar de uma ação leva で.', { japanese: 'としょかん＿＿ べんきょうします。', spoken: { japanese: 'としょかんで べんきょうします。' } }),
        pick('de-q3', ['Como dizer “Vou à biblioteca”?', 'How do you say “I go to the library”?'], ['としょかんに いきます。', 'としょかんで いきます。', 'としょかんを いきます。', 'としょかんの いきます。'], 'A biblioteca é o destino: に.', { spoken: { japanese: 'としょかんに いきます。' } }),
        pick('de-q4', ['O que significa?', 'What does it mean?'], [['Como com hashi.', 'I eat with chopsticks.'], ['Como hashi.', 'I eat chopsticks.'], ['Não como com hashi.', 'I don’t eat with chopsticks.'], ['Compro hashi.', 'I buy chopsticks.']], 'で marca a ferramenta. “Como hashi” seria はしを たべます.', { japanese: 'はしで たべます。', spoken: { japanese: 'はしで たべます。' } }),
        pick('de-q5', ['O que significa?', 'What does it mean?'], [['Falo em japonês.', 'I speak in Japanese.'], ['Falo com japoneses.', 'I talk to Japanese people.'], ['Falo do Japão.', 'I talk about Japan.'], ['Estudo japonês.', 'I study Japanese.']], 'A língua usada leva で: em japonês.', { japanese: 'にほんごで はなします。', spoken: { japanese: 'にほんごで はなします。' } }),
        build('de-q7', ['Diga: “Vou para a escola de ônibus.”', 'Say: “I go to school by bus.”'], ['バスで', 'がっこうに', 'いきます。'], ['バスに', 'がっこうで'], 'O ônibus é o meio (で), e a escola é o destino (に).', { spoken: { japanese: 'バスで がっこうに いきます。' }, also: [['がっこうに', 'バスで', 'いきます。']] }),
        build('de-q8', ['Diga: “Janto em casa.”', 'Say: “I have dinner at home.”'], ['うちで', 'ばんごはんを', 'たべます。'], ['うちに', 'ばんごはんは'], 'Comer é uma ação, então a casa é o palco: うちで.', { spoken: { japanese: 'うちで ばんごはんを たべます。' }, also: [['ばんごはんを', 'うちで', 'たべます。']] }),
      ],
      furtherReading: [
        nhk(5, 'Os dois usos de で lado a lado: o meio (pelo rádio) e o lugar (na universidade).'),
        cureDolly('8b', 'A pergunta que cada partícula responde. で vem no fim: “onde foi feito?” e “com quê?”.'),
      ],
    },
    // ---------------------------------------------------------------- 11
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
    // ---------------------------------------------------------------- 12
    {
      kind: 'lesson',
      id: 'particula-ga',
      title: { 'pt-BR': 'が: a placa que aponta', en: 'が: the sign that points' },
      summary: {
        'pt-BR': 'Tem um cachorro ali, gosto de gatos, quem vem?: あります e います, すき, e a diferença entre は e が.',
        en: 'There is a dog, I like cats, who is coming?: あります and います, すき, and the difference between は and が.',
      },
      blocks: [
        text('は diz sobre o que é a conversa. が aponta: é este, e não outro.'),
        examples(
          line('だれが きますか。', 'dare ga kimasu ka', ['Quem vem?', 'Who is coming?']),
          line('たなかさんが きます。', 'Tanaka-san ga kimasu', ['O Tanaka vem.', 'Tanaka is coming.']),
        ),
        part('“Tem”: が aponta o que está lá'),
        walk(
          line('へやに テレビが あります。', 'heya ni terebi ga arimasu', ['Há uma televisão no quarto.', 'There is a television in the room.']),
          stop('place', 'に', 'em que lugar', 'へやに', 'no quarto', 'Você já conhece に. Aqui ela marca onde algo está.'),
          stop('subject', 'が', 'o que está', 'テレビが', 'TV', 'O que está lá? A TV.'),
          arrival('あります', 'tem', 'あります: existe, tem.'),
        ),
        text('あります só conta que a TV está lá: ninguém faz nada com ela. Por isso ela leva が, e não を.'),
        text('Para gente e bicho, a chegada é います. Para coisa, planta e evento, como uma prova, é あります.'),
        examples(
          line('こうえんに いぬが います。', 'kouen ni inu ga imasu', ['Há um cachorro no parque.', 'There is a dog in the park.']),
          line('あした テストが あります。', 'ashita tesuto ga arimasu', ['Amanhã tem prova.', 'There is a test tomorrow.']),
        ),
        text('Só um cuidado: um evento acontece, e o lugar dele leva で, como numa ação: がっこうで テストが あります.'),
        check(pick('ga-c1', ['ねこ é gato. Complete: “Tem um gato no quarto.”', 'ねこ is cat. Fill in: “There is a cat in the room.”'], ['います', 'あります', 'です'], 'Gato é bicho: います.', { japanese: 'へやに ねこが ＿＿。', spoken: { japanese: 'へやに ねこが います。' } })),
        part('Gostar: o gato me agrada'),
        text('Em português há dois jeitos: “eu gosto de gatos” e “gatos me agradam”. O japonês usa o segundo.'),
        walk(
          line('わたしは ねこが すきです。', 'watashi wa neko ga suki desu', ['Eu gosto de gatos.', 'I like cats.']),
          stop('topic', 'は', 'assunto', 'わたしは', 'para mim', 'De quem é o gosto? Meu.'),
          stop('subject', 'が', 'o que agrada', 'ねこが', 'gatos', 'O que me agrada? Gatos.'),
          arrival('すきです', 'agradam', 'すき não é verbo: quer dizer “que agrada”. Por isso leva です.'),
        ),
        text('わかります (entender) segue o mesmo caminho: o japonês “fica claro” para mim. O contrário de すき é きらい: “não gosto”. Soa forte, então use com cuidado.'),
        examples(line('にほんごが わかります。', 'nihongo ga wakarimasu', ['Entendo japonês.', 'I understand Japanese.'])),
        mistake('Pôr を, porque em português o gato parece receber o “gosto”. Com すき, use が.'),
        check(pick('ga-c2', ['Complete: “Gosto de tênis.”', 'Fill in: “I like tennis.”'], ['が', 'を', 'に'], 'O tênis é o que agrada.', { japanese: 'テニス＿＿ すきです。', spoken: { japanese: 'テニスが すきです。' } })),
        part('は ou が?'),
        text('Compare. O português também muda a frase aqui.'),
        examples(
          line('わたしは マリアです。', 'watashi wa Maria desu', ['Eu sou a Maria. (você se apresenta)', 'I am Maria. (you introduce yourself)']),
          line('わたしが マリアです。', 'watashi ga Maria desu', ['A Maria sou eu. (perguntaram qual é ela)', 'I am Maria. (they asked which one she is)']),
        ),
        text('Por isso だれ (quem) e なに (o quê) levam が quando são eles que fazem a ação: a pergunta já quer saber qual.'),
        check(pick('ga-c3', ['Numa sala de espera, perguntam: “Quem é a Maria?” Diga: “A Maria sou eu.”', 'In a waiting room, someone asks: “Which one is Maria?” Say: “I am.”'], ['わたしが マリアです。', 'わたしは マリアです。', 'わたしを マリアです。'], 'A pergunta é “qual?”, e が aponta.', { spoken: { japanese: 'わたしが マリアです。' } })),
      ],
      quiz: [
        pick('ga-q1', ['Complete: “Há um cachorro no parque.”', 'Fill in: “There is a dog in the park.”'], ['が', 'を', 'で', 'と'], 'O que está lá leva が.', { japanese: 'こうえんに いぬ＿＿ います。', spoken: { japanese: 'こうえんに いぬが います。' } }),
        pick('ga-q2', ['Complete: “Há uma televisão no quarto.”', 'Fill in: “There is a television in the room.”'], ['あります', 'います', 'です', 'いきます'], 'Uma televisão é uma coisa, então あります. います é para pessoas e animais.', { japanese: 'へやに テレビが ＿＿。', spoken: { japanese: 'へやに テレビが あります。' } }),
        pick('ga-q6', ['Complete: “Há um cachorro no parque.”', 'Fill in: “There is a dog in the park.”'], ['に', 'で', 'を', 'が'], 'Para dizer onde alguém ou algo está, o lugar leva に. で é para o lugar de uma ação ou de um evento.', { japanese: 'こうえん＿＿ いぬが います。', spoken: { japanese: 'こうえんに いぬが います。' } }),
        pick('ga-q4', ['Como perguntar “Quem vem?”', 'How do you ask “Who is coming?”'], ['だれが きますか。', 'だれは きますか。', 'だれを きますか。', 'だれで きますか。'], 'Quando “quem” faz a ação, ele leva が, e não は.', { spoken: { japanese: 'だれが きますか。' } }),
        build('ga-q7', ['Diga: “Eu gosto de gatos.”', 'Say: “I like cats.”'], ['わたしは', 'ねこが', 'すきです。'], ['ねこを'], 'Para mim, gatos agradam: ねこが すきです.', { spoken: { japanese: 'わたしは ねこが すきです。' }, also: [['ねこが', 'わたしは', 'すきです。'], ['ねこが', 'すきです。']] }),
        build('ga-q8', ['Diga: “Há uma televisão no quarto.”', 'Say: “There is a television in the room.”'], ['へやに', 'テレビが', 'あります。'], ['います。', 'テレビを'], 'O lugar com に, o que está lá com が, e あります no fim.', { spoken: { japanese: 'へやに テレビが あります。' }, also: [['テレビが', 'へやに', 'あります。']] }),
      ],
      furtherReading: [
        nhk(21, 'Dizer onde você está, com います, e a diferença para あります.'),
        nhk(23, 'Dizer do que você gosta, com が すきです.'),
      ],
    },
  ],
};
