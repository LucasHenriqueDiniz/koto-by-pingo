/** The kana area: the hub, the learn/practice/review/stats/settings pages and the practice modes. */
export const kana = {
  scripts: {
    hiragana: 'Hiragana',
    katakana: 'Katakana',
    mixed: 'Misto',
  },
  groups: {
    basic: 'Básico',
    dakuten: 'Dakuten (゛)',
    handakuten: 'Handakuten (゜)',
    yoon: 'Yōon (ゃゅょ)',
  },
  /** One entry per KanaTrainingMode: the card title, its one-line description and the tag chip. */
  modes: {
    typing: { label: 'Digitação', description: 'Digite o romaji do kana', tag: 'Escrita' },
    flashcards: { label: 'Flashcards', description: 'Vire a carta e avalie', tag: 'Clássico' },
    multiple_choice: { label: 'Escolha rápida', description: 'Escolha o romaji certo', tag: 'Rápido' },
    matching_pairs: { label: 'Combinar pares', description: 'Combine kana e romaji', tag: 'Memória' },
    listening: { label: 'Escuta', description: 'Ouça e responda', tag: 'Áudio' },
    word_builder: { label: 'Montar palavra', description: 'Monte palavras com kana', tag: 'Vocabulário' },
    tracing: { label: 'Traçado', description: 'Veja e pratique o desenho', tag: 'Traçado' },
  },
  subNav: {
    label: 'Navegação de Kana',
    overview: 'Visão geral',
    learn: 'Aprender',
    train: 'Treinar',
    review: 'Revisar',
    stats: 'Estatísticas',
    settings: 'Configurar',
  },
  filter: {
    script: 'Script',
    groups: 'Grupos',
    onlyWeak: 'Apenas problemáticos',
  },
  input: {
    placeholder: 'Digite o romaji...',
  },
  canvas: {
    clear: 'Limpar',
  },
  strokeViewer: {
    loading: 'Carregando traçado...',
    notFound: 'Traçado não disponível para este caractere.',
    strokeCount: (count: number) => `${count} traço${count !== 1 ? 's' : ''}`,
    complete: 'Traçado completo ✓',
    strokeProgress: (current: number, total: number) => `Traço ${current} de ${total}`,
    restart: 'Reiniciar',
    pause: 'Pausar',
    replay: 'Repetir',
    play: 'Animar',
    resume: 'Continuar',
    nextStroke: 'Próximo traço',
  },
  /** Copy the practice modes share. */
  trainer: {
    noItems: 'Nenhum caractere disponível para este filtro.',
    check: 'Verificar',
    /** The name of the listening mode's play button; it must not say which kana it plays. */
    playSound: 'Tocar o som',
  },
  flashcards: {
    tapToReveal: 'Clique para revelar',
    reveal: 'Ver resposta',
    gotIt: 'Acertei',
    missedIt: 'Errei',
    /** The answer bar before the card is turned, and after. */
    frontHint: 'Pense na leitura e vire o cartão.',
    backHint: 'E aí, acertou?',
  },
  listening: {
    prompt: 'Ouça e escolha o kana correto',
    /** The answer bar when there is no Japanese voice (common.speech.noVoice is on the screen too). */
    noVoiceHint: 'Sem som, sua resposta não conta.',
    skip: 'Pular',
  },
  multipleChoice: {
    prompt: 'Escolha o romaji correto',
  },
  matching: {
    tooFew: 'Selecione pelo menos 2 caracteres para jogar este modo.',
    roundDone: 'Pares formados neste round',
    sessionSummary: (correct: number, total: number) =>
      `Sessão: ${correct}/${total} correto${total !== 1 ? 's' : ''}`,
    newRound: 'Novo round',
    instructions: 'Clique em um kana, depois no romaji correspondente.',
    /** Follows "<matched>/<pairs>". */
    pairsSuffix: ' pares · ',
    /** Follows "<correct>/<attempts>". */
    correctSuffix: ' acertos',
  },
  tracing: {
    strokeOrderLink: 'Quer ver a ordem dos traços antes? Consulte Aprender',
    backToKana: '← Voltar para kana',
    anyKanji: 'Praticar qualquer kanji',
    freeHint: 'Digite um caractere (kanji, hiragana ou katakana) para desenhar.',
    showHint: 'Mostrar dica',
    countsAsWrong: 'conta como errado',
    /** Precedes "<count>×". */
    practiced: 'praticado ',
    /** Over the reading of the kana to draw. */
    draw: 'Desenhe o kana de',
    drawFromMemory: 'Desenhe este kana de memória.',
    skip: 'Pular',
    markPracticed: 'Pratiquei',
  },
  typing: {
    prompt: 'Escreva o romaji deste kana',
    /** Precedes the romaji shown as a hint. */
    reading: 'Leitura: ',
    dontKnow: 'Não sei',
    hint: 'Digite a leitura e confira.',
  },
  wordBuilder: {
    noWords: 'Nenhuma palavra disponível para este filtro.',
    /** Precedes the word's meaning. */
    buildPrompt: 'Monte a palavra: ',
    showHint: 'Mostrar dica (romaji)',
    hint: 'Toque nos kana na ordem certa e confira.',
    nextWord: 'Próxima palavra',
  },
  hub: {
    seoTitle: 'Hiragana e katakana: aprender e treinar',
    seoDescription:
      'Treine hiragana e katakana em 7 modos, veja o que você já domina e revise os difíceis. Grátis e sem conta.',
    title: 'Kana',
    description: 'Hiragana e katakana: aprenda, treine e acompanhe seu progresso.',
    configure: 'Configurar',
    mastered: 'Kana dominados',
    accuracy: 'Precisão',
    seen: 'Vistos',
    /** Follows the number of weak kana. */
    weakSuffix: (_count: number) => ' difíceis para revisar',
    modesTitle: 'Modos de treino',
    /** Followed by an arrow icon. */
    practice: 'Praticar ',
    progressTitle: 'Seu progresso',
    kanjiTitle: 'Já sabe os kana? Comece o kanji',
    kanjiDescription: 'Treine os primeiros kanji do N5 com flashcards, pares e traçado.',
    /** The hero's button, into the trainer in the last mode used. */
    start: 'Treinar agora',
    reviewTitle: 'Difíceis para revisar',
    reviewEmpty: 'Nenhum por enquanto. Treine e os que você errar aparecem aqui.',
    review: 'Revisar',
  },
  learn: {
    seoTitle: 'Tabela de hiragana e katakana com romaji',
    seoDescription:
      'Tabela de hiragana e katakana por grupos e linhas, com romaji, ordem dos traços e exemplos de palavras.',
    title: 'Tabela de hiragana e katakana',
    description: 'Consulte a tabela de hiragana e katakana organizada por grupos e linhas.',
    noItems: 'Nenhum caractere disponível para este filtro.',
    /** Folded under each chart: a word for each kana. */
    examples: 'Uma palavra para cada kana',
    strokeOrder: 'Ordem dos traços',
    romaji: (romaji: string) => `Romaji: ${romaji}`,
    strokeHint: 'Acompanhe a animação e depois pratique em Treinar > Traçado.',
  },
  train: {
    seoTitle: 'Treinar Kana',
    seoDescription:
      'Treine hiragana e katakana com 7 modos diferentes: digitação, flashcards, escolha rápida, pares, escuta, montar palavra e traçado.',
    allGroups: 'Todos os grupos',
    noGroups: 'Nenhum grupo',
    back: 'Modos',
    configure: 'Configurar',
    drawerTitle: 'Configuração',
    drawerDescription: 'Ajuste o escopo do treino atual',
    romajiHint: 'Mostrar leitura como dica',
  },
  review: {
    seoTitle: 'Revisar Kana',
    seoDescription: 'Revise os caracteres difíceis, nunca vistos e os que você já domina.',
    title: 'Revisar Kana',
    description: 'Foque nos caracteres difíceis, nunca vistos e veja os que você já domina.',
    /** Section titles are followed by the count in parentheses. */
    weakTitle: 'Difíceis ',
    weakRule: 'Pelo menos 3 tentativas e menos de 60% de acerto.',
    practiceNow: 'Praticar agora',
    weakEmpty: 'Nenhum caractere com baixa precisão no momento. Continue treinando!',
    /** Follows "+<count>". */
    moreSuffix: ' mais',
    neverSeenTitle: 'Nunca vistos ',
    neverSeenRule: 'Caracteres que você ainda não treinou nenhuma vez.',
    neverSeenEmpty: 'Você já praticou todos os caracteres ao menos uma vez.',
    masteredTitle: 'Dominados ',
    masteredRule: 'Pelo menos 5 tentativas e 85% ou mais de acerto.',
    masteredEmpty: 'Continue treinando para dominar seus primeiros caracteres.',
  },
  stats: {
    seoTitle: 'Estatísticas de Kana',
    seoDescription: 'Acompanhe sua precisão geral e por grupo de kana.',
    title: 'Estatísticas de Kana',
    description: 'Acompanhe sua precisão geral e por grupo de kana.',
    total: 'Total',
    seen: 'Vistos',
    mastered: 'Dominados',
    weak: 'Difíceis',
    byGroup: 'Precisão por grupo',
    noData: 'Sem dados',
    resetTitle: 'Resetar progresso de kana',
    resetDescription: 'Remove apenas o histórico de tentativas de kana, sem afetar vocabulário ou simulados.',
    cancel: 'Cancelar',
    confirmReset: 'Confirmar reset',
    reset: 'Resetar',
  },
  settings: {
    seoTitle: 'Configurar Kana',
    seoDescription: 'Ajuste os grupos de kana, o modo de treino padrão e as dicas exibidas.',
    title: 'Configurar Kana',
    description: 'Ajuste suas preferências de aprendizado e treino.',
    groupsTitle: 'Grupos e filtros',
    defaultModeTitle: 'Modo de treino padrão',
    hintsTitle: 'Dicas',
    romajiHint: 'Mostrar leitura como dica',
    romajiHintDescription: 'Nos modos de digitação, flashcards e traçado.',
  },
};
