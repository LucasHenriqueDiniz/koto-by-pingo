/**
 * What every practice screen shares, as on a question of pingoestudos.com: the bar under the
 * answers, its feedback, the session's own bars and the tip beside them.
 */
export const practice = {
  /** The feedback's title after a right answer; each question picks one, so they vary. */
  correctTitles: ['Mandou bem!', 'Isso aí!', 'Acertou em cheio!', 'Na mosca!', 'Show de bola!'],
  /** The feedback's title after a wrong answer. */
  wrongTitles: ['Quase lá!', 'Não foi dessa vez', 'Errar faz parte!'],
  /** The line under a right answer's title. */
  correctMessage: 'Bora para o próximo?',
  /** The line under a wrong answer's title. */
  answerWas: (answer: string) => `A resposta certa era ${answer}.`,
  /** The bar before an answer, where a tap answers. */
  pickHint: 'Toque na resposta certa.',
  /** Next to the options' title on a computer: "A–D para escolher". */
  keysPick: 'para escolher',
  /** The name of the X that ends a session on a phone. */
  close: 'Sair do treino',
  exit: 'Sair do treino',
  settings: 'Configurar',
  next: 'Próximo',
  /** Over the list of modes, in the rail beside a drill. */
  modesTitle: 'Modos de treino',
  tipTitle: 'Dica do Pingo',
  /** The strip of tiles under a trainer. */
  stats: {
    attempts: 'tentativas',
    correct: 'acertos',
    accuracy: 'precisão',
  },
  /** The name of the rail beside a question, for screen readers. */
  asideLabel: 'Sobre esta sessão',
  /** The crumbs' first step. */
  home: 'Início',
  /** One tip per kind of session, short enough for the rail. */
  tips: {
    kana: 'Fale o som em voz alta antes de responder. Os kana que você mais erra viram "problemáticos", e dá para treinar só eles nas configurações.',
    kanji: 'Olhe as partes do kanji: muitas aparecem em outros e dão pistas do sentido. Os que você mais erra dá para treinar à parte, nas configurações.',
    vocabulary: 'Leia a palavra em voz alta e pense numa frase com ela. Quem usa a palavra lembra dela por mais tempo.',
    lesson: 'Releia a lição antes do quiz se precisar: o quiz pode ser feito de novo quantas vezes quiser.',
    placement: 'Responda sem chutar: "Não sei" é a resposta honesta, e o teste só serve para achar o seu ponto de partida.',
    review: 'Revise um pouco todo dia: a carta que você acerta volta cada vez mais tarde, e a que você erra volta logo.',
    exam: 'A resposta aparece assim que você escolhe, então leia tudo antes de tocar. Dá para pular uma questão e voltar a ela pela lista de seções.',
  },
};
