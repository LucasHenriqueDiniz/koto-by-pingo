import type { app as source } from '../pt-BR/app';

const attempts = (count: number) => (count === 1 ? 'attempt' : 'attempts');

export const app: typeof source = {
  home: {
    // updatePageSEO appends " — Koto by Pingo" (pageTitle), so en does not repeat the brand as pt-BR does.
    seoTitle: 'Your Japanese study dashboard',
    seoDescription: 'Pick up where you left off: practice kana, vocabulary and mock exams with real progress, at your own pace.',
    greeting: 'Hi! Nice work 🌸',
    practiceKana: 'Practice kana',
    resumeEyebrow: 'Pick up where you left off',
    resumeTitle: 'Kana practice',
    resume: 'Continue',
    quickAccess: 'Quick access',
    quickModes: {
      flashcards: 'Flashcards',
      multiple_choice: 'Quiz',
      listening: 'Listening',
      tracing: 'Tracing',
    },
    masteredKana: 'Kana mastered',
    accuracy: 'Accuracy',
    today: 'Today',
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
      weekScope: 'Kana + kanji + vocabulary',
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
    title: 'Sync your progress',
    prompt: 'You have progress saved on this device. Link it to your account?',
    error: "Couldn't sync right now. Please try again.",
    syncing: 'Syncing...',
    retry: 'Try again',
    sync: 'Sync',
  },
  settings: {
    seoTitle: 'Settings',
    seoDescription: 'Adjust the theme, sounds and preferences of Koto by Pingo.',
    title: 'Settings',
    description: 'Make Koto work the way you like.',
    profile: {
      guestName: 'Guest',
      localOnly: 'Your progress is saved on this device.',
      levelBadge: 'Beginner',
      localBadge: 'Local practice 🔥',
      signIn: 'Sign in',
    },
    study: {
      title: 'Study',
      dailyGoal: 'Daily goal',
      collapseSidebar: {
        label: 'Collapse menu during practice',
        description: 'Hides the sidebar automatically when you start a practice session or mock exam.',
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
      signInToSync: 'Sign in to sync',
    },
  },
  signIn: {
    seoTitle: 'Sign in',
    seoDescription: 'Sign in to your Koto account to sync your Japanese progress.',
    heroLine1: 'Learn Japanese',
    heroLine2: 'the right way.',
    heroSubtitle: 'Kana, vocabulary and listening — all in one place.',
    features: {
      adaptive: 'Practice adapted to your level',
      progress: 'Progress saved to your account, on any device',
      listening: 'Listening and pronunciation practice',
    },
    optionalNote:
      'Signing in is optional — Koto works without an account. Sign in only to sync your progress across devices.',
  },
};
