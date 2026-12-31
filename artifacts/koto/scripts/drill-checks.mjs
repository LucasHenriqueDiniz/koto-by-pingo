// What android-smoke.mjs looks for on many screens and in the drills: words that are cut, and a second tap that counts
// as another answer (docs/claude/recurring-defects.md, 4 and 6). Each check is one function run inside the page, where
// a second tap comes as fast as a finger's.

import { readFileSync } from 'node:fs';
import { PATH_LEVELS } from '../src/data/path/index.ts';
import { vocabulary } from '../src/data/vocabulary.ts';
import { byTestId, check, until } from './android-device.mjs';
import { CUT_WORDS } from './cut-words.mjs';

/** In the page: time to draw, and the first element of a kind, waited for. */
const HELPERS = `
  const rest = ms => new Promise(resolve => setTimeout(resolve, ms));
  const all = selector => [...document.querySelectorAll(selector)];
  const first = async selector => {
    for (let i = 0; i < 1000; i++) {
      const found = document.querySelector(selector);
      if (found) return found;
      await rest(10);
    }
    throw new Error('not on the page: ' + selector);
  };
  /** Goes to a page and waits for its own title: a lesson's text comes in a file of its own. */
  const visit = async path => {
    if (location.pathname === path) return rest(50);
    const old = document.querySelector('h1');
    const was = old?.textContent;
    history.pushState(null, '', path);
    for (let i = 0; i < 200; i++) {
      await rest(50);
      const title = document.querySelector('h1');
      if (title && (title !== old || title.textContent !== was)) return rest(30);
    }
    throw new Error('did not open: ' + path);
  };
  const go = async path => { history.pushState(null, '', '/privacidade'); await rest(50); history.pushState(null, '', path); await rest(50); };
  /** Each tap of a finger is an event of its own, and React draws between two of them. */
  const tap = async element => {
    const box = element.getBoundingClientRect();
    element.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1, clientX: box.x + box.width / 2, clientY: box.y + box.height / 2 }));
    await rest(0);
  };
  /** A double tap of a finger: the second one lands on whatever is there by then. */
  const doubleTap = async element => {
    const box = element.getBoundingClientRect();
    // Not the middle: where one button becomes two, that is the gap between them.
    const [clientX, clientY] = [box.x + box.width * 0.75, box.y + box.height / 2];
    const at = target => target?.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1, clientX, clientY }));
    at(element);
    await rest(60);
    at(document.elementFromPoint(clientX, clientY));
    await rest(100);
  };
  /** A click of a script counts as a key's, and two of them at once as a key pressed twice: this lets the time go by. */
  const passTime = ms => {
    if (window.passed === undefined) {
      window.passed = 0;
      const now = performance.now.bind(performance);
      performance.now = () => now() + window.passed;
    }
    window.passed += ms;
  };
  const stored = key => JSON.parse(localStorage.getItem('koto:' + key) ?? 'null');
`;
const inPage = (page, body) => page(`(async () => { ${HELPERS} ${body} })()`);

/** The pages whose words were cut before, and every lesson: the next one to be cut is in a new lesson. */
const PAGES = ['/', '/trilha', '/simulados', '/kana', '/vocabulario', '/vocabulario/treinar', '/progresso', '/configuracoes'];
const LESSONS = PATH_LEVELS.flatMap(level => [`/trilha/${level.id}`, ...level.steps.map(step => `/trilha/${level.id}/${step.id}`)]);

/** Every word is the answer twice, so each short one also comes up two by two, where it has the least room. */
const QUESTIONS = 2 * vocabulary.length;

/** The words of the N2 list with the longest pieces in their meaning, all due today: the least room an answer gets.
 *  As many as the questions, so that each one is asked. */
const longest = ({ meaningPt }) => Math.max(...meaningPt.split(/[^\p{L}]+/u).map(word => word.length));
const N2 = JSON.parse(readFileSync(new URL('../src/data/open/jlpt/n2/words.json', import.meta.url), 'utf8'));
const DUE = Object.fromEntries(
  N2.filter(word => word.written.length <= 2)
    .sort((a, b) => longest(b) - longest(a))
    .slice(0, QUESTIONS)
    .map(word => [`w:n2:${word.id}`, { box: 1, due: '2020-01-01', seen: 1, lapses: 0 }]),
);

