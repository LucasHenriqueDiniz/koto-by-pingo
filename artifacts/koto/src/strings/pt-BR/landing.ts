/**
 * The landing page (`/`): its SEO, the hero, each section and the previews inside them.
 * The copy was audited for AdSense on 2026-12-09; another locale claims exactly what this one does.
 */
export const landing = {
  seo: {
    title: 'Aprenda Japonês Grátis',
    description:
      'Hiragana, katakana e vocabulário N5 em treinos diários, sem cadastro. Feito para brasileiros.',
  },
  hero: {
    badges: {
      noSignUp: 'Sem cadastro',
      free: 'Grátis',
      webApp: 'No navegador',
    },
    title: 'Aprenda japonês em treinos curtos todos os dias',
    subtitle:
      'Comece por hiragana, katakana e vocabulário N5 com lições rápidas, progresso visual e o Pingo te acompanhando.',
    start: 'Começar agora',
    seeHowItWorks: 'Ver como funciona',
    imageAlt: 'Pingo comemorando de braços abertos',
    /** The strip under the hero: what the app trains, each a link to its area. */
    stripLabel: 'O que você treina',
    strip: {
      hiragana: 'Hiragana',
      katakana: 'Katakana',
      kanji: 'Kanji',
      vocabulary: 'Vocabulário',
      exams: 'Simulados JLPT',
    },
  },
  /** The hero's invitation: hear, read and write あ before anything else. */
  invite: {
    question: 'Qual é o som dele?',
    /** After a wrong pick, which is the sound of another kana: "“i” é o som do い. Tente outro." */
    wrong: (romaji: string, kana: string) => `“${romaji}” é o som do ${kana}. Tente outro.`,
    right: 'Isso! あ se lê “a”.',
    write: 'Agora escreva o あ',
    wrote: 'Você leu e escreveu seu primeiro hiragana. O caderno guardou a sua letra.',
    goOn: 'Continuar com o い',
    toLesson: 'Ir para a lição',
    replay: 'Ver os traços de novo',
  },
  pathStart: {
    title: 'A trilha começa aqui',
    text: (steps: number) => `O nível 0 ensina a ler hiragana e katakana em ${steps} passos. Siga na ordem ou pule para onde quiser.`,
    start: 'Começar pelo あ',
    kana: (count: number) => `${count} kana`,
    all: (steps: number) => `Ver os ${steps} passos da trilha`,
  },
  levels: {
    title: 'Do zero ao JLPT N1',
    text: 'Já sabe um pouco de japonês?',
    placement: 'Faça o teste de nivelamento',
    steps: (count: number) => `${count} passos`,
  },
  words: {
    title: 'Depois do kana, as palavras',
    text: 'A leitura vai na margem ao lado, no kana que você acabou de treinar. Toque para ouvir.',
    open: 'Abrir o vocabulário',
  },
  howItWorks: {
    title: 'Como funciona',
    subtitle: 'Três passos simples para começar sua jornada no japonês',
    steps: {
      choosePath: {
        title: 'Escolha um caminho',
        description: 'Comece por hiragana, katakana ou vocabulário N5',
      },
      practice: {
        title: 'Faça treinos curtos',
        description: '5-15 minutos por dia. Quiz, flashcards, typing, revisão',
      },
      comeBack: {
        title: 'Volte amanhã',
        description: 'A revisão traz de volta o que você errou, e as estatísticas mostram o avanço',
      },
    },
  },
  lessonDemo: {
    title: 'Assim funciona uma lição',
    subtitle: 'Interface limpa pensada para você aprender de verdade',
    questionCount: 'Pergunta 1 / 10',
    prompt: 'Qual é o som?',
    hint: 'Pressione a resposta correta',
    score: '5 certas de 6',
    accuracy: '83% de precisão',
    modes: {
      quiz: { title: 'Quiz Rápido', description: '4 opções de resposta' },
      typing: { title: 'Typing', description: 'Digite o romaji' },
      listening: { title: 'Listening', description: 'Ouça e responda' },
    },
  },
  learningPath: {
    title: 'Comece pelo essencial',
    subtitle: 'Aprenda os fundamentos do japonês',
    imageAlt: 'Pingo estudando com cartão de hiragana',
    kana: {
      title: 'Hiragana & Katakana',
      description: 'Os dois scripts fundamentais do japonês',
    },
    vocabulary: {
      title: 'Vocabulário N5',
      description: 'Palavras essenciais para iniciantes',
    },
    studyModes: {
      title: 'Modos de Estudo',
      description: 'Escolha o jeito que funciona para você',
    },
  },
  /** The labels of StudyModesGrid, by mode id. */
  studyModes: {
    typing: 'Typing',
    flashcards: 'Flashcards',
    quiz: 'Quiz',
    listening: 'Listening',
    matching: 'Matching',
    wordBuilder: 'Word Builder',
    tracing: 'Tracing',
  },
  /** The meanings VocabCardPreview shows under each word, by romaji. The Japanese stays. */
  vocabPreview: {
    inu: 'cachorro',
    neko: 'gato',
    hon: 'livro',
  },
  gamification: {
    title: 'Progresso visível para você continuar voltando',
    reviewTitle: 'Para revisar: os caracteres que você mais erra',
    imageAlt: 'Pingo celebrando com medalha e confete',
    closing: 'Seu progresso te espera. Comece hoje mesmo.',
  },
  features: {
    title: 'Por que escolher o Pingo Japonês',
    items: {
      focus: {
        title: 'Sem distrações',
        description: 'Foco em hiragana, katakana e vocabulário N5, sem distrações durante o treino.',
      },
      noSignUp: {
        title: 'Sem cadastro',
        description:
          'Seu progresso fica salvo no navegador, sem criar conta. Se você entrar, pode guardar uma cópia na sua conta.',
      },
      accuracy: {
        title: 'Progresso visível',
        description:
          'Precisão por grupo de kana, revisão dos caracteres difíceis e estatísticas mostram o que treinar.',
      },
      language: {
        title: 'Feito para brasileiros',
        description: 'Interface e explicações em português, para quem estuda japonês a partir do português.',
      },
      modes: {
        title: 'Múltiplos modos de estudo',
        description: 'Typing, flashcards, listening, quiz, matching. Escolha como aprender.',
      },
      charts: {
        title: 'Gráficos e meta diária',
        description: 'Gráficos reais, estatísticas por grupo/caractere, meta diária.',
      },
    },
  },
  faq: {
    title: 'Dúvidas comuns',
    items: {
      cost: {
        question: 'Preciso pagar algo?',
        answer: 'Não, o Pingo Japonês é 100% grátis e sempre será.',
      },
      internet: {
        question: 'Preciso de internet?',
        answer:
          'Para abrir o site, sim. Seu progresso fica salvo no navegador, e, se você entrar, pode guardar uma cópia na sua conta.',
      },
      whereToStart: {
        question: 'Por onde começo?',
        answer: 'Comece no botão "Começar agora" e escolha seu script preferido: hiragana ou katakana.',
      },
      dailyTime: {
        question: 'Quanto tempo leva por dia?',
        answer: 'De 5 a 15 minutos. Você controla o tempo.',
      },
      savedProgress: {
        question: 'Meu progresso fica salvo?',
        answer: 'Sim, tudo fica salvo no seu dispositivo. Se você entrar, pode guardar uma cópia na sua conta, que por enquanto não aparece em outro dispositivo.',
      },
      level: {
        question: 'Para qual nível de japonês?',
        answer: 'Hoje o Pingo Japonês cobre o N5 e parte do N4.',
      },
    },
  },
  cta: {
    title: 'Pronto para começar?',
    subtitle: 'Treinos pequenos. Progresso real. Japonês sem complicação.',
    start: 'Estudar agora',
    reassurance: 'Leva menos de 1 minuto para começar. Sem cartão de crédito.',
    imageAlt: 'Pingo apontando para o primeiro passo',
  },
};
