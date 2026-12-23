import type { landing as source } from '../pt-BR/landing';

export const landing: typeof source = {
  seo: {
    title: 'Learn Japanese for free',
    description: 'Hiragana, katakana and N5 vocabulary in daily practice sessions, with no sign-up.',
  },
  hero: {
    badges: {
      noSignUp: 'No sign-up',
      free: 'Free',
      webApp: 'In the browser',
    },
    title: 'Learn Japanese with short practice sessions every day',
    subtitle:
      'Start with hiragana, katakana and N5 vocabulary through quick lessons, visual progress and Pingo by your side.',
    start: 'Start now',
    seeHowItWorks: 'See how it works',
    imageAlt: 'Pingo cheering with open wings',
    stripLabel: 'What you practise',
    strip: {
      hiragana: 'Hiragana',
      katakana: 'Katakana',
      kanji: 'Kanji',
      vocabulary: 'Vocabulary',
      exams: 'JLPT mock exams',
    },
  },
  invite: {
    question: 'What sound does it make?',
    wrong: (romaji: string, kana: string) => `“${romaji}” is the sound of ${kana}. Try another one.`,
    right: 'Yes! あ reads “a”.',
    write: 'Now write あ',
    wrote: 'You have read and written your first hiragana. The notebook kept your handwriting.',
    goOn: 'Go on with い',
    toLesson: 'Go to the lesson',
    replay: 'See the strokes again',
  },
  pathStart: {
    title: 'The path starts here',
    text: (steps: number) => `Level 0 teaches you to read hiragana and katakana in ${steps} steps. Follow the order or jump to where you like.`,
    start: 'Start with あ',
    kana: (count: number) => `${count} kana`,
    all: (steps: number) => `See the ${steps} steps of the path`,
  },
  levels: {
    title: 'From zero to JLPT N1',
    text: 'Do you know some Japanese already?',
    placement: 'Take the placement test',
    steps: (count: number) => `${count} steps`,
  },
  words: {
    title: 'After the kana, the words',
    text: 'The reading goes in the margin at the side, in the kana you have just practised. Tap to listen.',
    open: 'Open the vocabulary',
  },
  howItWorks: {
    title: 'How it works',
    subtitle: 'Three simple steps to start your Japanese journey',
    steps: {
      choosePath: {
        title: 'Pick a path',
        description: 'Start with hiragana, katakana or N5 vocabulary',
      },
      practice: {
        title: 'Do short practice sessions',
        description: '5-15 minutes a day. Quiz, flashcards, typing, review',
      },
      comeBack: {
        title: 'Come back tomorrow',
        description: 'Review brings back what you got wrong, and the stats show your progress',
      },
    },
  },
  lessonDemo: {
    title: "Here's how a lesson works",
    subtitle: 'A clean interface designed to help you really learn',
    questionCount: 'Question 1 / 10',
    prompt: 'What sound is this?',
    hint: 'Pick the correct answer',
    score: '5 of 6 right',
    accuracy: '83% accuracy',
    modes: {
      quiz: { title: 'Quick quiz', description: '4 answer choices' },
      typing: { title: 'Typing', description: 'Type the romaji' },
      listening: { title: 'Listening', description: 'Listen and answer' },
    },
  },
  learningPath: {
    title: 'Start with the essentials',
    subtitle: 'Learn the basics of Japanese',
    imageAlt: 'Pingo studying with a hiragana card',
    kana: {
      title: 'Hiragana & katakana',
      description: 'The two core Japanese scripts',
    },
    vocabulary: {
      title: 'N5 vocabulary',
      description: 'Essential words for beginners',
    },
    studyModes: {
      title: 'Study modes',
      description: 'Pick the way that works for you',
    },
  },
  studyModes: {
    typing: 'Typing',
    flashcards: 'Flashcards',
    quiz: 'Quiz',
    listening: 'Listening',
    matching: 'Matching',
    wordBuilder: 'Word builder',
    tracing: 'Tracing',
  },
  vocabPreview: {
    inu: 'dog',
    neko: 'cat',
    hon: 'book',
  },
  gamification: {
    title: 'Visible progress that keeps you coming back',
    reviewTitle: 'To review: the characters you miss most',
    imageAlt: 'Pingo celebrating with a medal and confetti',
    closing: 'Your progress is waiting. Start today.',
  },
  features: {
    title: 'Why choose Pingo Japonês',
    items: {
      focus: {
        title: 'No distractions',
        description: 'Focus on hiragana, katakana and N5 vocabulary, with no distractions while you practice.',
      },
      noSignUp: {
        title: 'No sign-up',
        description:
          'Your progress is saved in your browser, no account needed. If you sign in, you can keep a copy in your account.',
      },
      accuracy: {
        title: 'Visible progress',
        description:
          'Accuracy by kana group, review of the tricky characters and stats show you what to practice.',
      },
      language: {
        title: 'Learn in English',
        description: 'The interface is in English, for anyone learning Japanese from English.',
      },
      modes: {
        title: 'Several study modes',
        description: 'Typing, flashcards, listening, quiz, matching. Choose how you learn.',
      },
      charts: {
        title: 'Charts and a daily goal',
        description: 'Real charts, stats by group and character, a daily goal.',
      },
    },
  },
  faq: {
    title: 'Common questions',
    items: {
      cost: {
        question: 'Do I have to pay anything?',
        answer: 'No, Pingo Japonês is 100% free and always will be.',
      },
      internet: {
        question: 'Do I need an internet connection?',
        answer:
          'To open the site, yes. Your progress is saved in your browser and, if you sign in, you can keep a copy in your account.',
      },
      whereToStart: {
        question: 'Where do I start?',
        answer: 'Use the "Start now" button and choose the script you prefer: hiragana or katakana.',
      },
      dailyTime: {
        question: 'How much time does it take each day?',
        answer: '5 to 15 minutes. You decide how long.',
      },
      savedProgress: {
        question: 'Is my progress saved?',
        answer: 'Yes, everything is saved on your device. If you sign in, you can keep a copy in your account, which does not show up on another device yet.',
      },
      level: {
        question: 'What level of Japanese is it for?',
        answer: 'Pingo Japonês currently covers N5 and part of N4.',
      },
    },
  },
  cta: {
    title: 'Ready to start?',
    subtitle: 'Short practice sessions. Real progress. Japanese made simple.',
    start: 'Study now',
    reassurance: 'Takes less than a minute to get started. No credit card.',
    imageAlt: 'Pingo pointing to the first step',
  },
};
