import type { practice as source } from '../pt-BR/practice';

export const practice: typeof source = {
  correctTitles: ['Nailed it!', 'That\'s it!', 'Spot on!', 'Bullseye!', 'Great job!'],
  wrongTitles: ['Almost!', 'Not this time', 'Mistakes are part of it!'],
  correctMessage: 'On to the next one?',
  answerWas: (answer: string) => `The right answer was ${answer}.`,
  pickHint: 'Tap the right answer.',
  keysPick: 'to pick',
  close: 'Leave the session',
  exit: 'Leave the session',
  settings: 'Settings',
  next: 'Next',
  modesTitle: 'Ways to practise',
  tipTitle: 'Pingo\'s tip',
  stats: {
    attempts: 'attempts',
    correct: 'correct',
    accuracy: 'accuracy',
  },
  asideLabel: 'About this session',
  home: 'Home',
  tips: {
    kana: 'Say the sound out loud before you answer. The kana you miss most become "tricky", and the settings can train just those.',
    kanji: 'Look at the kanji\'s parts: many appear in others and hint at the meaning. The settings can train just the ones you miss most.',
    vocabulary: 'Read the word out loud and think of a sentence with it. A word you use is a word you keep.',
    lesson: 'Read the lesson again before the quiz if you need to: you can take the quiz as many times as you like.',
    placement: 'Don\'t guess: "I don\'t know" is the honest answer, and the test only looks for your starting point.',
    review: 'Review a little every day: a card you get right comes back later each time, and one you miss comes back soon.',
    exam: 'The answer shows as soon as you pick, so read it all before you tap. You can skip a question and come back to it from the list of sections.',
  },
};
