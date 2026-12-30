/** The pages a learner keeps coming back to: home (/home), progress, settings and sign-in. */

const attempts = (count: number): string => (count === 1 ? 'tentativa' : 'tentativas');

export const app = {
  home: {
    seoTitle: 'Seu painel de estudos de japonês',
    seoDescription: 'Continue de onde parou: treine kana, vocabulário e simulados com progresso real, no seu ritmo.',
    greeting: 'Bora treinar japonês hoje?',
    lead: 'Um passo da trilha e um treino rápido por dia já fazem diferença.',
    practiceKana: 'Treinar kana',
    /** Under the squares of the next step. */
    stepKana: 'Os kana deste passo',
    /** Beside a lesson: the two steps that come next. */
    upNext: 'Depois deste',
    /** Pingo's letter: the lessons that come back days later. */
    letter: {
      title: 'Você ainda lembra?',
      text: (questions: number) => (questions === 1 ? '1 pergunta de uma aula que você já fez.' : `${questions} perguntas de aulas que você já fez.`),
      open: 'Abrir a cartinha',
      skip: 'Hoje não',
    },
    reviewTitle: 'Para revisar',
    reviewText: 'Os kana que você mais errou.',
    review: 'Revisar',
    startEyebrow: 'Primeiro passo da trilha',
    resumeEyebrow: 'Continue de onde parou',
    resume: 'Continuar',
    /** Over the progress bar of the next step's level: "Kana: ler do zero · 3 de 12 passos". */
    levelOf: (level: string, progress: string) => `${level} · ${progress}`,
    quickAccess: 'Treino rápido',
    /** Labels of the quick-start buttons, by kana training mode. */
    quickModes: {
      flashcards: 'Flashcards',
      multiple_choice: 'Quiz',
      listening: 'Escuta',
      tracing: 'Desenhar',
    },
    progressTitle: 'Seu progresso',
    masteredKana: 'kana dominados',
    accuracy: 'de acerto',
    today: 'exercícios hoje',
    weekTitle: 'Sua semana',
    /** The big line of the week panel. */
    streak: (days: number) => (days === 1 ? '1 dia seguido' : `${days} dias seguidos`),
    streakToday: 'Hoje já conta. Bom trabalho!',
    streakPending: 'Faça um treino hoje para manter a sequência.',
    /** Initials of the weekdays, Sunday first (Date.getDay()). */
    weekdays: ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'],
    dayStudied: (date: string) => `${date}: treinou`,
    dayMissed: (date: string) => `${date}: sem treino`,
    wordOfDay: 'Palavra do dia',
    /** Only in the Android app: the areas its tab bar does not have. */
    more: {
      title: 'Mais para estudar',
      kana: 'A tabela, os treinos e a revisão',
      kanji: 'Os primeiros, do N5 e do N4',
      guides: 'Leituras curtas que explicam o porquê',
    },
  },
  progress: {
    seoTitle: 'Progresso',
    seoDescription: 'Acompanhe seu progresso nos estudos de japonês: kana, vocabulário e simulados.',
    title: 'Progresso',
    description: 'Acompanhe sua evolução nos estudos.',
    empty: {
      title: 'Nenhum treino registrado.',
      hint: 'Comece com kana para criar sua base, depois passe para vocabulário e simulados.',
      start: 'Começar agora',
    },
    stats: {
      masteredKana: 'Kana dominados',
      kanaComplete: (percent: number) => `${percent}% do total completo`,
      masteredKanji: 'Kanji dominados',
      kanjiSeen: (count: number) => `${count} já vistos`,
      /** Follows the mastered count: "12/120 palavras". */
      outOfWords: (total: number) => `/${total} palavras`,
      masteredVocabulary: 'Vocabulário dominado',
      wordsSeen: (count: number) => `${count} já vistas`,
      /** Unit next to this week's attempt count. */
      attemptsUnit: attempts,
      thisWeek: 'Esta semana',
      weekScope: 'Todos os treinos',
    },
    kanaMastery: {
      title: 'Domínio de Kana',
      summary: (mastered: number, total: number, percent: number) =>
        `${mastered} de ${total} dominados · ${percent}% completo · grupo básico`,
    },
    kanjiMastery: {
      title: 'Domínio de Kanji',
      summary: (mastered: number, total: number, percent: number) =>
        `${mastered} de ${total} dominados · ${percent}% completo`,
    },
    legend: {
      mastered: (count: number) => `Dominado (${count})`,
      learning: (count: number) => `Aprendendo (${count})`,
      new: 'Novo',
    },
    weekly: {
      title: 'Atividade semanal',
      summary: (count: number) => `${count} ${attempts(count)} esta semana`,
    },
    reviews: {
      title: 'Próximas revisões',
      seeAll: 'Ver todas →',
      none: 'Nenhum kana difícil agora. Bom trabalho!',
      /** Before the first kana answer, when "no hard kana" would be praise for nothing. */
      noKanaYet: 'Treine kana, e os que você mais errar aparecem aqui.',
    },
    calendar: {
      title: 'Calendário de atividade',
      lastWeeks: (weeks: number) => `Últimas ${weeks} semanas`,
      less: 'menos',
      more: 'mais',
      /** Row labels of the calendar, Monday first. */
      weekdays: ['Sg', 'Te', 'Qa', 'Qi', 'Sx', 'Sb', 'Do'],
      dayTitle: (date: string, count: number) => `${date}: ${count} ${attempts(count)}`,
    },
    reset: {
      title: 'Resetar progresso',
      description: 'Remove todos os dados de treino do dispositivo.',
      button: 'Resetar',
      confirmTitle: 'Resetar todo o progresso?',
      confirmDescription:
        'Isso apaga permanentemente suas tentativas de kana, kanji, vocabulário e simulados salvas neste dispositivo. Essa ação não pode ser desfeita.',
      cancel: 'Cancelar',
      confirm: 'Confirmar reset',
      /** After any reset's text, for who is signed in. */
      accountToo: 'Como você está com a conta aberta, isso também apaga da conta e dos seus outros dispositivos.',
    },
  },
  weeklyChart: {
    today: 'Hoje',
    /** Short weekday names, Sunday first, indexed by Date.getDay(). */
    weekdays: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
  },
  syncBanner: {
    title: 'Progresso na sua conta',
    /** `when`: day and time, already in the reader's language. */
    saved: (when: string) => `Salvo na conta. Última vez: ${when}.`,
    syncing: 'Salvando na conta...',
    error: 'Ainda não deu para salvar na conta. O progresso está neste dispositivo, e o app tenta de novo sozinho.',
    errorSince: (when: string) =>
      `Não deu para salvar na conta agora. A última vez foi em ${when}. O que veio depois está neste dispositivo, e o app tenta de novo sozinho.`,
    /** This browser's progress was last sent to another account. */
    someoneElses: 'O progresso deste dispositivo é de outra conta. Nada foi enviado. Se ele também é seu, junte-o a esta conta.',
    scope:
      'O que você treina vai para a conta sozinho e aparece nos seus outros dispositivos.',
    sync: 'Salvar agora',
    retry: 'Tentar de novo',
    join: 'Juntar a esta conta',
  },
  settings: {
    seoTitle: 'Configurações',
    seoDescription: 'Ajuste o tema, a voz e as preferências do Pingo Japonês.',
    title: 'Configurações',
    description: 'Personalize sua experiência no Pingo Japonês.',
    profile: {
      /** Shown for a visitor who has not signed in. */
      guestName: 'Visitante',
      localOnly: 'Seu progresso fica salvo neste dispositivo.',
      levelBadge: 'Iniciante',
      localBadge: 'Treino local',
      signIn: 'Entrar',
    },
    study: {
      title: 'Estudo',
      /** Only where the platform has a reminder: the Android app. */
      reminder: {
        label: 'Lembrete diário',
        description: 'Um aviso por dia, na hora que você escolher, para abrir o treino de kana.',
        time: 'Horário do lembrete',
        blocked:
          'O Android está bloqueando as notificações do Pingo Japonês. Libere em Configurações do aparelho > Apps > Pingo Japonês > Notificações e ative o lembrete de novo.',
      },
    },
    appearance: {
      title: 'Aparência',
      theme: 'Tema',
      /** By AppSettings['theme']. */
      themes: {
        light: 'Claro',
        dark: 'Escuro',
        system: 'Auto',
      },
    },
    language: {
      title: 'Idioma da Interface',
      /** The 'auto' option. The languages themselves are named in their own language, in the page. */
      auto: 'Automático',
      autoHint: 'Automático segue o idioma do seu dispositivo.',
    },
    account: {
      title: 'Conta e dados',
      progressLink: 'Ver progresso e resetar dados',
      manage: 'Gerenciar conta',
      signOut: 'Sair',
      signInToSync: 'Entrar para ter o progresso em outros dispositivos',
    },
    /** The pages about the app, only in the Android app: the site has them in its footer. */
    about: { title: 'Sobre o app' },
    /** Only where the app shows AdMob ads: the Android app. */
    ads: {
      title: 'Anúncios',
      age: {
        label: 'Sua idade',
        description: 'Com menos de 18 anos, ou sem resposta, os anúncios não usam seus dados para personalização.',
      },
      privacy: {
        label: 'Privacidade dos anúncios',
        description: 'Reveja o consentimento que você deu para os anúncios.',
      },
    },
  },
  /**
   * The Android app's one age question, put once when ads start. It only picks how ads are
   * requested; the settings can change the answer.
   */
  adsAge: {
    title: 'Quantos anos você tem?',
    description:
      'É só para os anúncios. Com menos de 18 anos, ou sem resposta, eles não usam seus dados para personalização. Dá para mudar em Configurações.',
    under18: 'Menos de 18',
    adult: '18 ou mais',
    skip: 'Prefiro não dizer',
  },
  /** The daily reminder's notification, as the phone shows it outside the app. */
  reminder: {
    title: 'Bora treinar japonês hoje?',
    body: 'Um treino rápido de kana leva só alguns minutos.',
    /** The name of this kind of notification in the phone's settings. */
    channelName: 'Lembrete diário',
  },
  signIn: {
    /** The X of the bar: back to the start without signing in. */
    back: 'Voltar sem entrar',
    seoTitle: 'Entrar',
    seoDescription: 'Entre na sua conta do Pingo Japonês e continue seus treinos de japonês em qualquer dispositivo.',
    /** The hero headline, split by a line break. */
    heroLine1: 'Aprenda japonês',
    heroLine2: 'do jeito certo.',
    heroSubtitle: 'Kana, vocabulário e escuta — tudo em um só lugar.',
    features: {
      adaptive: 'Treinos adaptativos por nível',
      progress: 'O mesmo progresso em todos os seus dispositivos',
      listening: 'Treino de escuta e pronúncia',
    },
    optionalNote:
      'Entrar é opcional: o Pingo Japonês funciona sem conta. Com ela, seu progresso é salvo na conta e aparece nos seus outros dispositivos.',
  },
};
