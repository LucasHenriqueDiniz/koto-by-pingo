import { catalogues, type Strings } from './index';
import type { Locale } from './locale';

type Patch<T> = { [K in keyof T]?: T[K] extends readonly unknown[] | ((...args: never[]) => unknown) ? T[K] : T[K] extends object ? Patch<T[K]> : T[K] };

/** The catalogue with some of its strings changed; everything else is the same. */
function patched<T extends object>(base: T, patch: Patch<T>): T {
  const next = { ...base };
  for (const key of Object.keys(patch) as (keyof T)[]) {
    const value = patch[key] as unknown;
    const isGroup = typeof value === 'object' && value !== null && !Array.isArray(value);
    next[key] = (isGroup ? patched(base[key] as object, value as Patch<object>) : value) as T[keyof T];
  }
  return next;
}

/** Changes the two lines on where an exam is kept, which are the last of the list. */
const howItWorks = (locale: Locale, leave: string, result: string) => [...catalogues[locale].exams.intro.howItWorks.slice(0, -2), leave, result];

/**
 * What the installed app says in other words than the site: it is not a site nor in a browser, it has no account,
 * and it is touched, not clicked. Only main.android.tsx reads this file, so the site does not carry it.
 */
export const appCatalogues: Record<Locale, Strings> = {
  'pt-BR': patched(catalogues['pt-BR'], {
    common: {
      confirmLeaveKeptSession: 'Quer sair agora? Suas respostas ficam guardadas neste aparelho, e você pode continuar de onde parou.',
      speech: { noVoice: 'Não deu para tocar o som em japonês. Confira a internet, ou instale uma voz japonesa nas configurações do celular.' },
      voice: { about: { device: 'A voz japonesa do seu celular' } },
      progressNotSaved: {
        description:
          'Não deu para gravar sua última resposta, em geral por falta de espaço. O que já estava salvo continua aqui. Libere espaço no aparelho e abra o Pingo Japonês de novo. Não limpe os dados do app: isso apaga seu progresso.',
      },
      contact: {
        subjects: ['dúvida sobre o app;', 'erro no conteúdo, com a página e o caractere ou a palavra;', 'sugestão;', 'privacidade e LGPD.'],
      },
    },
    app: { settings: { account: { title: 'Seus dados' } } },
    kana: { flashcards: { tapToReveal: 'Toque para revelar' }, matching: { instructions: 'Toque em um kana, depois no romaji correspondente.' } },
    kanji: { flashcards: { clickToReveal: 'Toque para revelar' }, matchingPairs: { instructions: 'Toque em um kanji, depois no significado correspondente.' } },
    vocabulary: {
      session: { revealHint: 'Toque para revelar' },
      pairs: { instructions: 'Toque em uma palavra japonesa, depois no par correspondente.' },
    },
    exams: {
      intro: {
        howItWorks: howItWorks(
          'pt-BR',
          'Se você sair no meio, suas respostas ficam guardadas neste aparelho. Volte aqui e escolha "Continuar".',
          'O resultado fica salvo neste aparelho e aparece no histórico da página de simulados.',
        ),
      },
      results: {
        notSaved:
          'Este resultado não coube no aparelho e não está no histórico. Libere espaço e tente salvar de novo. Se você refizer o simulado antes disso, ele se perde.',
      },
    },
    jlpt: { credits: { edrdg: { before: 'Este app usa os arquivos de dicionário ' } } },
  }),
  en: patched(catalogues.en, {
    common: {
      confirmLeaveKeptSession: 'Leave now? Your answers are kept on this device, and you can continue where you left off.',
      speech: { noVoice: "We couldn't play the sound in Japanese. Check your internet connection, or install a Japanese voice in your phone's settings." },
      voice: { about: { device: 'The Japanese voice of your phone' } },
      progressNotSaved: {
        description:
          "We couldn't save your last answer, usually because there is no space left. What was already saved is still here. Free up space on your device and open Pingo Japonês again. Don't clear the app's data: that erases your progress.",
      },
      contact: {
        subjects: [...catalogues.en.common.contact.subjects.slice(0, -1), 'privacy.'],
      },
    },
    app: { settings: { account: { title: 'Your data' } } },
    kanji: { flashcards: { clickToReveal: 'Tap to reveal' }, matchingPairs: { instructions: 'Tap a kanji, then its matching meaning.' } },
    vocabulary: { session: { revealHint: 'Tap to reveal' }, pairs: { instructions: 'Tap a Japanese word, then its matching pair.' } },
    exams: {
      intro: {
        howItWorks: howItWorks(
          'en',
          'If you leave halfway, your answers are kept on this device. Come back here and choose "Continue".',
          'Your result is saved on this device and shows up in the history on the mock exams page.',
        ),
      },
      results: {
        notSaved:
          'This result did not fit on the device and is not in your history. Free up space and try saving again. If you retake the exam before that, it is lost.',
      },
    },
    jlpt: { credits: { edrdg: { before: 'This app uses the ' } } },
  }),
};
