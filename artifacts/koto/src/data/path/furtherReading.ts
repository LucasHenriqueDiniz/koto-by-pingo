import type { ExternalLink } from '../../types/path';

/**
 * "Para ir além" at the end of a lesson: at most two links, only when the subject is the lesson's own, each saying what
 * to look at there. Links only, nothing copied. Every page was opened and compared with its lesson on 2026-12-25.
 */

/** Lesson 1–48 of NHK WORLD-JAPAN's course in Portuguese. Its terms of use (article 11) allow links to it. */
export function nhk(lesson: number, what: string): ExternalLink {
  return {
    href: `https://www3.nhk.or.jp/nhkworld/lesson/pt/lessons/${String(lesson).padStart(2, '0')}.html`,
    label: `NHK, aula ${lesson}`,
    about: 'em português, áudio de 10 min',
    what,
  };
}

/**
 * The lessons of Cure Dolly the path points to: the video on her own channel and the page of the fans' transcript.
 * Neither has a licence. She teaches the plain form first (だ, たべる), so level 1 warns about it.
 */
const CURE_DOLLY = {
  2: { video: 'P3n8n0u3LHA', minutes: 8, page: '2-the-invisible-carriage-and-the-を-particle' },
  3: { video: 'U9_T4eObNXg', minutes: 8, page: '3-the-は-particle' },
  4: { video: 'lU5rmrAORDY', minutes: 10, page: '4-japanese-verb-tenses' },
  5: { video: 'GzEVLMDC8nw', minutes: 9, page: '5-verb-groups-and-the-て-form' },
  6: { video: 'iyVZlaEqU24', minutes: 9, page: '6-adjectives' },
  7: { video: 'KIPhvGxp43c', minutes: 11, page: '7-negative-forms-and-adjectives-in-past-tense' },
  8: { video: 'uqlQYrE2oFM', minutes: 11, page: '8-the-に-and-へ-particles' },
  '8b': { video: 'dwcTI9qvO-U', minutes: 9, page: '8b-particles-explained' },
  9: { video: 'vk3aKqMQwhM', minutes: 19, page: '9-the-subject-of-the-japanese-sentence-expressing-desire-ほしい-たい-たがる' },
  20: { video: 'xLkY6whr7T4', minutes: 12, page: '20-directionals-それ-その-そんな-そう-etc' },
} as const;

/** Only lesson 2 has subtitles written in Portuguese. For the others YouTube offers a machine translation, listed only
 * once some subtitle is on, and it does not always load (seen on 2026-12-25: the menu was there, the request got a 429). */
const WRITTEN_SUBTITLES = 'O vídeo tem legenda em português: engrenagem, “Legendas/CC”, “Português”.';
const MACHINE_SUBTITLES =
  'Legenda em português, no computador: ligue a legenda, abra a engrenagem, “Legendas/CC”, “Tradução automática” e “Português”. ' +
  'Quem traduz é uma máquina: ela erra, e às vezes não carrega.';

export function cureDolly(lesson: keyof typeof CURE_DOLLY, what: string): ExternalLink {
  const { video, minutes, page } = CURE_DOLLY[lesson];
  return {
    href: `https://www.youtube.com/watch?v=${video}`,
    label: `Cure Dolly, aula ${lesson}`,
    about: `em inglês, vídeo de ${minutes} min, para quem quer o porquê`,
    what,
    subtitles: lesson === 2 ? WRITTEN_SUBTITLES : MACHINE_SUBTITLES,
    transcript: `https://kellenok.github.io/cure-script/${encodeURIComponent(page)}.html`,
  };
}
