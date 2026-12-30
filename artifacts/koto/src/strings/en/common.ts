import type { common as source } from '../pt-BR/common';

export const common: typeof source = {
  close: 'Close',
  confirmLeaveSession:
    'You have a training session in progress. Leaving now discards this session\'s progress. Do you want to continue?',
  confirmLeaveKeptSession:
    'Leave now? Your answers are kept in this browser, and you can continue where you left off.',
  /** The button that stops what moves by itself on a scene. */
  motion: { stop: "Stop the scenery's movement", start: 'Move the scenery again' },
  nav: {
    home: 'Home',
    path: 'Path',
    kana: 'Kana',
    kanji: 'Kanji',
    vocabulary: 'Vocabulary',
    vocabularyTraining: 'Vocab practice',
    practice: 'Practice',
    practiceAbout: {
      kana: 'Hiragana and katakana',
      kanji: 'The first ones, from N5 and N4',
      vocabulary: 'Words to hear and read',
    },
    exams: 'Mock exams',
    guides: 'Guides',
    progress: 'Progress',
    settings: 'Settings',
    signIn: 'Sign in',
    myAccount: 'My account',
    mainLabel: 'Main navigation',
    skip: 'Skip to the content',
    switchArea: ', switch to another Pingo',
    streak: (streak: { days: number; today: boolean } | null) =>
      !streak ? 'Your progress'
      : streak.days === 0 ? 'Your progress: no days in a row yet'
      : `Your progress: ${streak.days} ${streak.days === 1 ? 'day' : 'days'} in a row${streak.today ? '' : ', nothing practised today yet'}`,
    logoLabel: (name: string) => `${name}: home page`,
    breadcrumbLabel: 'You are here',
  },
  account: {
    button: email => `Pingo account: ${email}`,
    signedInAs: 'Signed in as',
    free: 'Free',
    friend: 'Friend of Pingo',
    premium: 'Premium',
    premiumSoon: 'Friend of Pingo, coming soon',
    premiumOnSale: 'Become a Friend of Pingo',
    progress: 'Your progress',
    account: 'My account',
    signOut: 'Sign out',
  },
  bottomNav: {
    label: 'Mobile navigation',
    home: 'Home',
    path: 'Path',
    kana: 'Kana',
    vocabulary: 'Vocab',
    exams: 'Exams',
    progress: 'Progress',
  },
  footer: {
    rights: ' Pingo Estudos. All rights reserved.',
    linksLabel: 'Site links',
    blurb: 'Japanese in small daily drills: kana, kanji, vocabulary and JLPT-style mock exams, for free.',
    trainHeading: 'Practice',
    siteHeading: 'About the site',
    familyHeading: 'Pingo family',
    guides: 'Guides',
    about: 'About',
    privacy: 'Privacy',
    terms: 'Terms',
    contact: 'Contact',
    credits: 'Credits',
  },
  speech: {
    noVoice: "We couldn't play the sound in Japanese. Check your internet connection, or install a Japanese voice in the settings of your phone or computer.",
  },
  voice: {
    title: 'Who reads to you',
    hint: 'Tap a voice to hear it. The one you choose reads on every page.',
    names: { hana: 'Hana', aiko: 'Aiko', hiro: 'Hiro', kenji: 'Kenji', device: 'Device' },
    about: { hana: "Woman's voice", aiko: "Woman's voice, higher", hiro: "Man's voice", kenji: "Man's voice, deeper", device: 'The Japanese voice of your phone or computer' },
    deviceSilent: 'This device has no Japanese voice',
    note: 'The first four are computer-made voices. With no internet, the voice of the device reads.',
    button: (name: string) => `Voice: ${name}`,
    change: (name: string) => `Voice: ${name}. Change the voice`,
  },
  progressNotSaved: {
    title: 'Your progress is not being saved',
    description:
      "We couldn't save your last answer, usually because there is no space left. What was already saved is still here. Free up space on your device and open Pingo Japonês again. Don't clear this site's data: that erases your progress.",
  },
  editorial: {
    tocLabel: 'On this page',
  },
  notFound: {
    seoTitle: 'Page not found',
    seoDescription: 'The page you are looking for does not exist.',
    message: 'This page does not exist or has moved.',
    backHome: 'Back to home',
    goToPath: 'Go to the path',
    whereTo: 'Where do you want to go?',
  },
  contact: {
    seoTitle: 'Contact',
    seoDescription: 'Get in touch with the Pingo Japonês team.',
    title: 'Contact',
    intro: 'For questions, suggestions, content errors or privacy requests, write to:',
    subjectHint: 'Saying what it is about in the subject line helps us answer faster:',
    subjects: [
      'a question about the app;',
      'a content error, with the page and the character or word;',
      'a suggestion;',
      'privacy and LGPD, such as asking us to delete your account data.',
    ],
  },
};
