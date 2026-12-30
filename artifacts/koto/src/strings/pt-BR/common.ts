/** The app shell: navigation, footer, the 404 page and messages shared by several pages. */
export const common = {
  /** The X of a dialog. */
  close: 'Fechar',
  confirmLeaveSession:
    'Você tem um treino em andamento. Sair agora vai descartar o progresso desta sessão. Deseja continuar?',
  /** The same question when the session is stored as it goes: a mock exam. */
  confirmLeaveKeptSession:
    'Quer sair agora? Suas respostas ficam guardadas neste navegador, e você pode continuar de onde parou.',
  /** The button that stops what moves by itself on a scene. */
  motion: { stop: 'Parar o movimento do cenário', start: 'Voltar a mover o cenário' },
  nav: {
    home: 'Início',
    path: 'Trilha',
    kana: 'Kana',
    kanji: 'Kanji',
    vocabulary: 'Vocabulário',
    vocabularyTraining: 'Treino Vocab',
    /** The menu of the header that holds the three above, and what it says under each. */
    practice: 'Treinos',
    practiceAbout: {
      kana: 'Hiragana e katakana',
      kanji: 'Os primeiros, do N5 e do N4',
      vocabulary: 'Palavras para ouvir e ler',
    },
    exams: 'Simulados',
    guides: 'Guias',
    progress: 'Progresso',
    settings: 'Configurações',
    signIn: 'Entrar',
    myAccount: 'Minha conta',
    mainLabel: 'Navegação principal',
    skip: 'Pular para o conteúdo',
    /** Read after the area's name, on the tag that opens the family's menu: "Japonês, trocar de Pingo". */
    switchArea: ', trocar de Pingo',
    /** The flame at the end of the bar, which leads to the progress. Null: not known yet. */
    streak: (streak: { days: number; today: boolean } | null) =>
      !streak ? 'Seu progresso'
      : streak.days === 0 ? 'Seu progresso: nenhum dia seguido ainda'
      : `Seu progresso: ${streak.days} ${streak.days === 1 ? 'dia seguido' : 'dias seguidos'}${streak.today ? '' : ', hoje ainda sem treino'}`,
    /** The logo's link: "Pingo Japonês: página inicial". */
    logoLabel: (name: string) => `${name}: página inicial`,
    breadcrumbLabel: 'Você está aqui',
  },
  /** The avatar in the bar and the menu it opens, as on the other Pingo sites. */
  account: {
    button: (email: string) => `Conta Pingo: ${email}`,
    signedInAs: 'Conectado como',
    free: 'Grátis',
    friend: 'Amigo do Pingo',
    premium: 'Premium',
    premiumSoon: 'Amigo do Pingo, em breve',
    premiumOnSale: 'Seja Amigo do Pingo',
    progress: 'Seu progresso',
    account: 'Minha conta',
    signOut: 'Sair',
  },
  bottomNav: {
    label: 'Navegação mobile',
    home: 'Início',
    path: 'Trilha',
    kana: 'Kana',
    vocabulary: 'Vocab',
    exams: 'Provas',
    progress: 'Progresso',
  },
  footer: {
    /** Follows "© <year>", so it starts with a space. */
    rights: ' Pingo Estudos. Todos os direitos reservados.',
    linksLabel: 'Links institucionais',
    blurb: 'Japonês em pequenos treinos diários: kana, kanji, vocabulário e simulados no estilo JLPT, de graça.',
    trainHeading: 'Treinar',
    siteHeading: 'Sobre o site',
    familyHeading: 'Família Pingo',
    guides: 'Guias',
    about: 'Sobre',
    privacy: 'Privacidade',
    terms: 'Termos',
    contact: 'Contato',
    credits: 'Créditos',
  },
  /** Japanese read aloud (hooks/useSpeak.ts). */
  speech: {
    noVoice: 'Não deu para tocar o som em japonês. Confira a internet, ou instale uma voz japonesa nas configurações do celular ou do computador.',
  },
  /** Who reads Japanese aloud (components/voice). The names of the voices are the same in every language. */
  voice: {
    title: 'Quem lê para você',
    hint: 'Toque numa voz para ouvir. A que você escolher lê em todas as páginas.',
    names: { hana: 'Hana', aiko: 'Aiko', hiro: 'Hiro', kenji: 'Kenji', device: 'Aparelho' },
    about: { hana: 'Voz de mulher', aiko: 'Voz de mulher, mais aguda', hiro: 'Voz de homem', kenji: 'Voz de homem, mais grave', device: 'A voz japonesa do seu celular ou computador' },
    deviceSilent: 'Este aparelho não tem voz em japonês',
    note: 'As quatro primeiras são vozes feitas por computador. Sem internet, quem lê é a voz do aparelho.',
    button: (name: string) => `Voz: ${name}`,
    change: (name: string) => `Voz: ${name}. Trocar a voz`,
  },
  /** The browser refused to store an answer (hooks/useProgressNotSavedNotice.ts). Never suggest clearing the site's data. */
  progressNotSaved: {
    title: 'Seu progresso não está sendo salvo',
    description:
      'Não deu para gravar sua última resposta, em geral por falta de espaço. O que já estava salvo continua aqui. Libere espaço no aparelho e abra o Pingo Japonês de novo. Não limpe os dados do site: isso apaga seu progresso.',
  },
  /** About, privacy, terms, contact and credits (components/ui/EditorialPage.tsx). */
  editorial: {
    tocLabel: 'Nesta página',
  },
  notFound: {
    seoTitle: 'Página não encontrada',
    seoDescription: 'A página que você procura não existe.',
    message: 'Esta página não existe ou foi movida.',
    backHome: 'Voltar ao início',
    goToPath: 'Ir para a trilha',
    whereTo: 'Para onde você quer ir?',
  },
  contact: {
    seoTitle: 'Contato',
    seoDescription: 'Entre em contato com a equipe do Pingo Japonês.',
    title: 'Contato',
    intro: 'Para dúvidas, sugestões, erros no conteúdo ou pedidos sobre privacidade, escreva para:',
    subjectHint: 'Dizer no assunto do que se trata ajuda a responder mais rápido:',
    subjects: [
      'dúvida sobre o app;',
      'erro no conteúdo, com a página e o caractere ou a palavra;',
      'sugestão;',
      'privacidade e LGPD, como pedir a exclusão dos dados da sua conta.',
    ],
  },
};
