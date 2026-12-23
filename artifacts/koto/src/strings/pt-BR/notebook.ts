/** The notebook: the square where a kana is written by hand, the table of kana, the reading sheet and the stamps. */
export const notebook = {
  board: {
    /** What a screen reader hears on the square. */
    label: (kana: string, stroke: number, total: number) =>
      `Quadrado do ${kana}, traço ${stroke} de ${total}. Passe o dedo ou o mouse. No teclado, Enter faz o traço.`,
    labelDone: (kana: string) => `${kana}, escrito`,
    start: 'Comece no ponto 1 e trace por cima.',
    startFromMemory: (kana: string) => `Agora de memória: escreva o ${kana}.`,
    next: (stroke: number) => `Isso. Agora o traço ${stroke}.`,
    nextFromMemory: 'Isso. Agora o próximo, de memória.',
    done: (kana: string, romaji: string) => `Certo! ${kana} se lê “${romaji}”.`,
    doneFromMemory: 'De memória! Nas escolas do Japão, a flor vermelha quer dizer “muito bem”.',
    doneWithHelp: 'Saiu com ajuda. Tente mais uma vez sem ver o traço.',
    mastered: (kana: string) => `Carimbado! Você domina o ${kana}.`,
    misses: {
      tooShort: 'Segure e arraste até o fim do traço.',
      backwards: 'Este traço vai para o outro lado.',
      wrongStart: 'Comece no ponto vermelho.',
      wrongStartFromMemory: 'Este traço começa em outro lugar.',
      unfinished: 'Quase. Vá até o fim do traço.',
      offPath: 'Siga o modelo claro, com calma.',
      offPathFromMemory: 'Não foi por aí. Tente de novo.',
    },
    stroke: (stroke: number, total: number) => `Traço ${stroke} de ${total}`,
    strokes: (total: number) => `${total} traço${total === 1 ? '' : 's'}`,
    /** The row of squares that adds one stroke at a time. */
    order: 'Ordem dos traços',
    show: 'Ver o traço',
    clear: 'Apagar e escrever de novo',
    skipTo: (kana: string) => `Pular para o ${kana}`,
    writeNext: (kana: string) => `Escrever o ${kana}`,
    fromMemory: 'Agora sem o modelo',
    fromMemoryAgain: 'De novo sem o modelo',
  },
  table: {
    states: {
      new: 'novo',
      learning: 'treinando',
      weak: 'para revisar',
      mastered: 'dominado',
    },
    /** A square of the table, for a screen reader and the tooltip: "あ, a, treinando". */
    cell: (kana: string, romaji: string, state: string) => `${kana}, ${romaji}, ${state}`,
    /** The same with the numbers: "71% de acerto em 7 respostas". */
    record: (percent: number, answers: number) => `${percent}% de acerto em ${answers} resposta${answers === 1 ? '' : 's'}`,
    legend: 'O que cada quadrado quer dizer',
    count: (mastered: number, total: number) => ({ mastered: String(mastered), rest: ` de ${total}` }),
    countLabel: (mastered: number, total: number) => `${mastered} de ${total} dominados`,
  },
  sheet: {
    title: 'Agora leia',
    intro: 'Escreva o som embaixo de cada kana, em letras nossas, e entregue para o Pingo corrigir.',
    field: (kana: string) => `Som do ${kana}`,
    right: (kana: string) => `${kana}: certo`,
    wrong: (kana: string, romaji: string) => `${kana}: errado, é ${romaji}`,
    submit: 'Entregar para correção',
    again: 'Fazer outra folha',
    empty: 'A folha está em branco. Escreva pelo menos um som.',
    perfect: 'Folha sem erro.',
    corrected: 'O certo está em vermelho, no canto de cada quadrado.',
    counts: 'Cada resposta contou para o seu progresso.',
  },
  mnemonics: {
    title: 'Todos os macetes, para revisar',
    all: 'Todos',
    review: 'Para revisar',
    reviewEmpty: 'Nenhum por enquanto. Os kana que você errar mais aparecem aqui.',
    write: (kana: string) => `Escrever o ${kana}`,
  },
};
