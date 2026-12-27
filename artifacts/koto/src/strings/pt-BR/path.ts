/** The learning path: /trilha and its step pages. Lesson text itself lives in data/path (pt-BR only, D11). */
export const path = {
  loading: {
    text: 'Carregando a trilha…',
    error: 'Não foi possível carregar a trilha. Confira a conexão e tente de novo.',
    retry: 'Tentar de novo',
  },
  page: {
    seoTitle: 'Trilha de japonês: do zero ao JLPT',
    seoDescription:
      'Aprenda japonês em ordem: hiragana e katakana com macetes, depois frases, kanji e vocabulário rumo ao JLPT N5 e N4.',
    title: 'Trilha',
    description: 'Do zero ao JLPT, um passo de cada vez.',
    intro:
      'Siga os passos na ordem. Cada passo explica um pouco e logo pede prática; ele só conta como feito quando você mostra que aprendeu. Se já sabe alguma coisa, pule direto para onde está.',
    nextUp: 'Próximo passo',
    continue: 'Continuar',
    start: 'Começar',
    allDone: 'Você concluiu todos os passos disponíveis. Continue revisando nas ferramentas de cada nível.',
    /** Over the list of every step, by level. */
    index: 'Todos os passos',
    levelProgress: (done: number, total: number) => `${done} de ${total} passos`,
    toolsHeading: 'Ferramentas deste nível',
    again: 'Rever',
    stepsDone: 'passos feitos',
    /** Names the bar with the seven places of the journey, one per level. */
    places: 'Lugares da viagem',
    youAreHere: 'Você está aqui',
    /** At the gate that ends a level. */
    placeDone: (level: string) => `${level}: completo!`,
    placeLeft: (steps: number) => (steps === 1 ? 'Falta 1 passo para a chegada' : `Faltam ${steps} passos para a chegada`),
    /** Before a level's title, for a screen reader: "Nível N5". */
    levelLabel: (badge: string) => `Nível ${badge}`,
    lessonLanguageNote: '',
  },
  /** The page of a level: a place of the journey. */
  level: {
    /** Each says what its level teaches: the lists of words and the mock exams have pages of their own. */
    seoTitle: {
      'nivel-0': 'Hiragana e katakana do zero: 23 passos',
      'nivel-1': 'Primeiras frases em japonês: 17 lições',
      n5: 'Gramática do JLPT N5: 25 lições em ordem',
      n4: 'Gramática do JLPT N4: 21 lições em ordem',
      n3: 'Gramática do JLPT N3: 16 lições em ordem',
      n2: 'Gramática do JLPT N2: 16 lições em ordem',
      n1: 'Gramática do JLPT N1: 19 lições em ordem',
    },
    notFoundTitle: 'Nível não encontrado',
    map: 'Mapa da trilha',
    /** Names the links to the places before and after. */
    others: 'Outros lugares',
    next: 'Próximo lugar',
    previous: 'Lugar anterior',
    /** On the sign at the end of the last level, over the map of the whole path. */
    fromTheTop: 'Daqui de cima se vê a viagem inteira',
  },
  status: {
    done: 'Feito',
    next: 'Próximo',
    todo: 'A fazer',
    testedOut: 'Já sabia',
    /** A step that entered the path behind the learner. */
    added: 'Aula nova',
    kanaProgress: (mastered: number, total: number) => `${mastered}/${total} kana dominados`,
    bestScore: (score: number) => `Melhor nota: ${score}%`,
  },
  kinds: {
    kana: 'Kana',
    lesson: 'Lição',
  },
  step: {
    notFoundTitle: 'Passo não encontrado',
    notFoundText: 'Este passo não existe ou mudou de lugar.',
    /** A short title does not say what it is; a long one has no room for more (Google shows about 60 characters). */
    seoTitle: (title: string) => (title.length <= 26 ? `${title} — aula de japonês` : title),
    characters: 'Os kana deste passo',
    strokes: 'Ordem dos traços',
    strokesOf: (character: string) => `Ordem dos traços de ${character}`,
    strokesHint: 'Veja a animação e escreva junto, no papel.',
    example: 'Exemplo',
    listen: (text: string) => `Ouvir ${text}`,
    practiceHeading: 'Praticar',
    practiceIntro:
      'Pratique só os kana deste passo. Cada resposta conta para o seu progresso; o passo se completa quando todos estiverem dominados.',
    startPractice: 'Começar a prática',
    stopPractice: 'Encerrar a prática',
    modes: {
      multiple_choice: 'Múltipla escolha',
      typing: 'Digitar',
      listening: 'Ouvir',
    },
    doneTitle: 'Passo concluído!',
    doneText: 'Muito bem. Siga para o próximo passo quando quiser, e volte a este quando precisar relembrar.',
    nextStep: 'Próximo passo',
    previousStep: 'Passo anterior',
    /** Names the links to the steps before and after. */
    turnPage: 'Outros passos',
    backToPath: 'Ver a trilha',
    furtherReading: 'Para ir além',
    /** The written version of a video lesson. */
    transcript: 'Ler a transcrição (de fãs)',
    report: 'Achou um erro nesta aula?',
    /** The subject of the message; `step` is "N5.4 (forma-nai)". */
    reportSubject: (step: string) => `Erro na aula ${step}`,
  },
  lesson: {
    part: (n: number, total: number) => `${n} de ${total}`,
    /** The sentence drawn as a walk. */
    walkHint: 'Toque numa placa.',
    walk: 'Andar pela frase',
    arrival: 'chegada',
    hidden: 'escondida',
    mistake: 'Brasileiro costuma errar',
    right: 'Isso!',
    tryAgain: 'Quase. Tente outra.',
    clock: (time: string) => `Relógio marcando ${time}`,
  },
  /** Pingo's letter: questions about lessons passed days ago. */
  letter: {
    seoTitle: 'Você ainda lembra?',
    seoDescription: 'Até três perguntas por dia sobre as aulas que você já fez na trilha de japonês.',
    title: 'Você ainda lembra?',
    lead: 'Perguntas de aulas que você já fez.',
    from: 'Da aula:',
    seeLesson: 'Rever esta aula',
    result: (right: number, total: number) => `${right} de ${total} na memória`,
    /** Over the list of the lessons and their days. */
    backOn: 'Quando cada uma volta:',
    inDays: (days: number) => (days === 1 ? 'amanhã' : `em ${days} dias`),
    kept: 'Suas aulas continuam feitas, com a mesma nota.',
    nothing: 'Nada para rever agora',
    nothingText: 'Quando uma aula voltar, a cartinha aparece no seu início.',
    home: 'Voltar ao início',
  },
  quiz: {
    heading: 'Teste rápido',
    intro: (count: number, pass: number) => `${count} perguntas. Acerte ${pass}% ou mais para concluir o passo.`,
    start: 'Começar o teste',
    question: (n: number, total: number) => `Pergunta ${n} de ${total}`,
    /** Over the options. */
    pick: 'Escolha a resposta',
    /** Over the explanation shown once the question is answered. */
    explanation: 'Explicação',
    sentence: 'Sua frase',
    pieces: 'Peças',
    check: 'Conferir',
    buildHint: 'Toque nas peças na ordem. Toque de novo para tirar.',
    next: 'Próxima',
    finish: 'Ver resultado',
    answerWas: 'Resposta certa:',
    resultTitle: (score: number) => `Você acertou ${score}%`,
    passed: 'Passo concluído. Pode seguir para o próximo.',
    failed: 'Ainda não foi. Releia a lição e tente de novo; as perguntas que você errou estão abaixo.',
    retry: 'Tentar de novo',
    review: 'Revisar as que errei',
  },
  placement: {
    seoTitle: 'Teste de nivelamento de japonês',
    seoDescription:
      'Descubra em poucos minutos por onde começar a trilha: kana, primeiras frases, gramática do N5 ou do N4.',
    title: 'Teste de nivelamento',
    description: 'Descubra por onde começar.',
    intro:
      'O teste tem um bloco para cada nível da trilha, do mais fácil ao mais difícil. Ele para no primeiro bloco em que você acertar menos de 75%, e esse é o nível por onde começar.',
    length: (blocks: number, questions: number) => `${blocks} blocos, no máximo ${questions} perguntas.`,
    honest: 'Se não souber, toque em “Não sei”: chutar só coloca você num nível difícil demais.',
    start: 'Começar o teste',
    block: (n: number, total: number, name: string) => `Bloco ${n} de ${total}: ${name}`,
    question: (n: number, total: number) => `Pergunta ${n} de ${total}`,
    kanaPrompt: 'Como se lê este kana?',
    dontKnow: 'Não sei',
    blockDone: (right: number, total: number) => `Bloco concluído: ${right} de ${total}.`,
    nextBlock: (name: string) => `Próximo bloco: ${name}.`,
    continue: 'Continuar',
    stopHere: (name: string) => `Parar aqui e começar por: ${name}`,
    resultTitle: (level: string) => `Comece por: ${level}`,
    resultText: 'Os passos dos níveis anteriores vão aparecer como “Já sabia”. Você pode abrir qualquer um deles quando quiser.',
    resultZeroText: 'Comece do começo: o nível 0 ensina o hiragana e o katakana, com um macete para cada kana.',
    resultAllTitle: 'Você foi bem em todos os blocos',
    resultAllText:
      'Você já sabe o que a trilha ensina até o N4. Marque os passos como “Já sabia” e continue com os simulados e o treino de kanji.',
    scoresHeading: 'Seu resultado por bloco',
    score: (right: number, total: number) => `${right} de ${total}`,
    notTaken: 'Não feito',
    confirm: 'Marcar e começar',
    confirmAll: 'Marcar tudo como “Já sabia”',
    startZero: 'Começar o nível 0',
    backWithout: 'Voltar para a trilha sem marcar nada',
    retake: 'Refazer o teste',
    banner: {
      title: 'Já sabe um pouco de japonês?',
      text: 'Faça o teste de nivelamento e comece do seu nível.',
      cta: 'Fazer o teste',
    },
    /** The app's first question, on its first start; its title and the way to the test are the banner's. */
    firstQuestion: {
      text: 'Um teste curto mostra por onde começar. Se preferir, faça depois: ele fica na Trilha até você começar o primeiro passo.',
      fromZero: 'Começar do zero',
    },
  },
};
