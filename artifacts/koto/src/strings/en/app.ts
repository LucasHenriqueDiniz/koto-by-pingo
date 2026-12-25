import type { app as source } from '../pt-BR/app';

const attempts = (count: number) => (count === 1 ? 'attempt' : 'attempts');

export const app: typeof source = {
  home: {
    seoTitle: 'Your Japanese study dashboard',
    seoDescription: 'Pick up where you left off: practice kana, vocabulary and mock exams with real progress, at your own pace.',
    greeting: 'Ready to practise some Japanese?',
    lead: 'One step of the path and one quick drill a day add up.',
    practiceKana: 'Practice kana',
    stepKana: 'The kana of this step',
    /** Beside a lesson: the two steps that come next. */
    upNext: 'After this one',
    letter: {
      title: 'Do you still remember?',
      text: questions => (questions === 1 ? '1 question from a lesson you have done.' : `${questions} questions from lessons you have done.`),
      open: 'Open the letter',
      skip: 'Not today',
    },
    reviewTitle: 'To review',
    reviewText: 'The kana you missed the most.',
    review: 'Review',
    startEyebrow: 'First step of the path',
    resumeEyebrow: 'Pick up where you left off',
    resume: 'Continue',
    levelOf: (level: string, progress: string) => `${level} · ${progress}`,
    quickAccess: 'Quick drill',
    quickModes: {
      flashcards: 'Flashcards',
      multiple_choice: 'Quiz',
      listening: 'Listening',
      tracing: 'Tracing',
    },
    progressTitle: 'Your progress',
    masteredKana: 'kana mastered',
    accuracy: 'accuracy',
    today: 'exercises today',
    weekTitle: 'Your week',
    streak: (days: number) => (days === 1 ? '1 day in a row' : `${days} days in a row`),
    streakToday: 'Today counts already. Nice work!',
    streakPending: 'Do one drill today to keep the streak.',
    weekdays: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
    dayStudied: (date: string) => `${date}: practised`,
    dayMissed: (date: string) => `${date}: no practice`,
    wordOfDay: 'Word of the day',
  },
  progress: {
    seoTitle: 'Progress',
    seoDescription: 'Track your progress in Japanese: kana, vocabulary and mock exams.',
    title: 'Progress',
    description: 'See how your studies are going.',
    empty: {
      title: 'No practice recorded yet.',
      hint: 'Start with kana to build your foundation, then move on to vocabulary and mock exams.',
      start: 'Start now',
    },
    stats: {
      masteredKana: 'Kana mastered',
      kanaComplete: percent => `${percent}% complete`,
      masteredKanji: 'Kanji mastered',
      kanjiSeen: count => `${count} seen so far`,
      outOfWords: total => `/${total} words`,
      masteredVocabulary: 'Vocabulary mastered',
      wordsSeen: count => `${count} seen so far`,
      attemptsUnit: attempts,
      thisWeek: 'This week',
      weekScope: 'All practice',
    },
    kanaMastery: {
      title: 'Kana mastery',
      summary: (mastered, total, percent) => `${mastered} of ${total} mastered · ${percent}% complete · basic set`,
    },
    kanjiMastery: {
      title: 'Kanji mastery',
      summary: (mastered, total, percent) => `${mastered} of ${total} mastered · ${percent}% complete`,
    },
    legend: {
      mastered: count => `Mastered (${count})`,
      learning: count => `Learning (${count})`,
      new: 'New',
    },
    weekly: {
      title: 'Weekly activity',
      summary: count => `${count} ${attempts(count)} this week`,
    },
    reviews: {
      title: 'Up next for review',
      seeAll: 'See all →',
      none: 'No tricky kana right now. Nice work!',
      noKanaYet: 'Practise kana, and the ones you miss most show up here.',
    },
    calendar: {
      title: 'Activity calendar',
      lastWeeks: weeks => `Last ${weeks} weeks`,
      less: 'less',
      more: 'more',
      weekdays: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
      dayTitle: (date, count) => `${date}: ${count} ${attempts(count)}`,
    },
    reset: {
      title: 'Reset progress',
      description: 'Removes all practice data from this device.',
      button: 'Reset',
      confirmTitle: 'Reset all progress?',
      confirmDescription:
        "This permanently deletes your kana, kanji, vocabulary and mock exam attempts saved on this device. This can't be undone.",
      cancel: 'Cancel',
      confirm: 'Confirm reset',
    },
  },
  weeklyChart: {
    today: 'Today',
    weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  },
  syncBanner: {
    title: 'Copy of your progress in your account',
    prompt: 'You can keep a copy of the progress on this device in your account.',
    promptAgain: 'Your account already has a copy. What you practise later only gets into it when you send it again.',
    scope:
      'It includes your kana, vocabulary and mock exam results, and the log of your study sessions. Results from kanji, the learning path and the JLPT lists stay on this device only. The copy does not show up on another device yet.',
    done: 'Copy sent to your account.',
    error: "Couldn't send the copy right now. Please try again.",
    syncing: 'Sending...',
    retry: 'Try again',
    sync: 'Send a copy',
    syncAgain: 'Send again',
  },
  settings: {
    seoTitle: 'Settings',
    seoDescription: 'Adjust the theme, sounds and preferences of Pingo Japonês.',
    title: 'Settings',
    description: 'Make Pingo Japonês work the way you like.',
    profile: {
      guestName: 'Guest',
      localOnly: 'Your progress is saved on this device.',
      levelBadge: 'Beginner',
      localBadge: 'Local practice',
      signIn: 'Sign in',
    },
    study: {
      title: 'Study',
      dailyGoal: 'Daily goal',
      reminder: {
        label: 'Daily reminder',
        description: 'One notification a day, at the time you choose, that opens the kana practice.',
        time: 'Reminder time',
        blocked:
          'Android is blocking notifications from Pingo Japonês. Allow them in your phone\'s Settings > Apps > Pingo Japonês > Notifications, then turn the reminder on again.',
      },
    },
    appearance: {
      title: 'Appearance',
      theme: 'Theme',
      themes: {
        light: 'Light',
        dark: 'Dark',
        system: 'Auto',
      },
      romaji: {
        label: 'Show romaji by default',
        description: 'Shows the romaji reading as a hint.',
      },
      sound: {
        label: 'Feedback sounds',
        description: 'Plays a sound when you get it right or wrong.',
      },
    },
    language: {
      title: 'Interface language',
      auto: 'Automatic',
      autoHint: "Automatic follows your device's language.",
    },
    account: {
      title: 'Account and data',
      progressLink: 'View progress and reset data',
      manage: 'Manage account',
      signInToSync: 'Sign in to keep a copy',
    },
    ads: {
      title: 'Ads',
      age: {
        label: 'Your age',
        description: 'Under 18, or with no answer, ads are not personalised with your data.',
      },
      privacy: {
        label: 'Ad privacy',
        description: 'Review the consent you gave for ads.',
      },
    },
  },
  adsAge: {
    title: 'How old are you?',
    description:
      'It is only for the ads. Under 18, or with no answer, they are not personalised with your data. You can change it in Settings.',
    under18: 'Under 18',
    adult: '18 or over',
    skip: 'Prefer not to say',
  },
  reminder: {
    title: 'Time for your Japanese practice',
    body: 'A quick kana session takes just a few minutes.',
    channelName: 'Daily reminder',
  },
  signIn: {
    back: 'Go back without signing in',
    seoTitle: 'Sign in',
    seoDescription: 'Sign in to your Pingo Japonês account to keep a copy of your Japanese progress.',
    heroLine1: 'Learn Japanese',
    heroLine2: 'the right way.',
    heroSubtitle: 'Kana, vocabulary and listening — all in one place.',
    features: {
      adaptive: 'Practice adapted to your level',
      progress: 'A copy of your progress kept in your account',
      listening: 'Listening and pronunciation practice',
    },
    optionalNote:
      'Signing in is optional: Pingo Japonês works without an account. With one, you can keep a copy of your progress, which does not show up on another device yet.',
  },
};
