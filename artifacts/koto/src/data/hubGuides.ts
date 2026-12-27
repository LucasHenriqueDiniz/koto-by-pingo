import type { HubGuide } from '../types/guides';

/**
 * Guidance copy shown below the tool on each hub page: how to use the page, tips aimed at
 * Portuguese speakers, and a short FAQ. Steps describe only what the page does today.
 */
export type HubGuideId = 'kana' | 'kanaLearn' | 'kanji' | 'kanjiLearn' | 'vocabulary' | 'exams';

export const HUB_GUIDES: Record<HubGuideId, HubGuide> = {
  kana: {
    howTo: {
      heading: 'Como usar esta página',
      steps: [
        'No topo, três números resumem seu treino de hiragana e katakana: quantos kana você já domina, sua precisão geral e quantos já viu, com o total de difíceis para revisar. Um kana conta como dominado depois de pelo menos 5 tentativas com 85% ou mais de acerto.',
        'Em Modos de treino, escolha um dos sete: Digitação, Flashcards, Escolha rápida, Combinar pares, Escuta, Montar palavra ou Traçado. O clique abre o treino já nesse modo.',
        'Em Seu progresso, alterne entre Hiragana e Katakana para ver os kana básicos. Os apagados você nunca treinou, o canto vermelho dobrado marca os que você mais erra e os já dominados ganham o carimbo do Pingo. Toque em qualquer um para ouvir e escrever.',
        'Nas abas do alto, Aprender traz a tabela completa, Revisar separa os difíceis e os nunca vistos, Estatísticas mostra a precisão por grupo e Configurar define grupos, modo padrão e dicas.',
        'Quando a grade estiver quase toda carimbada, o link Já sabe os kana? Comece o kanji leva aos primeiros kanji.',
      ],
    },
    tips: {
      heading: 'Dicas para brasileiros',
      items: [
        {
          term: 'O r de ら, り, る, れ, ろ',
          text: 'É uma batida leve da língua, como o r de "caro" ou "para", nunca o rr de "rato". No começo da palavra o cuidado é maior: りんご (ringo, maçã) não soa "hingo".',
        },
        {
          term: 'つ não é す',
          text: 'つ (tsu) começa com a língua fechando como num t, igual ao som inicial de "tsunami", palavra que veio do japonês. す (su) é só um s. Compare つくえ (tsukue, mesa) e すし (sushi).',
        },
        {
          term: 'O っ pequeno vale uma batida',
          text: 'O っ pequeno não tem som próprio: ele segura a consoante seguinte por um tempo, como uma pausa curta. きて (kite, venha) e きって (kitte, selo) são palavras diferentes só por causa dele.',
        },
      ],
    },
    faq: [
      {
        question: 'Preciso saber hiragana antes do katakana?',
        answer: 'Não é obrigatório, mas costuma ser o caminho mais tranquilo. O hiragana aparece em toda frase, nas terminações dos verbos e nas partículas; o katakana fica para palavras e nomes estrangeiros e para dar ênfase. Os sons são os mesmos nos dois, então o segundo vai mais rápido. Em Configurar você escolhe Hiragana, Katakana ou Misto.',
      },
      {
        question: 'Quanto tempo leva para decorar os kana?',
        answer: 'Varia de pessoa para pessoa. O que mais ajuda é a constância: 10 a 15 minutos por dia rendem mais que uma maratona no fim de semana. Comece pelo grupo Básico, deixe dakuten, handakuten e yōon para depois e passe pela aba Revisar sempre que a lista de difíceis crescer.',
      },
      {
        question: 'Por qual modo de treino eu começo?',
        answer: 'Flashcards e Escolha rápida são bons para começar, porque mostram a resposta ou as opções. Quando reconhecer a maioria, passe para Digitação, que pede o romaji sem pistas, e para Escuta, que treina o ouvido. Montar palavra e Traçado fixam o que você já sabe.',
      },
      {
        question: 'Meu progresso fica salvo?',
        answer: {
          site: 'Fica, no navegador deste aparelho, sem precisar de conta. Entrar na conta é opcional e permite guardar nela uma cópia do progresso, que por enquanto não aparece em outro dispositivo. Limpar os dados do navegador apaga o que estiver guardado nele.',
          app: 'Fica, neste aparelho, sem precisar de conta. Apagar os dados do app ou desinstalar o app apaga o progresso.',
        },
      },
    ],
    readMore: {
      href: '/guias/hiragana-pronuncia-para-brasileiros',
      label: 'Hiragana para brasileiros: a pronúncia comparada ao português',
    },
  },

  kanaLearn: {
    howTo: {
      heading: 'Como usar a tabela',
      steps: [
        'Em Script, escolha Hiragana, Katakana ou Misto, que mostra os dois juntos.',
        'Em Grupos, ligue ou desligue Básico, Dakuten (゛), Handakuten (゜) e Yōon (ゃゅょ). A tabela se organiza por grupo e, dentro dele, por linha (A, KA, SA...).',
        'Marque Apenas problemáticos para ver só os kana que você mais erra: pelo menos 3 tentativas e menos de 60% de acerto. Enquanto não houver nenhum, a tabela continua completa.',
        'Clique em qualquer caractere para abrir a animação da ordem dos traços. Depois, pratique o desenho em Treinar > Traçado.',
        'Na tabela de hiragana, abra Uma palavra para cada kana para ver um exemplo dos caracteres do grupo Básico, com o significado em português, como いぬ · cachorro. Os filtros ficam salvos e valem também na aba Treinar.',
      ],
    },
    tips: {
      heading: 'Dicas para brasileiros',
      items: [
        {
          term: 'し, ち e o chiado brasileiro',
          text: 'Na pronúncia da maior parte do Brasil, o "ti" de "tia" já soa como ち (chi), o "di" de "dia" como じ (ji), e し (shi) é o "xi" de "xícara". A armadilha é levar o chiado para onde ele não existe: て e で continuam "te" e "de", e うで (ude, braço) não vira "udji".',
        },
        {
          term: 'ふ fica entre f e h',
          text: 'Em ふ (fu), os dentes não tocam o lábio como no f do português: o ar sai entre os dois lábios quase fechados, como quem sopra de leve. Repare em ふゆ (fuyu, inverno).',
        },
        {
          term: 'ん antes de b, p e m',
          text: 'Antes dessas consoantes, ん soa como m: せんぱい (senpai, colega veterano) se diz "sempai" e しんぶん (shinbun, jornal) se diz "shimbun". E ん vale uma batida inteira, mais longa que o nasal de "sem".',
        },
        {
          term: 'Dakuten e handakuten',
          text: 'As duas aspas ゛ sonorizam a consoante: か vira が (ka, ga), さ vira ざ, た vira だ e は vira ば. O círculo ゜ só aparece na linha do は e dá o som de p: ぱ. Uma marca muda a palavra: かき (kaki, caqui, nome que o português herdou do japonês) e かぎ (kagi, chave).',
        },
      ],
    },
    faq: [
      {
        question: 'O que são os yōon?',
        answer: 'São combinações de um kana da coluna i com ゃ, ゅ ou ょ escritos em tamanho pequeno, formando uma só sílaba: き + ゃ = きゃ (kya), し + ゅ = しゅ (shu), ち + ょ = ちょ (cho). A palavra きょう (kyō, hoje) usa um deles. Ative o grupo Yōon quando o básico estiver firme.',
      },
      {
        question: 'Por que じ e ぢ têm o mesmo romaji?',
        answer: 'Porque, no japonês padrão de hoje, os dois soam igual, assim como ず e づ. ぢ e づ são raros e aparecem em casos específicos, como はなぢ (hanaji, sangramento do nariz), que junta はな (nariz) e ち (sangue). Na dúvida, escreva じ e ず.',
      },
      {
        question: 'Preciso aprender a ordem dos traços?',
        answer: 'Para ler, não é obrigatório, mas ajuda: a letra fica legível e o movimento reforça a memória do formato. As regras básicas, de cima para baixo e da esquerda para a direita, valem depois para os kanji.',
      },
    ],
    readMore: {
      href: '/guias/hiragana-pronuncia-para-brasileiros',
      label: 'Hiragana para brasileiros: a pronúncia comparada ao português',
    },
  },

  kanji: {
    howTo: {
      heading: 'Como usar esta página',
      steps: [
        'No topo você acompanha quantos kanji já domina, sua precisão e quantos já viu. São 145 kanji: 100 do N5 e 45 do N4.',
        'Em Modos de treino, escolha entre Flashcards, Escolha rápida, Combinar pares e Traçado. O clique abre o treino já no modo escolhido.',
        'Nos Flashcards, vire a carta para ver o significado, as leituras on e kun e uma palavra de exemplo, e marque Acertei ou Errei com sinceridade: é isso que alimenta a lista de difíceis.',
        'Em Configurar, escolha o nível (N5 ou N4), ligue Apenas problemáticos e defina o modo padrão. Revisar separa os difíceis e os nunca vistos, e Estatísticas mostra a precisão por nível.',
        'Antes de treinar um kanji novo, veja a ficha dele em Aprender. No fim da página, o atalho para o vocabulário mostra esses kanji dentro de palavras.',
      ],
    },
    tips: {
      heading: 'Dicas para brasileiros',
      items: [
        {
          term: 'Sem atalho de cognato',
          text: 'Em português você adivinha "telefone" ou "chocolate" pela semelhança com outras línguas; com kanji isso não acontece. Crie uma imagem para cada um: 休 (descansar) é uma pessoa, 亻, encostada numa árvore, 木; 明 (claro) junta sol, 日, e lua, 月.',
        },
        {
          term: 'Kanji se aprende dentro da palavra',
          text: 'Decorar o kanji solto rende pouco. Veja 学 (estudo) em 学校 (gakkō, escola) e em 学生 (gakusei, estudante): a palavra entrega a leitura e o sentido de uma vez. O vocabulário daqui traz kanji dentro de palavras do N5.',
        },
        {
          term: 'Sobrenomes que você já conhece',
          text: 'O Brasil tem a maior comunidade de origem japonesa fora do Japão, e muitos sobrenomes dela usam kanji do N5. O 山 (yama, montanha) de Yamamoto, Yamada e Yamashita é o mesmo da tabela, um gancho pronto para a memória.',
        },
      ],
    },
    faq: [
      {
        question: 'Quando devo começar os kanji?',
        answer: 'Quando ler hiragana e katakana sem esforço, porque as leituras dos kanji aparecem em kana e o romaji não ajuda aqui. Não precisa dominar todos os kana antes: dá para começar os kanji enquanto revisa os difíceis.',
      },
      {
        question: 'Quantos kanji preciso para o N5?',
        answer: 'O JLPT não publica uma lista oficial de kanji por nível; as listas que circulam são referências de estudo. Os 100 kanji do N5 daqui vão de números e família a tempo, natureza, comida, lugares, verbos e adjetivos, e os 45 do N4 continuam a partir deles.',
      },
      {
        question: 'Preciso decorar todas as leituras de cada kanji?',
        answer: 'Não de uma vez. Aprenda a leitura que aparece nas palavras que você está estudando e acrescente as outras conforme surgirem. A ficha em Aprender mostra todas para consulta.',
      },
      {
        question: 'Zerar o progresso de kanji apaga o resto?',
        answer: 'Não. Em Estatísticas, o botão de resetar remove só o histórico de tentativas de kanji, sem mexer em kana, vocabulário ou simulados.',
      },
    ],
    readMore: {
      href: '/guias/jlpt-n5-como-funciona',
      label: 'JLPT N5: como funciona a prova e como se preparar no Brasil',
    },
  },

  kanjiLearn: {
    howTo: {
      heading: 'Como usar a tabela de kanji',
      steps: [
        'A tabela é dividida por nível do JLPT: primeiro os 100 kanji do N5, depois os 45 do N4.',
        'Cada item traz o kanji, o significado em português, uma leitura (a on, ou a kun quando o kanji não tem on) e uma palavra de exemplo com a tradução.',
        'Clique nele para abrir a ficha: ela anima a ordem dos traços e lista todas as leituras on e kun.',
        'Na ficha, o link Praticar este kanji leva ao treino. Use o modo Traçado para desenhar o que acabou de ver e os Flashcards para fixar significado e leitura.',
        'Volte à tabela quando um kanji aparecer como difícil em Revisar: rever a ficha e a palavra de exemplo costuma destravar a memória.',
      ],
    },
    tips: {
      heading: 'Dicas para brasileiros',
      items: [
        {
          term: 'On e kun, como "água" e "hidro"',
          text: 'A kun\'yomi é a palavra japonesa nativa, usada quando o kanji aparece sozinho ou seguido de hiragana: 水 (mizu, água). A on\'yomi veio do chinês e aparece sobretudo em compostos: 水道 (suidō, água encanada). O português faz algo parecido ao conviver com "água" e com o "hidro" de "hidrômetro".',
        },
        {
          term: 'O kanji é o radical, o hiragana conjuga',
          text: 'Em 食べる (taberu, comer), o kanji guarda o sentido e o hiragana depois dele, chamado okurigana, muda como as terminações de "como" e "comi": 食べた (tabeta) é o passado, "comi" ou "comeu". Quem conjuga verbos em português já entende a lógica.',
        },
        {
          term: 'A semana dos astros e elementos',
          text: 'Em português os dias úteis são numerados; em japonês cada um tem um astro ou elemento seguido de 曜日 (yōbi): 月 lua na segunda, 火 fogo na terça, 水 água na quarta, 木 árvore na quinta, 金 ouro na sexta, 土 terra no sábado e 日 sol no domingo. Os sete estão na tabela do N5.',
        },
      ],
    },
    faq: [
      {
        question: 'Por que algumas leituras estão em katakana?',
        answer: 'É a convenção dos dicionários, seguida aqui: on\'yomi em katakana e kun\'yomi em hiragana. Assim você sabe a origem da leitura só de olhar. 人, por exemplo, tem ジン e ニン como on e ひと como kun.',
      },
      {
        question: 'Por que 今日 se lê きょう?',
        answer: 'Algumas palavras têm leitura própria, que vale para o conjunto e não sai da soma das partes: 今日 (kyō, hoje), 明日 (ashita, amanhã) e 昨日 (kinō, ontem). Aprenda essas como palavra inteira; as três estão no vocabulário.',
      },
      {
        question: 'Preciso escrever os kanji à mão?',
        answer: 'Para a prova, não: o JLPT é todo de múltipla escolha e não pede escrita. Mesmo assim, desenhar no modo Traçado ajuda a notar os detalhes que separam kanji parecidos, como 人 (pessoa) e 入 (entrar).',
      },
    ],
    readMore: {
      href: '/guias/jlpt-n5-como-funciona',
      label: 'JLPT N5: como funciona a prova e como se preparar no Brasil',
    },
  },

  vocabulary: {
    howTo: {
      heading: 'Como usar o banco de palavras',
      steps: [
        'Digite na busca uma palavra em kanji, kana, romaji ou português. O resultado muda enquanto você escreve.',
        'As palavras disponíveis são do N5, em nove categorias: saudações, números, família, comida, cores, tempo, lugares, verbos e adjetivos. Clique numa categoria para filtrar ou em Todas para voltar.',
        {
          site: 'Alterne entre grade e lista. A grade mostra a palavra, a leitura em kana, o significado e o status; a lista acrescenta o romaji e os pontos de domínio. Nas duas, o botão de áudio lê a palavra com a voz em japonês do seu navegador.',
          app: 'Alterne entre grade e lista. A grade mostra a palavra, a leitura em kana, o significado e o status; a lista acrescenta o romaji e os pontos de domínio. Nas duas, o botão de áudio lê a palavra em japonês.',
        },
        'O status vem do seu treino: Nova (nunca treinada), Aprendendo ou Dominada, depois de 5 tentativas com 85% ou mais de acerto. Os contadores do topo somam cada grupo.',
        'Para praticar, o botão Treinar abre quatro modos: Flashcards, Múltipla escolha, Ligar pares e Seleção de leitura. Lá dá para filtrar por categoria e por palavras novas, difíceis ou dominadas.',
      ],
    },
    tips: {
      heading: 'Dicas para brasileiros',
      items: [
        {
          term: 'パン veio de "pão"',
          text: 'Os portugueses chegaram ao Japão no século 16 e deixaram palavras que você reconhece: パン (pan, pão), ボタン (botan, botão), タバコ (tabako, tabaco ou cigarro) e カステラ (kasutera, um pão de ló), do "pão de Castela". Todas são escritas em katakana.',
        },
        {
          term: 'Estrangeirismos com sotaque japonês',
          text: 'Palavras de outras línguas seguem os sons do japonês, não os da origem: テレビ (terebi, televisão), do inglês, e コーヒー (kōhī, café), que veio do holandês. Leia o que está escrito, com as vogais extras e o traço ー que alonga o som.',
        },
        {
          term: 'Vogal longa muda o sentido',
          text: 'おばさん (obasan) é tia ou senhora; おばあさん (obāsan) é avó. Em português a duração da vogal não muda a palavra, então o ouvido brasileiro tende a ignorá-la. Aqui o romaji mostra a vogal longa dobrada, como em okaasan (mãe).',
        },
        {
          term: 'Sem artigo, gênero ou plural',
          text: 'ねこ (neko) pode ser "o gato", "a gata" ou "os gatos". O substantivo japonês não marca gênero nem número, e o contexto decide. Não estranhe a falta do -s.',
        },
      ],
    },
    faq: [
      {
        question: 'Quando uma palavra vira Dominada?',
        answer: 'Depois de pelo menos 5 tentativas com 85% ou mais de acerto nos treinos. Com uma tentativa ela já passa a Aprendendo. Se você errar mais tarde e a taxa cair abaixo de 85%, ela volta para Aprendendo.',
      },
      {
        question: 'O áudio não toca. O que faço?',
        answer: {
          site: 'O som vem da síntese de voz do navegador e depende de uma voz em japonês instalada no aparelho. Se não ouvir nada, confira o volume, tente outro navegador ou adicione o idioma japonês nas configurações de voz do sistema.',
          app: 'As vozes gravadas do Pingo Japonês precisam de internet. Sem ela, ou se você escolheu a voz do aparelho, quem lê é a voz japonesa instalada nele. Se não ouvir nada, confira o volume e a internet, ou instale o idioma japonês nas configurações de voz do celular.',
        },
      },
      {
        question: 'Por que a palavra aparece com kanji e com kana?',
        answer: 'A forma grande mostra como a palavra costuma ser escrita, com kanji quando ele é usado; a menor é a leitura em kana. Palavras como ありがとう e パン não usam kanji, então a grade mostra uma forma só.',
      },
    ],
    readMore: {
      href: '/guias/katakana-palavras-do-portugues',
      label: 'Katakana e as palavras que o japonês herdou do português',
    },
  },

  exams: {
    howTo: {
      heading: 'Como funcionam os simulados',
      steps: [
        'No topo da página você vê quantos simulados já fez, sua média geral e o nível atual.',
        'Em Escolha um simulado, cada nível lista as seções, o tempo estimado e o número de questões. Há um simulado para cada nível, do N5 ao N1, com questões de vocabulário, kanji, gramática e leitura: 16 no N5 e no N4, 12 no N3, no N2 e no N1.',
        'Ao abrir um simulado, a tela inicial resume título, nível, seções, número de questões e tempo estimado. Escolha Simulado cronometrado para treinar com o relógio correndo ou Treino livre para responder sem pressa.',
        'Durante a prova, a explicação aparece depois de cada resposta. Leia mesmo quando acertar: às vezes o acerto foi chute.',
        'No resultado, cada questão aparece com a resposta que você deu, a correta e a explicação. A tentativa entra no Histórico de simulados, com data, nota e acertos.',
      ],
    },
    tips: {
      heading: 'Dicas para brasileiros',
      items: [
        {
          term: 'Treine o ouvido antes da prova',
          text: 'O JLPT de verdade tem uma parte de audição, e o português não diferencia vogal curta de longa nem consoante dobrada. Pares como ビル (biru, prédio) e ビール (bīru, cerveja), ou さか (saka, ladeira) e さっか (sakka, escritor), pedem ouvido treinado. Use o modo Escuta dos kana e o áudio do vocabulário.',
        },
        {
          term: 'O verbo fica no fim',
          text: 'Em português dizemos "eu não bebo água", com o "não" antes do verbo; em japonês a negação vem colada no verbo, no fim da frase: 水を飲みません (mizu o nomimasen). Nas questões de leitura, só decida depois de chegar ao verbo.',
        },
        {
          term: 'A prova não tem romaji',
          text: 'O exame real é todo em japonês, e parte das questões de vocabulário pede a leitura em hiragana de uma palavra escrita em kanji. Se você ainda lê pelo romaji, treine na tabela de kana até reconhecer as palavras direto.',
        },
      ],
    },
    faq: [
      {
        question: 'Os simulados são oficiais?',
        answer: 'Não. São mini simulados inspirados no formato do JLPT, com questões escritas para prática. O exame oficial é organizado pela Fundação Japão e pelo JEES, e a nota daqui não prevê o resultado nem vale como certificado.',
      },
      {
        question: 'Qual a diferença entre o cronometrado e o treino livre?',
        answer: 'No cronometrado o relógio corre, para você sentir o ritmo de prova. No treino livre não há tempo, e você pode ficar em cada explicação o quanto quiser. Uma boa rotina é fazer o livre primeiro e o cronometrado depois.',
      },
      {
        question: 'Os simulados têm parte de audição?',
        answer: 'Não. As seções aqui são de vocabulário, kanji, gramática e leitura. A audição do exame real pede treino à parte: ouça o áudio das palavras e use o modo Escuta dos kana com frequência.',
      },
      {
        question: 'Onde vejo meus resultados anteriores?',
        answer: {
          site: 'No Histórico de simulados, nesta página, aparecem as tentativas mais recentes com data, nota e número de acertos. Como o resto do progresso, ele fica guardado no navegador deste aparelho.',
          app: 'No Histórico de simulados, nesta página, aparecem as tentativas mais recentes com data, nota e número de acertos. Como o resto do progresso, ele fica guardado neste aparelho.',
        },
      },
    ],
    readMore: {
      href: '/guias/jlpt-n5-como-funciona',
      label: 'JLPT N5: como funciona a prova e como se preparar no Brasil',
    },
  },
};
