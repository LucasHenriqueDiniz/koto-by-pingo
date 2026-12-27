// The right answers of the placement test (src/data/path/placement.ts), for the checks that go through all its blocks.
import { hiragana, katakana } from '../src/data/kana.ts';
import { PATH_LEVELS } from '../src/data/path/index.ts';

const keyOf = (prompt, options) => JSON.stringify([prompt, [...options].sort()]);

/** For each question, by its prompt and options in this language: the text of the right option. For a kana, its reading. */
export function placementAnswers(locale) {
  const answers = {};
  for (const kana of [...hiragana, ...katakana]) answers[kana.character] = kana.romaji === 'wo' ? 'o' : kana.romaji;
  for (const step of PATH_LEVELS.flatMap(level => level.steps)) {
    for (const question of step.kind === 'lesson' ? step.quiz : []) {
      if (!('options' in question)) continue;
      answers[keyOf(question.prompt[locale], question.options.map(option => option[locale]))] = question.options[question.answer][locale];
    }
  }
  return answers;
}

/** Run in the page: what is asked now, and whether it is the only thing asked and starts on the screen. */
export const PLACEMENT_QUESTION = `(() => {
  const all = selector => [...document.querySelectorAll(selector)];
  const statements = all('.k-session .pg-statement');
  const sheets = all('.k-session .nb-ask-sheet');
  const options = all('[data-testid^="placement-option-"]');
  const asked = statements[0] ?? sheets[0];
  if (!asked) return null;
  const bar = document.querySelector('[data-testid=session-bar]').getBoundingClientRect().bottom;
  const label = option => option.querySelector('.pg-option-body').textContent;
  return {
    key: statements.length ? { prompt: statements[0].querySelector('p').textContent } : { kana: sheets[0].querySelector('.sr-only').textContent },
    /** Options that can be read whole, over the bar at the bottom. */
    whole: options.filter(option => option.getBoundingClientRect().bottom <= document.querySelector('.pg-answer-bar').getBoundingClientRect().top).length,
    questions: statements.length + sheets.length,
    options: options.map(label),
    inView: asked.getBoundingClientRect().top >= bar - 1 && asked.getBoundingClientRect().top < innerHeight,
  };
})()`;

/** Which option to tap. */
export function rightOption(answers, { key, options }) {
  const answer = answers['kana' in key ? key.kana : keyOf(key.prompt, options)];
  return options.indexOf(answer);
}