/** The drills whose answers are words, and how to get to the first question. */
const DRILLS = {
  word_selection: `await go('/vocabulario/treinar'); (await first('[data-testid="vocab-mode-word_selection"]')).click();`,
  translation_quiz: `await go('/vocabulario/treinar'); (await first('[data-testid="vocab-mode-translation_quiz"]')).click();`,
  review: `localStorage.setItem('koto:review_cards', ${JSON.stringify(JSON.stringify(DUE))}); await go('/vocabulario/jlpt/n2/estudar'); (await first('[data-testid="study-review"]')).click();`,
};
/** No word is cut on the pages, nor in the answers of the drills, before and after each one. */
export async function checkWords(page, where) {
  const cut = [];
  const routes = [...PAGES, ...LESSONS];
  // A few at a time: the page has a minute to answer.
  for (let i = 0; i < routes.length; i += 20) {
    cut.push(...await inPage(page, `
      const cut = [];
      for (const path of ${JSON.stringify(routes.slice(i, i + 20))}) {
        await visit(path);
        // Behind a dialog the page is hidden from the check, and it would pass without having been looked at.
        if (document.querySelector('[role="dialog"], [role="alertdialog"]')) cut.push(path + ' is behind a dialog');
        for (const word of ${CUT_WORDS}) cut.push(path + ' ' + word);
      }
      return cut;
    `));
  }
  check(`no word is cut in ${routes.length} pages ${where}`, cut.length === 0, cut.slice(0, 20).join(' | '));

  for (const [drill, open] of Object.entries(DRILLS)) {
    const { asked, wrong } = await inPage(page, `
      const cut = new Set();
      // The same questions in every run.
      const random = Math.random;
      let seed = 42;
      Math.random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
      ${open}
      let asked = 0;
      for (; asked < ${QUESTIONS}; asked++) {
        const options = '.pg-options .pg-option:not(:disabled)';
        await first(options);
        for (const word of ${CUT_WORDS}) cut.add(word);
        all(options)[asked % 4].click();
        const next = await first('.pg-answer-actions :is([data-testid$="-next-btn"], [data-testid="study-next"])');
        for (const word of ${CUT_WORDS}) cut.add(word + ' (answered)');
        passTime(1000);
        next.click();
        await rest(0);
      }
      Math.random = random;
      return { asked, wrong: [...cut] };
    `);
    check(`no word is cut in ${asked} questions of ${drill} ${where}`, wrong.length === 0, wrong.slice(0, 20).join(' | '));
  }
}

