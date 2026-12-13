/** The JLPT word and kanji lists (/vocabulario/jlpt/:level) and the credits page (/creditos). */
export const jlpt = {
  list: {
    seoTitle: (level: string) => `Vocabulário e kanji do JLPT ${level} com significado em português`,
    seoDescription: (level: string, words: number, kanji: number) =>
      `As ${words} palavras e os ${kanji} kanji da lista do JLPT ${level}, com leitura, romaji e significado em português.`,
    title: (level: string) => `Lista do JLPT ${level}`,
    description: (words: number, kanji: number) => `${words} palavras e ${kanji} kanji`,
    notFoundTitle: 'Lista não encontrada',
    notFoundBody: 'Ainda não temos lista para esse nível. Por enquanto, há listas para o N5 e o N4.',
    intro:
      'Desde 2010, o JLPT não publica lista oficial de vocabulário. A lista mais usada é a de Jonathan Waller, a mesma que o jisho.org mostra: uma estimativa bem aceita do que cada nível cobra, não uma lista oficial. Os significados em português foram escritos para o Koto.',
    howToUse:
      'Use a lista para conferir o que falta, não para decorar de cima a baixo: as palavras ficam bem mais fáceis quando aparecem em frases.',
    creditsLink: 'Fontes e licenças',
    dataCredit:
      'Dados de dicionário: JMdict e KANJIDIC2, do Electronic Dictionary Research and Development Group (EDRDG), sob a licença CC BY-SA 4.0.',
    dataCreditLink: 'Créditos e licenças',
    loading: 'Carregando a lista…',
    loadError: 'Não foi possível carregar a lista. Confira a conexão e tente de novo.',
    retry: 'Tentar de novo',
    tabs: {
      words: (count: number) => `Palavras (${count})`,
      kanji: (count: number) => `Kanji (${count})`,
    },
    searchPlaceholder: 'Buscar em japonês, romaji ou português',
    clearSearch: 'Limpar busca',
    resultCount: (shown: number, total: number) => (shown === total ? `${total} itens` : `${shown} de ${total}`),
    empty: 'Nada encontrado com essa busca.',
    listen: (word: string) => `Ouvir ${word}`,
    onyomi: 'On',
    kunyomi: 'Kun',
    strokes: (count: number) => (count === 1 ? '1 traço' : `${count} traços`),
    wordsWithKanji: 'Palavras com este kanji',
    otherLevels: 'Outros níveis',
    levelLink: (level: string, words: number, kanji: number) => `JLPT ${level}: ${words} palavras, ${kanji} kanji`,
    practiceVocabulary: 'Treinar vocabulário',
    practiceKanji: 'Treinar kanji',
  },
  library: {
    title: 'Listas completas do JLPT',
    body: 'Todas as palavras e kanji de cada nível, com leitura e significado em português.',
  },
  credits: {
    seoTitle: 'Créditos e licenças',
    seoDescription: 'Os dicionários e listas abertas que o Koto usa, com autores e licenças.',
    title: 'Créditos e licenças',
    intro:
      'Parte do conteúdo do Koto vem de dicionários e listas abertas, feitos por pessoas que escolheram compartilhar o trabalho. Esta página diz o que veio de onde, e sob qual licença.',
    sourcesTitle: 'Dados abertos que o Koto usa',
    usedFor: 'Usado para',
    licence: 'Licença',
    sources: {
      waller: 'Escolher quais palavras e kanji entram em cada nível do JLPT.',
      yomitan: 'Ligar cada palavra da lista ao dicionário JMdict e escolher a grafia mais usada hoje.',
      jmdict: 'Número de cada palavra no dicionário e as grafias possíveis.',
      kanjidic: 'Leituras on e kun, número de traços e significado em inglês de cada kanji.',
      bluskyo: 'As listas de kanji do JLPT em formato de planilha.',
      kanjivg: 'A ordem dos traços mostrada nos exercícios de kana e kanji.',
    },
    // The EDRDG's sample acknowledgement (edrdg.org/edrdg/sample.html), in pieces around its four links.
    edrdg: {
      before: 'Este site usa os arquivos de dicionário ',
      between: ' e ',
      afterFiles: '. Esses arquivos são propriedade do ',
      afterGroup: ' e são usados de acordo com a ',
      licence: 'licença do grupo',
      end: '.',
    },
    oursTitle: 'O que o Koto escreveu',
    oursBody:
      'Os significados em português das listas do JLPT foram escritos para o Koto e, como os dados que acompanham, estão sob a licença CC BY-SA 4.0: qualquer pessoa pode copiar e adaptar, desde que dê o crédito e compartilhe sob a mesma licença. As lições, mnemônicos, exercícios e guias do Koto são do Koto.',
    listsLink: 'Ver as listas do JLPT',
  },
};
