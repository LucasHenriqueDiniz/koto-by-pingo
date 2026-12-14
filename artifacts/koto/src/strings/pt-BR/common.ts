/** The app shell: navigation, footer, the 404 page and messages shared by several pages. */
export const common = {
  confirmLeaveSession:
    'Você tem um treino em andamento. Sair agora vai descartar o progresso desta sessão. Deseja continuar?',
  nav: {
    home: 'Início',
    path: 'Trilha',
    kana: 'Kana',
    kanji: 'Kanji',
    vocabulary: 'Vocabulário',
    vocabularyTraining: 'Treino Vocab',
    exams: 'Simulados',
    guides: 'Guias',
    progress: 'Progresso',
    settings: 'Configurações',
    signIn: 'Entrar',
    myAccount: 'Minha conta',
    sidebarLabel: 'Navegação lateral',
    expandMenu: 'Expandir menu',
    collapseMenu: 'Recolher menu',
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
    /** Followed by links to the other Pingo apps (constants/brand.ts). */
    family: 'Da família Pingo:',
    linksLabel: 'Links institucionais',
    guides: 'Guias',
    about: 'Sobre',
    privacy: 'Privacidade',
    terms: 'Termos',
    contact: 'Contato',
    credits: 'Créditos',
  },
  notFound: {
    seoTitle: 'Página não encontrada',
    seoDescription: 'A página que você procura não existe.',
    message: 'Esta página não existe ou foi movida.',
    backHome: 'Voltar ao início',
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
