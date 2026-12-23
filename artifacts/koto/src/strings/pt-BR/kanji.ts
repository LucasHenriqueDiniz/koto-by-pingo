/** The kanji area: hub, learn, train, review, stats and settings pages, and the four training modes. */
export const kanji = {
  subNav: {
    label: 'Navegação de Kanji',
    hub: 'Visão geral',
    learn: 'Aprender',
    train: 'Treinar',
    review: 'Revisar',
    stats: 'Estatísticas',
    settings: 'Configurar',
  },
  /** One entry per training mode; components/kanji/KanjiModeSelector maps the mode ids to these keys. */
  modes: {
    flashcards: { label: 'Flashcards', description: 'Vire a carta e avalie', tag: 'Clássico' },
    multipleChoice: { label: 'Escolha rápida', description: 'Escolha o significado certo', tag: 'Rápido' },
    matchingPairs: { label: 'Combinar pares', description: 'Combine kanji e significado', tag: 'Memória' },
    tracing: { label: 'Traçado', description: 'Veja e pratique o desenho', tag: 'Traçado' },
  },
  /** The level and weak-only filters, shared by the train drawer and the settings page. */
  filters: {
    jlptLevel: 'Nível JLPT',
    onlyWeak: 'Apenas problemáticos',
  },
  hub: {
    seoTitle: 'Kanji do JLPT N5 e N4: aprender e treinar',
    title: 'Kanji',
    description: 'Aprenda, treine e acompanhe seu progresso em kanji do N5 e N4.',
    settings: 'Configurar',
    mastered: 'Kanji dominados',
    accuracy: 'Precisão',
    seen: 'Vistos',
    /** Follows the number of weak kanji, so it starts with a space. */
    weakToReview: ' difíceis para revisar',
    modesTitle: 'Modos de treino',
    practice: 'Praticar',
    vocabularyTitle: 'Kanji aparecem no vocabulário',
    vocabularyText: 'Várias palavras do treino de vocabulário usam os kanji listados em Aprender.',
    vocabularyLink: 'Ver vocabulário',
    /** The hero's button, into the trainer in the last mode used. */
    start: 'Treinar agora',
    progressTitle: 'Seu progresso',
    reviewTitle: 'Difíceis para revisar',
    reviewEmpty: 'Nenhum por enquanto. Treine e os que você errar aparecem aqui.',
    review: 'Revisar',
  },
  learn: {
    seoTitle: 'Tabela de kanji do N5 e N4 com significado',
    seoDescription:
      'Os kanji do JLPT N5 e N4 em tabela, com leitura, significado em português, ordem dos traços e exemplos de palavras.',
    title: 'Tabela de kanji do N5 e N4',
    description: 'Consulte a tabela de kanji por nível JLPT, com leituras, significado e exemplos.',
    cardTitle: 'Ver ordem dos traços',
    strokeOrder: 'Ordem dos traços',
    strokeOrderHint: 'Acompanhe a animação e depois pratique em Treinar > Traçado.',
    practiceThis: 'Praticar este kanji →',
  },
  train: {
    seoTitle: 'Treinar Kanji',
    seoDescription: 'Treine kanji do N5 com 4 modos diferentes: flashcards, escolha rápida, pares e traçado.',
    exit: 'Modos',
    settings: 'Configurar',
    drawerTitle: 'Configuração',
    drawerDescription: 'Ajuste o escopo do treino atual',
  },
  review: {
    seoTitle: 'Revisar Kanji',
    seoDescription: 'Revise os kanji difíceis, nunca vistos e os que você já domina.',
    title: 'Revisar Kanji',
    description: 'Foque nos kanji difíceis, nunca vistos e veja os que você já domina.',
    weakTitle: 'Difíceis',
    weakRule: 'Pelo menos 3 tentativas e menos de 60% de acerto.',
    practiceNow: 'Praticar agora',
    weakEmpty: 'Nenhum kanji com baixa precisão no momento. Continue treinando!',
    neverSeenTitle: 'Nunca vistos',
    neverSeenRule: 'Kanji que você ainda não treinou nenhuma vez.',
    neverSeenEmpty: 'Você já praticou todos os kanji ao menos uma vez.',
    masteredTitle: 'Dominados',
    masteredRule: 'Pelo menos 5 tentativas e 85% ou mais de acerto.',
    masteredEmpty: 'Continue treinando para dominar seus primeiros kanji.',
    /** Follows "+<count>" when a list is cut short, so it starts with a space. */
    more: ' mais',
  },
  stats: {
    seoTitle: 'Estatísticas de Kanji',
    seoDescription: 'Acompanhe sua precisão geral e por nível JLPT de kanji.',
    title: 'Estatísticas de Kanji',
    description: 'Acompanhe sua precisão geral e por nível JLPT de kanji.',
    total: 'Total',
    seen: 'Vistos',
    mastered: 'Dominados',
    weak: 'Difíceis',
    accuracyByLevel: 'Precisão por nível',
    noData: 'Sem dados',
    resetTitle: 'Resetar progresso de kanji',
    resetText: 'Remove apenas o histórico de tentativas de kanji, sem afetar kana, vocabulário ou simulados.',
    cancel: 'Cancelar',
    confirmReset: 'Confirmar reset',
    reset: 'Resetar',
  },
  settings: {
    seoTitle: 'Configurar Kanji',
    seoDescription: 'Ajuste o nível JLPT, o modo de treino padrão e os filtros de kanji.',
    title: 'Configurar Kanji',
    description: 'Ajuste suas preferências de aprendizado e treino de kanji.',
    levelAndFilters: 'Nível e filtros',
    defaultMode: 'Modo de treino padrão',
  },
  /** Shared by the training modes. */
  session: {
    empty: 'Nenhum kanji disponível para este filtro.',
    next: 'Próximo',
  },
  flashcards: {
    clickToReveal: 'Clique para revelar',
    showAnswer: 'Ver resposta',
    missed: 'Errei',
    gotIt: 'Acertei',
    /** The answer bar before the card is turned, and after. */
    frontHint: 'Pense no significado e vire o cartão.',
    backHint: 'E aí, acertou?',
  },
  multipleChoice: {
    prompt: 'Escolha o significado correto',
  },
  matchingPairs: {
    tooFew: 'Selecione pelo menos 2 kanji para jogar este modo.',
    roundDone: 'Pares formados neste round',
    sessionScore: (correct: number, total: number) =>
      `Sessão: ${correct}/${total} correto${total !== 1 ? 's' : ''}`,
    newRound: 'Novo round',
    instructions: 'Clique em um kanji, depois no significado correspondente.',
    /** Follows "<matched>/<total>" and precedes the bold score, so it has spaces on both ends. */
    pairsSuffix: ' pares · ',
    /** Follows the bold "<correct>/<total>", so it starts with a space. */
    correctSuffix: ' acertos',
  },
  tracing: {
    strokeOrderLink: 'Quer ver a ordem dos traços antes? Consulte Aprender',
    showHint: 'Mostrar dica',
    countsAsWrong: 'conta como errado',
    /** Precedes "<count>×", so it ends with a space. */
    practicedPrefix: 'praticado ',
    /** Over the meaning of the kanji to draw. */
    draw: 'Desenhe o kanji de',
    drawFromMemory: 'Desenhe este kanji de memória.',
    skip: 'Pular',
    markPracticed: 'Pratiquei',
  },
};
