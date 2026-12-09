import type { Guide } from '../../types/guides';

export const hiraganaPronunciaGuide: Guide = {
  slug: 'hiragana-pronuncia-para-brasileiros',
  title: 'Hiragana para brasileiros: a pronúncia comparada ao português',
  description:
    'Os sons do hiragana que mais confundem brasileiros, comparados ao português: o r de ら, つ e す, vogais longas, o っ pequeno e o ん.',
  summary:
    'Os sons do hiragana que o português do Brasil faz parecer fáceis demais, do r de ら ao っ pequeno e ao ん. Cada som vem comparado a uma palavra que você já fala, com exemplos e armadilhas comuns.',
  updatedAt: '2026-12-09',
  intro: [
    'Quem fala português sai na frente no japonês. As cinco vogais do hiragana existem no nosso idioma, as sílabas quase sempre são uma consoante seguida de vogal, e o r batido de ら já está na sua boca desde criança.',
    'Só que essa semelhança engana. Como tudo parece familiar, o brasileiro lê o japonês com as regras do português: transforma o r do começo da palavra em “rr”, fecha o e final em i, encurta as vogais longas, ignora o っ pequeno e nasaliza o ん. Juntos, esses hábitos escondem diferenças que mudam o sentido da palavra.',
    'A seguir, os sons que mais confundem, um por um, comparados a algo que você já pronuncia. Leia em voz alta. Cada exemplo traz o kana, a leitura em romaji (no sistema Hepburn) e o significado.',
  ],
  sections: [
    {
      heading: 'A mora: cada kana é uma batida',
      blocks: [
        {
          kind: 'paragraph',
          text: 'O português destaca uma sílaba, a tônica, que sai mais forte e mais longa: em “Tóquio”, o “Tó” manda e o resto quase some. O japonês mede o tempo em moras, e cada kana vale uma mora, com duração parecida com a das outras.',
        },
        {
          kind: 'paragraph',
          text: 'とうきょう (Tōkyō) tem quatro batidas: to-o-kyo-o. にほん (Nihon, Japão) tem três: ni-ho-n. As letrinhas pequenas ゃ, ゅ e ょ se juntam ao kana anterior, então きょ é uma batida só. Já o っ pequeno, as vogais longas e o ん contam como batidas inteiras, e é aí que mora boa parte dos erros.',
        },
        {
          kind: 'callout',
          title: 'Conte nos dedos',
          text: 'Toque um dedo na mesa para cada batida. Se a sua leitura tiver menos toques do que a palavra tem batidas, sumiu uma vogal longa, um っ ou um ん.',
        },
      ],
    },
    {
      heading: 'As cinco vogais: curtas, puras e sem “ão”',
      blocks: [
        {
          kind: 'paragraph',
          text: 'São só cinco: あ (a), い (i), う (u), え (e) e お (o). O português separa o e de “pé” e o de “ipê”, o o de “avó” e o de “avô”, e ainda tem vogais nasais, como em “lã” e “pão”. No japonês, え fica entre é e ê, お fica entre ó e ô, e não existe vogal nasal: nada de “ão”. O う sai com os lábios relaxados, sem o biquinho de “urso”.',
        },
        {
          kind: 'paragraph',
          text: 'A armadilha maior está no fim da palavra. Na maior parte do Brasil, “bolo” vira “bolu” e “leite” vira “leitchi”; no japonês, isso não acontece. ねこ (neko, gato) termina mesmo em o, e こころ (kokoro, coração) tem três o iguais.',
        },
      ],
    },
    {
      heading: 'ら, り, る, れ, ろ: o r de “caro”, nunca o de “carro”',
      blocks: [
        {
          kind: 'paragraph',
          text: 'A fileira do r usa o r batido, o toque rápido da ponta da língua de “caro”, “para” e “hora”. Não é o r forte de “carro” e “rato”, que sai da garganta, nem o r caipira de “porta”, com a língua curvada para trás.',
        },
        {
          kind: 'paragraph',
          text: 'Só que o português troca o r batido pelo forte no começo da palavra e depois de n. Por isso りんご (ringo, maçã) tende a sair “hingo”, e べんり (benri, prático) sai “benhi”, como em “honra”. Em japonês, o r é batido em qualquer posição: くるま (kuruma) quer dizer carro, e o r ali é o de “caro”.',
        },
        {
          kind: 'callout',
          title: 'O truque do “para”',
          text: 'Diga “para” várias vezes, rápido, e depois só o “ra”, com o mesmo movimento de língua: esse é o ら. Com o final de “Peru”, você chega a る.',
        },
      ],
    },
    {
      heading: 'つ, す, し e ち: a fileira do t tem surpresas',
      blocks: [
        {
          kind: 'paragraph',
          text: 'A fileira do t é menos regular do que parece: た (ta), ち (chi), つ (tsu), て (te), と (to).',
        },
        {
          kind: 'paragraph',
          text: 'つ é um t e um s colados numa batida só, como o “zz” de “pizza” no jeito brasileiro de falar. Quem descarta o t diz “sunami” em vez de つなみ (tsunami) e confunde つき (tsuki, lua) com すき (suki, gostar). Treine com なつ (natsu, verão).',
        },
        {
          kind: 'paragraph',
          text: 'Com ち, o brasileiro tem vantagem: na maior parte do país, o “ti” de “tia” já sai como “tchi”, praticamente o som de ち. Já し (shi) lembra o “xi” de “xícara”. Só não troque um pelo outro: いち (ichi) é o número um, いし (ishi) é pedra. Quem fala “tia” sem o tch, como em partes do Nordeste e do Sul, precisa produzir esse som de propósito.',
        },
        {
          kind: 'paragraph',
          text: 'A armadilha está no sentido contrário: o hábito que transforma “leite” em “leitchi” faz o brasileiro ler て e で no fim da palavra como “tchi” e “dji”. まって (matte, espere) não é “matchi”: て é sempre te, e で é sempre de.',
        },
      ],
    },
    {
      heading: 'A fileira do h, o ふ e as marcas ゛ e ゜',
      blocks: [
        {
          kind: 'paragraph',
          text: 'A fileira do h usa um sopro leve, parecido com o r de “rato” em boa parte do Brasil, só que sem raspar a garganta: はな (hana, flor). A exceção é ふ (fu), que não é o f português, com os dentes no lábio, nem um “hu”. É um sopro entre os lábios quase fechados, como quem apaga uma vela: ふゆ (fuyu, inverno).',
        },
        {
          kind: 'paragraph',
          text: 'O dakuten (゛), os dois risquinhos, torna a consoante sonora: か vira が (ga), さ vira ざ (za), た vira だ (da) e は vira ば (ba). O handakuten (゜), a bolinha, transforma a fileira do h em p: ぱ (pa), ぷ (pu).',
        },
        {
          kind: 'paragraph',
          text: 'A armadilha clássica: o g japonês é sempre o de “gato”, inclusive antes de i e e. かぎ (kagi, chave) se lê “kagui”, não “kaji”, e げんき (genki, bem-disposto) se lê “guenki”. じ (ji) fica entre o “dji” de “dia” e o “ji” de “jiló”, e ぢ e づ soam como じ e ず. Quando は é partícula, lê-se wa, como em こんにちは (konnichiwa, olá).',
        },
      ],
    },
    {
      heading: 'Vogais longas: o tamanho muda a palavra',
      blocks: [
        {
          kind: 'paragraph',
          text: 'No português, esticar uma vogal é só ênfase, como em “muuuito”. No japonês, a vogal longa ocupa duas batidas e forma outra palavra. A diferença é de tempo, não de força.',
        },
        {
          kind: 'table',
          caption: 'Pares separados só pela vogal longa',
          head: ['Vogal curta', 'Vogal longa'],
          rows: [
            ['おばさん (obasan, tia ou senhora)', 'おばあさん (obāsan, avó ou senhora idosa)'],
            ['ゆき (yuki, neve)', 'ゆうき (yūki, coragem)'],
            ['とり (tori, pássaro)', 'とおり (tōri, rua)'],
          ],
        },
        {
          kind: 'paragraph',
          text: 'あ, い e う se alongam repetindo a vogal. O e longo costuma vir escrito com い: せんせい (sensei, professor) soa quase “sensee”. O o longo quase sempre vem com う: ありがとう (arigatō, obrigado) e がっこう (gakkō, escola) terminam num o esticado, não em “ô-u”. Algumas palavras usam お, como おおきい (ōkii, grande). A exceção é a terminação de verbo: em おもう (omou, pensar), o う soa como u. No Hepburn, o traço em ā, ū e ō marca o alongamento.',
        },
      ],
    },
    {
      heading: 'っ e ん: as batidas sem vogal',
      blocks: [
        {
          kind: 'paragraph',
          text: 'O っ pequeno é uma batida de pausa: a boca se posiciona para a consoante seguinte, segura e só então solta. きて (kite, venha) tem duas batidas; きって (kitte, selo) tem três. No italiano, “nono” e “nonno” (avô) se distinguem do mesmo jeito. Não pule a pausa nem encaixe uma vogal nela, como em “kitu-te”. Antes de s e sh, em vez de pausa, o próprio som se estica: いっしょ (issho, junto).',
        },
        {
          kind: 'paragraph',
          text: 'O ん também vale uma batida inteira e muda conforme o vizinho. Antes de b, p e m, vira m: せんぱい (senpai, veterano) soa “sempai”, e しんぶん (shinbun, jornal) soa “shimbun”. Antes de k e g, soa como o n de “banco”, como em ぎんこう (ginkō), que por acaso quer dizer banco.',
        },
        {
          kind: 'paragraph',
          text: 'Antes de vogal, o ん não se liga a ela: きんえん (kin\'en, proibido fumar) e きねん (kinen, comemoração) são palavras diferentes, e o apóstrofo do romaji marca essa batida. No fim da palavra, cuidado com o ditongo nasal: ほん (hon, livro) não é “hão”, é ho mais uma batida de n.',
        },
      ],
    },
    {
      heading: 'Vogais sussurradas e acento de altura',
      blocks: [
        {
          kind: 'paragraph',
          text: 'Entre consoantes surdas, como k, s, t, h e p, ou no fim da frase depois delas, as vogais i e u costumam sair quase sussurradas. です (desu) soa como “dess”, した (shita, embaixo) como “shta” e すき (suki) como “ski”. A vogal não some de todo, e isso varia com a região. É o oposto do português, que acrescenta vogais não escritas, como em “pineu”.',
        },
        {
          kind: 'paragraph',
          text: 'Por fim, o acento: o japonês usa altura, não força. No padrão de Tóquio, はし (hashi) com o primeiro kana alto e o segundo baixo quer dizer pauzinhos; com o primeiro baixo e o segundo alto, ponte. O contexto resolve quase tudo, mas evite desde já o acento do português, que estica a vogal tônica: um おばさん com o “bá” esticado soa como おばあさん.',
        },
      ],
    },
    {
      heading: 'Resumo e próximos passos',
      blocks: [
        {
          kind: 'table',
          caption: 'Resumo das armadilhas',
          head: ['Som', 'Parecido em português', 'Armadilha'],
          rows: [
            ['ら, り, る, れ, ろ', 'o r de “caro”', 'virar r forte no começo da palavra'],
            ['つ (tsu)', 'o “zz” de “pizza”', 'perder o t e dizer “su”'],
            ['ち (chi) e し (shi)', 'o “ti” de “tia”, o “xi” de “xícara”', 'trocar um pelo outro'],
            ['ふ (fu)', 'o sopro de apagar vela', 'encostar os dentes no lábio'],
            ['ぎ e げ', 'o g de “gato”', 'ler “ji” e “je”'],
            ['vogal longa', 'nenhum equivalente', 'encurtar e trocar de palavra'],
            ['っ', 'a consoante dobrada do italiano', 'pular a pausa'],
            ['ん', 'o m de “samba”, o n de “banco”', 'virar “ão” e perder a batida'],
          ],
        },
        {
          kind: 'paragraph',
          text: 'Use o romaji só como apoio nos primeiros dias. As consoantes do Hepburn seguem a ortografia do inglês e levam o leitor brasileiro a aplicar regras que não valem no japonês. Quanto antes você ler direto no kana, menos armadilhas vai carregar.',
        },
        {
          kind: 'paragraph',
          text: 'Alterne leitura e escuta. Na tabela de hiragana, cada fileira vem com a ordem dos traços animada. No treino, o modo Escuta pronuncia um kana com a voz do navegador e pede que você escolha qual foi; a digitação obriga a decidir entre tsu e su. Com o hiragana firme, o próximo passo é o katakana.',
        },
      ],
    },
  ],
  practice: [
    { href: '/kana/aprender', label: 'Tabela de hiragana com a ordem dos traços' },
    { href: '/kana/treinar', label: 'Treinar hiragana com escuta, digitação e flashcards' },
    { href: '/guias/katakana-palavras-do-portugues', label: 'Guia: o katakana e as palavras do português' },
  ],
  sources: [],
};