/** The first answer is the one that counts, however fast the next tap comes. */
export async function checkSecondTaps(page) {
  const choice = await inPage(page, `
    localStorage.setItem('koto:kana_train_mode', '"multiple_choice"');
    await go('/kana/treinar');
    await first('.pg-options .pg-option');
    const before = stored('kana_progress')?.attempts.length ?? 0;
    const [one, two] = all('.pg-options .pg-option');
    for (const option of [one, one, two]) await tap(option);
    document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'c', bubbles: true }));
    await rest(100);
    return { saved: stored('kana_progress').attempts.length - before, picked: all('.pg-option[aria-pressed="true"]').length, first: one.getAttribute('aria-pressed') };
  `);
  check('a question takes one answer, the first', choice.saved === 1 && choice.picked === 1 && choice.first === 'true', JSON.stringify(choice));

  // The button that goes on comes up under the finger that tapped for the answer.
  for (const [button, typed] of [['kana-skip-btn', ''], ['kana-submit-btn', 'zz']]) {
    const told = await inPage(page, `
      localStorage.setItem('koto:kana_train_mode', '"typing"');
      await go('/kana/treinar');
      const field = await first('[data-testid="kana-input"]');
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(field, '${typed}');
      field.dispatchEvent(new Event('input', { bubbles: true }));
      await rest(50);
      await tap(await first('[data-testid="${button}"]'));
      const next = await first('[data-testid="kana-next-btn"]');
      await tap(next);
      await rest(100);
      const stays = next.isConnected;
      await rest(400);
      await tap(next);
      await rest(100);
      const goesOn = !next.isConnected;
      await rest(400);
      return { stays, goesOn };
    `);
    check(`a double tap on ${button} does not pass over the answer, and a later tap goes on`, told.stays && told.goesOn, JSON.stringify(told));
  }

  for (const [board, open, log] of [
    ['kana-matching', `localStorage.setItem('koto:kana_train_mode', '"matching_pairs"'); await go('/kana/treinar');`, 'kana_progress'],
    ['kanji-matching', `localStorage.setItem('koto:kanji_train_mode', '"matching_pairs"'); await go('/kanji/treinar');`, 'kanji_progress'],
    ['matching', `await go('/vocabulario/treinar'); (await first('[data-testid="vocab-mode-matching_pairs"]')).click();`, 'vocab_progress'],
  ]) {
    const misses = await inPage(page, `
      ${open}
      const left = await first('[data-testid^="${board}-left-"]');
      const count = () => stored('${log}')?.attempts.length ?? 0;
      const before = count();
      await tap(left);
      const id = left.dataset.testid.split('left-')[1];
      const [wrong, other] = all('[data-testid^="${board}-right-"]').filter(tile => !tile.dataset.testid.endsWith('right-' + id));
      for (const tile of [wrong, wrong, other]) await tap(tile);
      await rest(100);
      return count() - before;
    `);
    check(`a wrong pair tapped twice is one mistake (${board})`, misses === 1, `(${misses})`);
  }

  const byKey = await inPage(page, `
    localStorage.setItem('koto:kana_train_mode', '"typing"');
    await go('/kana/treinar');
    (await first('[data-testid="kana-skip-btn"]')).click();
    const next = await first('[data-testid="kana-next-btn"]');
    next.click();
    await rest(100);
    return next.isConnected;
  `);
  check('Enter pressed twice on "I do not know" does not pass over the answer', byKey, `(${byKey})`);

  for (const [cards, open, log] of [
    ['kana-flashcard', `localStorage.setItem('koto:kana_train_mode', '"flashcards"'); await go('/kana/treinar');`, 'kana_progress'],
    ['kanji-flashcard', `localStorage.setItem('koto:kanji_train_mode', '"flashcards"'); await go('/kanji/treinar');`, 'kanji_progress'],
    ['flashcard', `await go('/vocabulario/treinar'); (await first('[data-testid="vocab-mode-flashcards"]')).click();`, 'vocab_progress'],
  ]) {
    const card = await inPage(page, `
      ${open}
      const count = () => stored('${log}')?.attempts.length ?? 0;
      const shows = id => document.querySelector('[data-testid="${cards}-' + id + '-btn"]') !== null;
      await first('[data-testid="${cards}-reveal-btn"]');
      await rest(500);
      const before = count();
      await doubleTap(await first('[data-testid="${cards}-reveal-btn"]'));
      const revealed = { saved: count() - before, asks: shows('correct') };
      if (!revealed.asks) return revealed;
      await rest(500);
      await doubleTap(await first('[data-testid="${cards}-correct-btn"]'));
      await rest(500);
      const next = document.querySelector('[data-testid="${cards}-next-btn"]');
      if (next) await doubleTap(next);
      await rest(500);
      return { ...revealed, graded: count() - before, hidden: shows('reveal') };
    `);
    check(`a double tap on a card neither grades it nor shows the next one (${cards})`, card.saved === 0 && card.asks && card.graded === 1 && card.hidden, JSON.stringify(card));
  }

  const exam = await inPage(page, `
    await go('/simulados/jlpt-n5-mini');
    (await first('[data-testid="exam-start-practice"]')).click();
    const option = await first('[data-testid="exam-option-0"]');
    const asked = () => document.querySelector('.pg-statement')?.textContent;
    const one = asked();
    await rest(500);
    await tap(option);
    await rest(500);
    await doubleTap(await first('[data-testid="exam-next"]'));
    const two = asked();
    await rest(500);
    const back = document.querySelector('[data-testid="exam-previous"]');
    if (back) await tap(back);
    await rest(100);
    return { moved: two !== one, back: asked() === one };
  `);
  check('a double tap on "next" of a mock exam goes on by one question', exam.moved && exam.back, JSON.stringify(exam));

  const placement = await inPage(page, `
    await go('/trilha/nivelamento');
    const start = await first('[data-testid="placement-start"]');
    const number = () => document.querySelector('.pg-aside .k-sheet, .pg-aside')?.textContent.match(/\\d+/)?.[0];
    start.click();
    (await first('[data-testid="placement-option-0"]')).click();
    await rest(500);
    const kana = document.querySelector('.nb-ask-sheet .sr-only').textContent;
    const at = number();
    for (const id of ['option-0', 'option-0', 'dont-know']) await tap(document.querySelector('[data-testid="placement-' + id + '"]'));
    await rest(100);
    return { from: at, to: number(), moved: kana !== document.querySelector('.nb-ask-sheet .sr-only').textContent };
  `);
  check('a double tap in the placement test answers one question', placement.from === '1' && placement.to === '2' && placement.moved, JSON.stringify(placement));

  // The end of a block takes the bar away, and the tabs come up in its place.
  const ended = await inPage(page, `
    await go('/trilha/nivelamento');
    (await first('[data-testid="placement-start"]')).click();
    const asked = () => document.querySelector('[data-testid="placement-dont-know"]');
    await first('[data-testid="placement-dont-know"]');
    for (let i = 0; i < 30 && asked(); i++) {
      await rest(500);
      await doubleTap(asked());
    }
    return { path: location.pathname, result: document.querySelector('[data-testid="placement-result"]') !== null };
  `);
  check('a double tap at the end of a block of the placement test keeps its result', ended.path === '/trilha/nivelamento' && ended.result, JSON.stringify(ended));
  await page(`localStorage.setItem('koto:kana_train_mode', '"typing"'); history.pushState(null, '', '/')`);
  await until('the home again', () => page(`${byTestId('placement-start')} === null`));
}
