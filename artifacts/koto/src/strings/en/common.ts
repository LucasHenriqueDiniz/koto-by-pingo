import type { common as source } from '../pt-BR/common';

export const common: typeof source = {
  confirmLeaveSession:
    'You have a training session in progress. Leaving now discards this session\'s progress. Do you want to continue?',
  nav: {
    home: 'Home',
    kana: 'Kana',
    kanji: 'Kanji',
    vocabulary: 'Vocabulary',
    vocabularyTraining: 'Vocab practice',
    exams: 'Mock exams',
    guides: 'Guides',
    progress: 'Progress',
    settings: 'Settings',
    signIn: 'Sign in',
    myAccount: 'My account',
    sidebarLabel: 'Side navigation',
    expandMenu: 'Expand menu',
    collapseMenu: 'Collapse menu',
  },
  bottomNav: {
    label: 'Mobile navigation',
    home: 'Home',
    kana: 'Kana',
    vocabulary: 'Vocab',
    exams: 'Exams',
    progress: 'Progress',
  },
  footer: {
    rights: ' Pingo Concursos. All rights reserved.',
    linksLabel: 'Site links',
    guides: 'Guides',
    about: 'About',
    privacy: 'Privacy',
    terms: 'Terms',
    contact: 'Contact',
    credits: 'Credits',
  },
  notFound: {
    seoTitle: 'Page not found',
    seoDescription: 'The page you are looking for does not exist.',
    message: 'This page does not exist or has moved.',
    backHome: 'Back to home',
  },
  contact: {
    seoTitle: 'Contact',
    seoDescription: 'Get in touch with the Koto by Pingo team.',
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
