/**
 * The mock exams: the hub (/simulados) and one exam's intro, session and results (/simulados/:slug).
 * The questions themselves are content written per locale, in data/mockExams.ts.
 *
 * Strings that follow a number in the JSX start with a space, so the rendered text nodes stay
 * split as they were (`{16}{questionsUnit(16)}`).
 */
export const exams = {
  unofficial: 'Não oficial',
  /** The name under each level's code on the hub cards. */
  levelNames: {
    N5: 'Básico',
    N4: 'Elementar',
    N3: 'Intermediário',
    N2: 'Pré-Avançado',
    N1: 'Avançado',
  },
  /** Follows a question count. */
  questionsUnit: (count: number): string => (count === 1 ? ' questão' : ' questões'),
  hub: {
    seoTitle: 'Mini simulados inspirados no JLPT',
    seoDescription:
      'Mini simulados não oficiais inspirados no JLPT, do N5 ao N1, com vocabulário, leitura e gramática e a explicação de cada resposta.',
    title: 'Simulados JLPT',
    description: 'Teste seu nível com mini simulados inspirados no JLPT.',
    inspired: 'Inspirado no JLPT',
    heroTitle: 'Teste seus conhecimentos',
    heroText:
      'Mini simulados inspirados no JLPT, com questões de vocabulário, leitura e gramática. O JLPT é aplicado pela Japan Foundation e pelo JEES; o Pingo Japonês não tem vínculo com essas instituições.',
    examsTaken: 'Simulados feitos',
    averageScore: 'Média geral',
    currentLevel: 'Nível atual',
    chooseTitle: 'Escolha um simulado',
    /** Follows a section's time limit. */
    minutesUnit: ' min',
    /** Follows the exam's estimated minutes. */
    totalMinutesUnit: ' min no total',
    startNow: 'Iniciar agora',
    historyTitle: 'Histórico de simulados',
    historyColumns: {
      exam: 'Simulado',
      date: 'Data',
      score: 'Resultado',
      correct: 'Acertos',
    },
    /** Beside the level code in a history row. */
    historyExam: 'Simulado',
  },
  notFound: {
    title: 'Simulado não encontrado',
    description: 'Este simulado não existe ou foi removido.',
    hint: 'Verifique o link ou volte para escolher outro simulado.',
    back: 'Ver simulados',
  },
  intro: {
    seoTitle: (examTitle: string) => `${examTitle} inspirado no JLPT`,
    headerDescription: (level: string) => `Nível ${level} · não oficial, inspirado no JLPT`,
    /** Followed by the level code. */
    inspiredByLevel: 'Inspirado no JLPT ',
    stats: {
      questions: 'questões',
      sections: 'seções',
      minutes: 'minutos',
    },
    startTimed: 'Simulado cronometrado',
    startPractice: 'Treino livre, sem tempo',
    inProgressTitle: 'Simulado em andamento',
    resume: 'Continuar',
    /** Above the two start buttons, when there is an exam to continue. */
    startOver: 'Ou comece de novo. As respostas guardadas são apagadas.',
    coverageTitle: 'O que cai',
    /** Follows a section's question count. */
    aboutMinutes: (minutes: number) => ` · cerca de ${minutes} min`,
    howItWorksTitle: 'Como funciona',
    howItWorks: [
      'No simulado cronometrado, um relógio corre durante a prova e a barra no topo mostra quanto falta do tempo sugerido. Ele não encerra a prova: serve para você medir o próprio ritmo.',
      'No treino livre não há relógio. Use para estudar com calma, lendo cada explicação.',
      'Depois de escolher uma alternativa, a resposta certa e a explicação aparecem na hora. Você pode voltar às questões anteriores e trocar de seção pelas abas.',
      'No fim, o resultado mostra o acerto por seção e revê cada questão, com a sua resposta, a correta e o porquê.',
      'A nota do simulado cronometrado é sobre todas as questões, inclusive as puladas. A do treino livre é só sobre as respondidas.',
      'Se você sair no meio, suas respostas ficam guardadas neste navegador. Volte aqui e escolha "Continuar".',
      'O resultado fica salvo neste navegador e aparece no histórico da página de simulados.',
    ],
    disclaimer:
      'Estas questões foram escritas para o Pingo Japonês e não reproduzem provas reais. O JLPT é aplicado pela Japan Foundation e pelo JEES e tem uma seção de compreensão auditiva, que este mini simulado não tem; o Pingo Japonês não tem vínculo com essas instituições.',
  },
  session: {
    title: (level: string) => `Simulado · ${level}`,
    quit: 'Sair',
    practiceBanner: 'Treino livre — sem limite de tempo',
    sectionQuestions: (count: number) => `${count} ${count === 1 ? 'questão' : 'questões'} nesta seção`,
    position: (current: number, total: number) => `Questão ${current} de ${total}`,
    questionLabel: 'Questão',
    explanation: 'Explicação',
    previous: 'Anterior',
    /** The tooltip of a progress dot. */
    questionNumber: (index: number) => `Questão ${index}`,
    finish: 'Finalizar',
    next: 'Próximo',
    answered: (answered: number, total: number) => `${answered} de ${total} questões respondidas`,
    sectionsTitle: 'Seções',
    timer: 'Tempo',
    timedChip: 'Cronometrado',
    practiceChip: 'Treino livre',
  },
  results: {
    title: 'Resultado · Simulado',
    scoreLabel: (level: string) => `Resultado · ${level} · não oficial`,
    /** Follows the score's "%", here and in the history: what the score is over. */
    scoreBasis: {
      exam: 'de acerto na prova toda',
      answered: 'de acerto nas respondidas',
    },
    excellent: '✨ Excelente!',
    good: '👍 Bom!',
    keepPracticing: '💪 Continue praticando',
    correct: 'Corretas',
    incorrect: 'Incorretas',
    skipped: 'Puladas',
    /** When the browser had no room for the result. */
    notSaved:
      'Este resultado não coube no navegador e não está no histórico. Libere espaço no aparelho e tente salvar de novo. Se você refizer o simulado antes disso, ele se perde.',
    retrySave: 'Salvar de novo',
    bySectionTitle: 'Desempenho por seção',
    retake: 'Refazer simulado',
    back: 'Voltar',
    reviewTitle: 'Revisão das questões',
    /** Followed by the answer given. */
    yourAnswer: 'Sua resposta: ',
    /** Also in place of the score of a section with no answer. */
    notAnswered: 'não respondida',
    /** Followed by the right answer. */
    correctAnswer: 'Correta: ',
  },
};
