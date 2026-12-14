import type { Guide } from '../../types/guides';

export const jlptN5Guide: Guide = {
  slug: 'jlpt-n5-como-funciona',
  title: 'JLPT N5: como funciona a prova e como se preparar no Brasil',
  description:
    'Seções, tempos e nota mínima do JLPT N5, como a prova é aplicada no Brasil e um plano de estudo de 12 semanas para você chegar preparado.',
  summary:
    'O N5 é o primeiro nível do JLPT, o exame de proficiência em japonês da Fundação Japão e da JEES. Este guia explica as três seções da prova, a nota mínima de aprovação e como funciona a inscrição no Brasil. No fim, há um plano de 12 semanas e erros comuns de quem fala português.',
  updatedAt: '2026-12-09',
  intro: [
    'O JLPT (Japanese-Language Proficiency Test, ou Exame de Proficiência em Língua Japonesa) certifica o japonês de quem estuda o idioma como língua estrangeira. Ele é elaborado pela Fundação Japão e pela JEES (Japan Educational Exchanges and Services) desde 1984 e, segundo a Fundação Japão em São Paulo, é o maior exame de proficiência em japonês do mundo. O N5 é o nível de entrada.',
    'Aqui você encontra o que o N5 cobra, como a prova é dividida e pontuada e como funciona a inscrição no Brasil. Os dados sobre o exame vêm das páginas oficiais listadas no fim. Confira essas páginas antes de cada edição, porque datas e regras mudam.',
    'Um aviso: o Pingo Japonês não tem vínculo com a Fundação Japão, com a JEES nem com a entidade que aplica a prova no Brasil. Os mini simulados do app são treinos não oficiais, inspirados no JLPT.',
  ],
  sections: [
    {
      heading: 'O que é o JLPT e como funcionam os cinco níveis',
      blocks: [
        {
          kind: 'paragraph',
          text: 'O JLPT é voltado a quem não tem o japonês como língua materna, sem limite de idade nem restrição de nacionalidade. São cinco níveis, do N5, o mais básico, ao N1, o mais avançado, e na inscrição você escolhe o nível que vai prestar.',
        },
        {
          kind: 'paragraph',
          text: 'O exame avalia só leitura e escuta, sem parte oral nem redação. Um certificado N5 não diz nada sobre a sua conversação.',
        },
        {
          kind: 'paragraph',
          text: 'Entre N5 e N4, a diferença é de grau. No N5, você lê expressões e textos curtos e padronizados em hiragana, katakana e kanji básicos, e tira a informação necessária de conversas breves e lentas sobre a rotina e a sala de aula. No N4, a descrição oficial já fala em ler textos sobre temas do cotidiano e acompanhar conversas do dia a dia, ainda faladas com calma.',
        },
      ],
    },
    {
      heading: 'O que o N5 cobra na prática',
      blocks: [
        {
          kind: 'paragraph',
          text: 'As descrições oficiais falam do que você consegue fazer, não de uma lista fechada de palavras. Na hora de estudar, isso vira quatro blocos:',
        },
        {
          kind: 'list',
          items: [
            'Hiragana e katakana completos, lidos sem apoio de romaji.',
            'Kanji do cotidiano: números, dias da semana, tempo, pessoas e lugares. Materiais de estudo costumam falar em cerca de 100 kanji; é uma estimativa comum, não um número oficial.',
            'Vocabulário básico: saudações, família, comida, transporte e verbos frequentes. A estimativa comum dos livros fica perto de 800 palavras, também sem valor oficial.',
            'Frases simples: partículas como は, が, を, に e で, verbos na forma ます (afirmativa, negativa e passado), adjetivos e perguntas do dia a dia.',
          ],
        },
        {
          kind: 'paragraph',
          text: 'Uma boa régua é a lista "Can-do" da Fundação Japão em São Paulo, feita com a autoavaliação de aprovados em cada nível: com ela, o N5 vira metas que você testa sozinho.',
        },
      ],
    },
    {
      heading: 'Estrutura da prova: seções e tempos',
      blocks: [
        {
          kind: 'paragraph',
          text: 'O N5 tem três seções, em sequência no mesmo dia. Tempos de resposta segundo o guia oficial de dezembro de 2026:',
        },
        {
          kind: 'table',
          caption: 'Seções do JLPT N5 e tempo de resposta',
          head: ['Seção', 'Tempo', 'O que cai'],
          rows: [
            [
              'Escrita e vocabulário: 言語知識（文字・語彙）',
              '20 min',
              'Leitura e escrita de palavras básicas em kana e kanji, e o sentido do vocabulário',
            ],
            [
              'Gramática e leitura: 言語知識（文法）・読解',
              '40 min',
              'Partículas, formas verbais e textos curtos e padronizados do cotidiano',
            ],
            [
              'Compreensão auditiva: 聴解 (chōkai)',
              '30 min',
              'Conversas breves e lentas sobre a rotina e a sala de aula',
            ],
          ],
        },
        {
          kind: 'paragraph',
          text: 'São 90 minutos de resposta, sem contar instruções e intervalos, e o tempo do 聴解 pode variar um pouco conforme os áudios. No N4, as mesmas seções duram 25, 55 e 35 minutos.',
        },
        {
          kind: 'paragraph',
          text: 'As questões são de múltipla escolha, marcadas a lápis (2B ou mais escuro) numa folha de respostas lida por máquina; resposta a caneta é invalidada. Preencha o círculo inteiro, porque marcação fraca pode não ser lida.',
        },
        {
          kind: 'paragraph',
          text: 'No Brasil, a edição de dezembro de 2026 foi aplicada pela manhã, com término previsto do N5 cerca de três horas e vinte minutos após o início.',
        },
      ],
    },
    {
      heading: 'Pontuação: como se passa no N5',
      blocks: [
        {
          kind: 'paragraph',
          text: 'A nota do N5 tem só duas partes: uma junta vocabulário, gramática e leitura; a outra é a escuta. Para passar, você precisa atingir a nota total mínima e, ao mesmo tempo, a mínima de cada parte.',
        },
        {
          kind: 'table',
          caption: 'Escala e notas mínimas do N5, com o N4 para comparar',
          head: ['Parte da pontuação', 'Escala', 'Mínimo no N5', 'Mínimo no N4'],
          rows: [
            ['Vocabulário, gramática e leitura', '0 a 120', '38', '38'],
            ['Compreensão auditiva', '0 a 60', '19', '19'],
            ['Total', '0 a 180', '80', '90'],
          ],
        },
        {
          kind: 'callout',
          title: 'A nota mínima vale para cada parte',
          text: 'Um total alto não salva uma parte fraca. Com 100 pontos em vocabulário, gramática e leitura e menos de 19 na escuta, você é reprovado. E quem falta a qualquer seção é reprovado sem nota em nenhuma parte.',
        },
        {
          kind: 'paragraph',
          text: 'A nota é uma escala padronizada, e algumas questões servem só para calibrar o exame, sem contar pontos. Não há conversão direta de acertos em nota, então treine com folga nas duas partes, sobretudo na escuta, que vale um terço da escala.',
        },
      ],
    },
    {
      heading: 'Como é a prova no Brasil',
      blocks: [
        {
          kind: 'paragraph',
          text: 'No Brasil, o JLPT é aplicado pelo Centro Brasileiro de Língua Japonesa (CBLJ), com entidades regionais em outros estados; é ele que a Fundação Japão em São Paulo indica como instituição realizadora. A inscrição é on-line, no site jlpt.org.br.',
        },
        {
          kind: 'paragraph',
          text: 'O exame acontece no primeiro domingo de dezembro e, em alguns países, também no primeiro domingo de julho. O Brasil tem as duas edições, mas nem toda cidade recebe ambas: em 2026, a lista de julho era menor. Cidades e datas mudam, então confira a página da Fundação Japão em São Paulo e a de locais do CBLJ a cada inscrição.',
        },
        {
          kind: 'paragraph',
          text: 'Em 2026, as inscrições abriram em março para a prova de julho e em agosto para a de dezembro. Pontos que costumam pegar quem presta pela primeira vez:',
        },
        {
          kind: 'list',
          items: [
            'O cadastro é refeito a cada edição; dados de anos anteriores não ficam guardados.',
            'A inscrição só vale com formulário completo, foto aprovada e pagamento no prazo.',
            'Depois de efetivada a inscrição, não dá para trocar o nível nem a cidade.',
            'O comprovante (Test Voucher) vai impresso; na tela do celular não é aceito.',
            'Leve lápis, borracha macia e documento com foto; eletrônicos são proibidos até nos intervalos.',
            'Desde julho de 2026, quem não está na sala no início de uma seção não entra mais nela, e faltar a uma seção reprova.',
          ],
        },
        {
          kind: 'paragraph',
          text: 'Em 2026, o resultado on-line foi previsto para cerca de sete semanas após cada prova; o atestado chega pelo correio em até quatro meses.',
        },
      ],
    },
    {
      heading: 'Plano de estudo de 12 semanas',
      blocks: [
        {
          kind: 'paragraph',
          text: 'O plano supõe que você começa do zero e estuda de 30 a 45 minutos quase todo dia. Se já lê kana, encurte as semanas 1 e 2.',
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            'Semanas 1 e 2: hiragana completo, depois katakana. Leia em voz alta até reconhecer cada caractere sem pensar no romaji.',
            'Semanas 3 e 4: números, dias, família, lugares e frases com です. Comece pelos kanji dos números e dos dias da semana: 日, 月, 火, 水, 木, 金 e 土.',
            'Semanas 5 e 6: verbos na forma ます (presente, negativo e passado), partículas は, が, を, に e で, e adjetivos い e な. Escreva cinco frases suas por dia.',
            'Semanas 7 e 8: horas, preços, contadores e perguntas com なに, どこ, いつ e いくら. Leia textos curtos e escute diálogos lentos todo dia.',
            'Semanas 9 e 10: forma て (pedidos com ください e ações em andamento com います), たい e ましょう. Suba a escuta para 15 minutos diários.',
            'Semana 11: prova de exemplo cronometrada (20, 40 e 30 minutos), marcando a lápis. O manual do CBLJ indica o site oficial do JLPT para exemplos de questões.',
            'Semana 12: revise só os erros, descanse na véspera e separe o voucher impresso, o lápis, a borracha e o documento.',
          ],
        },
      ],
    },
    {
      heading: 'Erros comuns de brasileiros no N5',
      blocks: [
        {
          kind: 'list',
          items: [
            'Ler pelo romaji. Ele ajuda no começo, mas vira muleta e deixa a leitura lenta.',
            'Deixar o 聴解 para depois. A escuta tem nota mínima própria e é a última seção do dia, quando o cansaço pesa.',
            'Não perceber vogais longas. A duração da vogal muda a palavra: おばさん (obasan, tia ou senhora) e おばあさん (obāsan, avó ou senhora idosa); ビル (biru, prédio) e ビール (bīru, cerveja).',
            'Ignorar o っ pequeno, que marca uma pausa curta antes da consoante: おと (oto, som) e おっと (otto, marido) são palavras diferentes.',
            'Confundir partículas: は (lido wa) marca o assunto, が (ga) o sujeito, を (o) o objeto, に (ni) o destino ou o momento, で (de) o lugar da ação. Compare がっこうに いきます (gakkō ni ikimasu, vou à escola) e がっこうで べんきょうします (gakkō de benkyō shimasu, estudo na escola).',
            'Trocar シ (shi) e ツ (tsu), ou ン (n) e ソ (so). Em シ e ン, o traço longo sobe de baixo para cima; em ツ e ソ, desce de cima para baixo.',
          ],
        },
      ],
    },
    {
      heading: 'Como usar o Pingo Japonês nessa preparação',
      blocks: [
        {
          kind: 'list',
          items: [
            'Treino de kana: base das semanas 1 e 2 e aquecimento depois. No modo de escuta, você ouve o som e escolhe o caractere.',
            'Kanji N5 e N4: estude os do N5 aos poucos e revise os erros; os do N4 são a ponte para o próximo nível.',
            'Vocabulário: palavras de nível N5 com leitura em kana, significado em português e áudio. Ouça antes de olhar o romaji.',
            'Mini simulados N5 e N4: 16 questões cada, em quatro seções (vocabulário, kana ou kanji, gramática e leitura), com a explicação de cada resposta. Não têm escuta nem reproduzem a pontuação oficial; use-os para checar conteúdo, não para prever nota.',
          ],
        },
        {
          kind: 'callout',
          title: 'O Pingo Japonês não é o JLPT',
          text: 'O Pingo Japonês é um app independente, sem vínculo com a Fundação Japão, a JEES ou o CBLJ. Os mini simulados são treinos não oficiais, inspirados no JLPT. Inscrição, datas, regras e resultados valem como publicados nas páginas oficiais.',
        },
      ],
    },
    {
      heading: 'Antes de se inscrever',
      blocks: [
        {
          kind: 'paragraph',
          text: 'O N5 é uma boa primeira meta porque é alcançável: kana firme, um núcleo de vocabulário e kanji e escuta diária. Se precisar escolher um único hábito para não largar, fique com a escuta, que tem nota mínima própria.',
        },
        {
          kind: 'paragraph',
          text: 'Antes de pagar a inscrição, confira nas páginas oficiais as datas e as cidades da edição, as regras do dia da prova e o nível certo para você. Depois, marque a data no calendário e transforme cada semana do plano em pequenos treinos diários.',
        },
      ],
    },
  ],
  practice: [
    { href: '/kana/treinar', label: 'Treinar hiragana e katakana, com modo de escuta' },
    { href: '/kanji', label: 'Kanji N5 e N4' },
    { href: '/vocabulario', label: 'Biblioteca de vocabulário N5' },
    { href: '/simulados/jlpt-n5-mini', label: 'Mini simulado N5 (inspirado no JLPT, não oficial)' },
    { href: '/guias/hiragana-pronuncia-para-brasileiros', label: 'Guia: hiragana e pronúncia para brasileiros' },
  ],
  sources: [
    {
      href: 'https://info.jees-jlpt.jp/what/',
      label: 'JEES: o que é o JLPT (objetivo, organizadores e aplicação no exterior)',
    },
    {
      href: 'https://info.jees-jlpt.jp/faq/about_jlpt.html',
      label: 'JEES: perguntas frequentes sobre o JLPT',
    },
    {
      href: 'https://info.jees-jlpt.jp/info/2026-2jisshiannnai.html',
      label: 'JEES: guia da edição de dezembro de 2026 (seções e tempos de cada nível)',
    },
    {
      href: 'https://fjsp.org.br/lingua-japonesa/jlpt/',
      label: 'Fundação Japão em São Paulo: página do JLPT',
    },
    {
      href: 'https://fjsp.org.br/agenda/jlpt-can-do/',
      label: 'Fundação Japão em São Paulo: lista de autoavaliação "Can-do" do JLPT',
    },
    {
      href: 'https://jlpt.org.br/b/manual-de-inscricao/',
      label: 'CBLJ: manual de inscrição do JLPT (seções, níveis, pontuação, regras e resultados)',
    },
    {
      href: 'https://jlpt.org.br/b/duvidas-frequentes/',
      label: 'CBLJ: dúvidas frequentes sobre o JLPT no Brasil',
    },
    {
      href: 'https://jlpt.org.br/b/locais/',
      label: 'CBLJ: locais de prova do JLPT no Brasil',
    },
    {
      href: 'https://jlpt.org.br/',
      label: 'CBLJ: site de inscrição do JLPT no Brasil (edições de 2026)',
    },
    {
      href: 'https://jlpt.org.br/a/',
      label: 'CBLJ: edição de julho de 2026 (data da prova e previsão do resultado)',
    },
  ],
};
