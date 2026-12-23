import type { VocabularyTrainingMode } from '../../types/vocabulary';

interface ModeCopy {
  title: string;
  desc: string;
  tag: string;
}

/** The vocabulary library (/vocabulario), the practice page (/vocabulario/treinar) and its modes. */
export const vocabulary = {
  /**
   * Display labels for the `category` values in data/vocabulary.ts, keyed by those stored values.
   * The values themselves stay pt-BR: they are filter keys, not copy.
   */
  categories: {
    saudações: 'Saudações',
    números: 'Números',
    família: 'Família',
    comida: 'Comida',
    cores: 'Cores',
    tempo: 'Tempo',
    lugares: 'Lugares',
    verbos: 'Verbos',
    adjetivos: 'Adjetivos',
  },
  library: {
    seoTitle: 'Vocabulário japonês: listas do N5 ao N1',
    seoDescription:
      'Palavras japonesas com leitura, significado em português e pronúncia, e as listas completas do JLPT, do N5 ao N1.',
    title: 'Vocabulário',
    description: 'Explore e ouça as palavras do seu caminho, ou abra a lista completa de cada nível do JLPT.',
    practiceCta: 'Treinar',
    wordBank: 'Banco de palavras',
    /** Sits between the word count and the mastered count: "45 palavras · 0 dominadas". */
    wordCountSuffix: (_count: number) => ' palavras · ',
    /** Follows the mastered count. */
    masteredCountSuffix: (_count: number) => ' dominadas',
    searchPlaceholder: 'Buscar por palavra, kana ou significado…',
    stats: {
      mastered: 'Dominadas',
      learning: 'Aprendendo',
      new: 'Novas',
    },
    /** The badge on each word card. */
    status: {
      mastered: 'Dominada',
      learning: 'Aprendendo',
      new: 'Nova',
    },
    allCategories: 'Todas',
    gridView: 'Visualização em grade',
    listView: 'Visualização em lista',
    filteredCount: (count: number) => `${count} palavra${count !== 1 ? 's' : ''}`,
    clearFilter: 'Limpar filtro',
    emptyTitle: 'Nenhuma palavra encontrada',
    emptyHint: 'Tente outro termo ou limpe os filtros.',
    clearFilters: 'Limpar filtros',
    previousPage: 'Página anterior',
    nextPage: 'Próxima página',
    /** Names of the groups of chips, for a screen reader. */
    levelLabel: 'Nível',
    categoryLabel: 'Categoria',
    viewLabel: 'Visualização',
    pagesLabel: 'Páginas',
  },
  wordList: {
    mastery: 'Domínio',
    listen: (kana: string) => `Ouvir ${kana}`,
  },
  train: {
    seoTitle: 'Treino de Vocabulário',
    seoDescription:
      'Estude vocabulário japonês N5 com flashcards, seleção de leitura, combinação de pares e quiz de tradução.',
    title: 'Treino · Vocabulário',
    description: 'Treine palavras N5 com quatro modos de estudo.',
    settings: 'Configurar',
    modesTitle: 'Modos de treino',
    /** Keyed by VocabularyTrainingMode, the ids the mode cards and their test ids use. */
    modes: {
      flashcards: { title: 'Flashcards', desc: 'Vire o card e avalie sua memória.', tag: 'Clássico' },
      translation_quiz: {
        title: 'Múltipla escolha',
        desc: 'Escolha o significado correto entre 4 opções.',
        tag: 'Rápido',
      },
      matching_pairs: { title: 'Ligar pares', desc: 'Combine cada palavra ao seu significado.', tag: 'Memória' },
      word_selection: {
        title: 'Seleção de leitura',
        desc: 'Escolha a leitura correta da palavra.',
        tag: 'Leitura',
      },
    } satisfies Record<VocabularyTrainingMode, ModeCopy>,
    /** Precedes an arrow icon, so it ends with a space. */
    practice: 'Praticar ',
    stats: {
      available: 'Palavras disponíveis',
      weak: 'Difíceis para revisar',
      mastered: 'Palavras dominadas',
    },
    /** Back to the mode cards, beside "Configurar". */
    exit: 'Modos',
    sessionScore: (correct: number, total: number) => `${correct}/${total} acertos nesta sessão`,
    wordCount: (count: number) => `${count} palavra${count !== 1 ? 's' : ''}`,
    translationHint: 'Mostrar tradução como dica',
    noWords: 'Nenhuma palavra com esses filtros. Escolha outro escopo ou outra categoria.',
    /** In the matching mode. */
    onlyOneWord: 'Só há uma palavra com esses filtros, e ligar pares precisa de pelo menos duas. Escolha outros filtros ou outro modo.',
    config: {
      title: 'Configuração',
      description: 'Filtre quais palavras entram no treino',
      scope: 'Escopo',
      scopeAll: (count: number) => `Todas (${count})`,
      scopeNew: (count: number) => `Novas (${count})`,
      scopeWeak: (count: number) => `Difíceis (${count})`,
      scopeMastered: (count: number) => `Dominadas (${count})`,
      category: 'Categoria',
      allCategories: 'Todas as categorias',
    },
  },
  /** Copy shared by the practice modes while a session runs. */
  session: {
    revealHint: 'Clique para revelar',
    /** The answer bar before the card is turned, and after. */
    frontHint: 'Pense no significado e vire o cartão.',
    backHint: 'E aí, acertou?',
    showAnswer: 'Ver resposta',
    missedIt: 'Errei',
    gotIt: 'Acertei',
    next: 'Próxima',
    showFront: 'Ver frente',
    showTranslation: 'Ver tradução',
    meaningQuestion: 'O que significa?',
    readingQuestion: 'Qual é a leitura?',
    correctReadingWas: 'A leitura correta era',
  },
  pairs: {
    roundDone: 'Pares formados neste round',
    sessionScore: (correct: number, total: number) =>
      `Sessão: ${correct}/${total} correto${total !== 1 ? 's' : ''}`,
    newRound: 'Novo round',
    found: (matched: number, total: number) => `${matched}/${total} pares encontrados`,
    instructions: 'Clique em uma palavra japonesa, depois no par correspondente.',
  },
};
