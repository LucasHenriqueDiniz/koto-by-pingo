import type { Guide } from '../../types/guides';

export const katakanaPortuguesGuide: Guide = {
  slug: 'katakana-palavras-do-portugues',
  title: 'Katakana e as palavras que o japonês herdou do português',
  description:
    'Para que serve o katakana, como não confundir シ e ツ, e as palavras que o japonês herdou do português no século XVI, de パン a カステラ.',
  summary:
    'Um guia em duas partes. Primeiro, como o katakana funciona: o traço longo, as combinações com letras pequenas e os pares que mais confundem quem está começando. Depois, as palavras que chegaram ao Japão com os comerciantes e jesuítas portugueses do século XVI, separando o que é certo do que é só hipótese.',
  updatedAt: '2026-12-09',
  intro: [
    'Se você já sabe o hiragana, o katakana parece uma segunda prova sobre a mesma matéria: os mesmos sons, escritos com traços retos e cantos vivos. A diferença está no uso. É com ele que o japonês escreve palavras vindas de fora, nomes estrangeiros e muitos efeitos sonoros, e por isso o katakana está em todo cardápio, embalagem e placa de estação.',
    'Para quem fala português, ele guarda uma surpresa. Algumas dessas palavras chegaram ao Japão em navios portugueses, há mais de quatro séculos. Quando você lê パン (pan) na vitrine de uma padaria em Tóquio, está diante do nosso “pão”.',
    'A primeira metade deste guia explica como o katakana funciona e onde moram as armadilhas visuais. A segunda conta de onde vieram as palavras portuguesas do japonês e quais etimologias populares não se sustentam.',
  ],
  sections: [
    {
      heading: 'Para que serve o katakana',
      blocks: [
        {
          kind: 'paragraph',
          text: 'O japonês usa três escritas ao mesmo tempo: os kanji carregam o sentido, o hiragana cuida da gramática e das palavras nativas, e o katakana fica com o que soa “de fora” ou precisa se destacar. Você vai encontrá-lo em cinco situações:',
        },
        {
          kind: 'list',
          items: [
            'Palavras estrangeiras, os gairaigo: テレビ (terebi, televisão), ジュース (jūsu, suco).',
            'Nomes de pessoas e lugares de fora do Japão: ブラジル (Burajiru, Brasil), サンパウロ (Sanpauro, São Paulo).',
            'Onomatopeias: ワンワン (wanwan, latido), ドキドキ (dokidoki, coração acelerado).',
            'Ênfase, como o nosso itálico: ダメ (dame, “não pode”) em katakana soa mais forte do que だめ.',
            'Nomes de animais e plantas em textos de biologia: ネコ (neko, gato), ヒト (hito, ser humano).',
          ],
        },
      ],
    },
    {
      heading: 'Os mesmos sons do hiragana, com outro desenho',
      blocks: [
        {
          kind: 'paragraph',
          text: 'Cada katakana corresponde a um hiragana: か e カ são ka, し e シ são shi. As regras também são as mesmas: o dakuten faz de カ (ka) um ガ (ga), o ッ pequeno dobra a consoante, como em カップ (kappu, xícara), e os pequenos ャュョ formam sílabas como キャ (kya).',
        },
        {
          kind: 'paragraph',
          text: 'A diferença de aparência vem da origem. O hiragana nasceu da escrita cursiva de kanji inteiros; o katakana, de pedaços de kanji, recortados por monges budistas por volta do século IX. Por isso か e カ, que vêm do mesmo 加, se parecem, e あ e ア não.',
        },
        {
          kind: 'paragraph',
          text: 'Alguns katakana são quase idênticos a kanji simples: カ e 力 (chikara, força), ロ e 口 (kuchi, boca), ニ e 二 (ni, dois). Quem resolve é o contexto, e com a prática de leitura isso vira automático.',
        },
      ],
    },
    {
      heading: 'O traço longo ー e as letras pequenas',
      blocks: [
        {
          kind: 'paragraph',
          text: 'No hiragana, a vogal longa se escreve repetindo a vogal: おかあさん (okāsan, mãe). No katakana, usa-se um traço, o chōonpu (ー): コーヒー (kōhī, café), ケーキ (kēki, bolo). Ele muda o sentido: ビル (biru) é prédio, ビール (bīru) é cerveja.',
        },
        {
          kind: 'paragraph',
          text: 'Para sons que o japonês não tinha, o katakana junta uma letra a uma vogal pequena (ァィゥェォ): ファ (fa), フィ (fi), ティ (ti), ディ (di), ウィ (wi). Exemplos: ソファー (sofā, sofá), パーティー (pātī, festa), ディズニー (Dizunī, Disney).',
        },
        {
          kind: 'paragraph',
          text: 'Para o brasileiro, ティ e ディ merecem atenção. Em boa parte do Brasil, “tia” e “dia” saem com chiado, e esse som é o de チ (chi) e ジ (ji); ティ e ディ são o t e o d secos. Por isso Thiago costuma virar チアゴ (Chiago), e Silva vira シウバ (Shiuba): o l no fim da sílaba soa como u na nossa boca, e o v vira b. O katakana registra o som, não a ortografia. O pontinho ・ separa nome e sobrenome: チアゴ・シウバ.',
        },
      ],
    },
    {
      heading: 'As armadilhas: シ e ツ, ソ e ン e companhia',
      blocks: [
        {
          kind: 'paragraph',
          text: 'Alguns katakana são quase iguais. O que separa um do outro é a direção dos traços, que você só percebe de verdade escrevendo à mão algumas vezes.',
        },
        {
          kind: 'list',
          items: [
            'シ (shi) e ツ (tsu): em シ, os dois tracinhos ficam à esquerda, quase deitados, e o traço longo sobe de baixo para cima. Em ツ, os tracinhos ficam no alto, quase em pé, e o traço longo desce.',
            'ソ (so) e ン (n): a mesma lógica, com um tracinho só. Em ソ ele fica em pé e o traço longo desce; em ン ele fica deitado e o traço longo sobe.',
            'ク (ku), ケ (ke) e タ (ta): o segundo traço de ク dobra num canto fechado. Em ケ, a linha horizontal é um traço separado e o terceiro traço desce do meio dela. タ é um ク com um tracinho no meio.',
            'フ (fu), ワ (wa) e ウ (u): フ é um traço só. ワ acrescenta um tracinho vertical à esquerda, como uma caixinha aberta embaixo. ウ é a ワ com um pingo em cima, como o う do hiragana.',
          ],
        },
        {
          kind: 'callout',
          title: 'Um truque para シ, ツ, ソ e ン',
          text: 'Olhe o traço longo. Se ele sobe, de baixo para cima, é シ ou ン. Se ele cai do alto, como chuva, é ツ ou ソ.',
        },
      ],
    },
    {
      heading: 'Quando os portugueses chegaram ao Japão',
      blocks: [
        {
          kind: 'paragraph',
          text: 'Em 1543, um navio chinês com alguns portugueses a bordo foi parar na ilha de Tanegashima, no sul do Japão. Era o primeiro contato direto entre europeus e japoneses, e os visitantes trouxeram as armas de fogo. Em 1549, o jesuíta Francisco Xavier desembarcou em Kagoshima, e começou o que os historiadores chamam de “século cristão”.',
        },
        {
          kind: 'paragraph',
          text: 'Os japoneses chamavam esses estrangeiros de nanbanjin (南蛮人), “bárbaros do sul”. A partir de 1571, Nagasaki se tornou o porto fixo dos navios portugueses, e junto com as mercadorias vieram palavras: comidas, tecidos, objetos e o vocabulário dos missionários. Em 1603, os jesuítas publicaram ali o Vocabulario da Lingoa de Iapam, um dicionário de japonês explicado em português.',
        },
        {
          kind: 'paragraph',
          text: 'O clima mudou rápido. Em 1587, Toyotomi Hideyoshi ordenou a saída dos padres; o xogunato Tokugawa proibiu o cristianismo no início do século XVII; e em 1639 os navios portugueses foram banidos. Dos europeus, ficaram só os holandeses, confinados em Dejima, uma ilhota artificial que tinha sido construída para os portugueses. O contato durou menos de cem anos, mas as palavras ficaram.',
        },
      ],
    },
    {
      heading: 'As palavras que vieram do português',
      blocks: [
        {
          kind: 'paragraph',
          text: 'A tabela reúne as heranças mais seguras, aquelas que os dicionários japoneses atribuem ao português sem ressalvas.',
        },
        {
          kind: 'table',
          caption: 'Palavras japonesas de origem portuguesa',
          head: ['Japonês', 'Romaji', 'Origem em português', 'Significado hoje'],
          rows: [
            ['パン', 'pan', 'pão', 'pão'],
            ['カステラ', 'kasutera', 'pão de Castela', 'pão de ló típico de Nagasaki'],
            ['タバコ (煙草)', 'tabako', 'tabaco', 'cigarro, tabaco'],
            ['カルタ (かるた)', 'karuta', 'carta', 'jogo de cartas japonês'],
            ['ボタン', 'botan', 'botão', 'botão de roupa ou de aparelho'],
            ['カッパ (合羽)', 'kappa', 'capa', 'capa de chuva'],
            ['シャボン', 'shabon', 'sabão', 'sabão; hoje, quase só em シャボン玉 (bolha de sabão)'],
            ['ビードロ', 'bīdoro', 'vidro', 'vidro (termo antigo); brinquedo de vidro soprado'],
            ['金平糖', 'konpeitō', 'confeito', 'confeito de açúcar com pontinhas'],
            ['キリシタン', 'kirishitan', 'cristão', 'cristão japonês daquela época'],
            ['バテレン', 'bateren', 'padre', 'missionário católico (termo histórico)'],
            ['イギリス', 'Igirisu', 'inglês', 'Reino Unido'],
            ['襦袢', 'juban', 'gibão', 'peça usada por baixo do quimono'],
            ['カボチャ', 'kabocha', 'Camboja', 'abóbora'],
            ['ボーロ', 'bōro', 'bolo', 'biscoitinho redondo'],
          ],
        },
        {
          kind: 'paragraph',
          text: 'Nem todas continuam em katakana. Algumas ganharam kanji escolhidos pelo som, como 合羽, em 雨合羽 (amagappa, capa de chuva), e 襦袢, que vem da mesma palavra que o gibão de couro do vaqueiro nordestino. Outras receberam kanji pelo sentido: 煙草, “erva de fumaça”, e 南瓜, “cabaça do sul”. Também é comum ver たばこ, かぼちゃ, かるた e こんぺいとう em hiragana.',
        },
        {
          kind: 'paragraph',
          text: 'Segundo a tradição, a カボチャ chegou em navios portugueses vindos do Sudeste Asiático, daí o nome Camboja; no oeste do Japão ainda se ouve ぼうぶら (bōbura), de “abóbora”. Menos óbvias são オランダ (Oranda, Holanda), que veio da forma portuguesa, e não do holandês, e ミイラ (miira, múmia), de “mirra”, a resina associada ao embalsamamento.',
        },
      ],
    },
    {
      heading: 'Tempura, buranko e arigatō: etimologias em debate',
      blocks: [
        {
          kind: 'paragraph',
          text: 'Algumas origens circulam muito sem ter a mesma solidez. O caso mais famoso é o tempura, escrito 天ぷら ou 天麩羅. A influência portuguesa na técnica de fritar com massa de trigo é bem aceita; o nome é outra história. As hipóteses mais citadas são “tempero” e “têmporas”, as Quatro Têmporas, dias de jejum católico em que se evitava carne. Os dicionários japoneses registram as duas, ao lado de outras, sem bater o martelo.',
        },
        {
          kind: 'paragraph',
          text: 'ブランコ (buranko), o balanço de parquinho, lembra tanto “balanço” que a ligação aparece em muitas listas. Os dicionários japoneses, porém, preferem ligá-la a ぶらん e ぶらり, expressões para algo pendurado balançando. Trate a origem portuguesa como hipótese, não como fato.',
        },
        {
          kind: 'callout',
          title: 'O mito do arigatō',
          text: 'ありがとう (arigatō) não vem de “obrigado”. Deriva do antigo adjetivo ありがたし (arigatashi), “raro, difícil de existir”, registrado em textos japoneses séculos antes da chegada dos portugueses. A semelhança é coincidência.',
        },
      ],
    },
    {
      heading: 'A camada maior: inglês e outras línguas',
      blocks: [
        {
          kind: 'paragraph',
          text: 'As palavras portuguesas são poucas perto das inglesas, que dominam o katakana de hoje. O ponto mais importante para quem estuda: leia o katakana, não a palavra original. テレビ é terebi, パソコン é pasokon, マクドナルド é Makudonarudo. Pronunciar à moda americana não ajuda; sílaba por sílaba, sim. E cuidado com o sentido: マンション (manshon) não é mansão, é apartamento em prédio.',
        },
        {
          kind: 'paragraph',
          text: 'Outras palavras parecem portuguesas e não são. パンツ (pantsu, calça ou cueca) vem do inglês “pants”, e o パン de フライパン (furaipan, frigideira) é o “pan” inglês, de panela. アルバイト (arubaito, trabalho de meio período) é alemã, イクラ (ikura, ova de salmão) é russa, e ガラス (garasu), do holandês, convive com ビードロ como palavra para vidro. Já コーヒー é atribuída ao holandês koffie ou ao inglês coffee, conforme o dicionário. O trio mais curioso: カルタ, do português, カルテ (karute, ficha médica), do alemão, e カード (kādo, cartão), do inglês, descendem da mesma palavra latina.',
        },
        {
          kind: 'paragraph',
          text: 'O caminho também foi feito ao contrário: “biombo” vem de 屏風 (byōbu), “catana”, de 刀 (katana), e hoje usamos “tsunami” (津波), “karaokê” (カラオケ) e “saquê” (酒), que em japonês também designa bebida alcoólica em geral.',
        },
      ],
    },
    {
      heading: 'Como praticar a partir daqui',
      blocks: [
        {
          kind: 'paragraph',
          text: 'O katakana costuma ficar para trás porque quem começa lê pouco nele. Comece por palavras que você já conhece: escreva seu nome, sua cidade e as heranças portuguesas desta página, e leia tudo em voz alta, sílaba por sílaba. Quando シ e ツ pararem de travar a leitura, passe para cardápios e embalagens. Treinos curtos e diários rendem mais do que uma maratona no fim de semana.',
        },
      ],
    },
  ],
  practice: [
    { href: '/kana/aprender', label: 'Tabela de katakana por grupo e linha' },
    { href: '/kana/treinar', label: 'Treinar katakana com vários modos' },
    { href: '/vocabulario', label: 'Vocabulário N5 com busca e áudio' },
    { href: '/guias/hiragana-pronuncia-para-brasileiros', label: 'Guia: hiragana e pronúncia para brasileiros' },
  ],
  sources: [
    {
      href: 'https://en.wikipedia.org/wiki/List_of_Japanese_words_of_Portuguese_origin',
      label: 'Wikipedia (inglês): List of Japanese words of Portuguese origin',
    },
    { href: 'https://en.wikipedia.org/wiki/Nanban_trade', label: 'Wikipedia (inglês): Nanban trade' },
    {
      href: 'https://www.weblio.jp/content/%E3%82%AB%E3%82%B9%E3%83%86%E3%83%A9',
      label: 'Weblio, Digital Daijisen: カステラ',
    },
    {
      href: 'https://www.weblio.jp/content/%E3%82%AB%E3%83%9C%E3%83%81%E3%83%A3',
      label: 'Weblio, Digital Daijisen: カボチャ',
    },
    {
      href: 'https://www.weblio.jp/content/%E5%A4%A9%E3%81%B7%E3%82%89',
      label: 'Weblio, Digital Daijisen: 天ぷら (hipóteses de origem)',
    },
    {
      href: 'https://www.weblio.jp/content/%E3%83%96%E3%83%A9%E3%83%B3%E3%82%B3',
      label: 'Weblio, Digital Daijisen: ぶらんこ',
    },
    {
      href: 'https://www.weblio.jp/content/%E3%81%82%E3%82%8A%E3%81%8C%E3%81%A8%E3%81%86',
      label: 'Weblio: ありがとう (origem em ありがたし)',
    },
    {
      href: 'https://www.weblio.jp/content/%E6%97%A5%E8%91%A1%E8%BE%9E%E6%9B%B8',
      label: 'Weblio, Digital Daijisen: 日葡辞書 (Vocabulario da Lingoa de Iapam)',
    },
    { href: 'https://dicionario.priberam.org/biombo', label: 'Dicionário Priberam: biombo' },
    { href: 'https://dicionario.priberam.org/catana', label: 'Dicionário Priberam: catana' },
  ],
};
