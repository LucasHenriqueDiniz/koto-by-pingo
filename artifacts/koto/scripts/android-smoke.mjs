// Checks the debug APK on a running emulator or phone, with no network: the device checks of
// slice 3 of plan play-app. The Android workflow runs it; by hand, with one device attached:
//
//   node scripts/android-smoke.mjs <apk> <folder for the screenshots>
//
// It reads the page through the WebView's DevTools socket, which only a debug build opens.
// ⚠️ It clears the test app's data on the device first.

import { mkdirSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';
import { PACKAGE, adb, byTestId, check, click, consoleErrors, consoleMessages, goOffline, install, onTop, open as openApp, screenshot as shoot, until } from './android-device.mjs';
import { checkSecondTaps, checkWords } from './drill-checks.mjs';
import { PLACEMENT_QUESTION, placementAnswers, rightOption } from './placement-answers.mjs';

const [apk, outDir] = process.argv.slice(2);
if (!apk || !outDir) throw new Error('usage: node scripts/android-smoke.mjs <apk> <outDir>');
mkdirSync(outDir, { recursive: true });

const screenshot = name => shoot(outDir, name);
const open = () => openApp(activity);

const attempts = page => page(`(JSON.parse(localStorage.getItem('koto:kana_progress'))?.attempts ?? []).length`);

const isKeyboardOpen = () => /mInputShown=true/.test(adb('shell', 'dumpsys', 'input_method'));

/** What is on the screen, as a screen reader sees it. Android sometimes kills the dump on a busy emulator (exit code 137): it looks again then. */
const screenXml = () => until('a look at the screen', () => {
  adb('shell', 'uiautomator', 'dump', '/data/local/tmp/ui.xml');
  return adb('exec-out', 'cat', '/data/local/tmp/ui.xml');
}, 30);

/** A finger on it, where `click` is only the page's own event. */
async function tap(id) {
  const [, left, top] = (await screenXml()).match(/class="android\.webkit\.WebView"[^>]*bounds="\[(\d+),(\d+)\]/).map(Number);
  const [x, y] = await page(`(() => { const box = ${byTestId(id)}.getBoundingClientRect(); return [box.x + box.width / 2, box.y + box.height / 2].map(n => Math.round(n * devicePixelRatio)); })()`);
  adb('shell', 'input', 'tap', String(left + x), String(top + y));
}

const activity = install(apk);
adb('shell', 'pm', 'clear', PACKAGE);
await goOffline();

let page = await open();
check('a cold start with no network opens the study home', (await page('location.pathname')) === '/', await page('navigator.userAgent'));
// Not navigator.onLine: without the ACCESS_NETWORK_STATE permission a WebView always says it is online.
check('the app cannot reach the network', await page(`fetch('https://cdn.jsdelivr.net/', { mode: 'no-cors' }).then(() => false, () => true)`));
// Google's consent form opens over any screen once its answer arrives, and then it takes the back
// button. With no network the app gives up on it, and says so: from here on it cannot open.
await until('the app to give up on ads for this run', () => consoleMessages.some(text => text.includes('ads stay off this run')), 120);
check('with no network the app runs without ads, and no consent form is on its way', true);
check('nothing links to the sign-in', (await page(`document.querySelectorAll('a[href="/entrar"]').length`)) === 0);
for (const font of ['Zen Kaku Gothic New', 'Klee Kana', 'Klee One', 'Material Symbols Outlined']) {
  const faces = await page(`document.fonts.load("24px '${font}'", 'あa字').then(faces => faces.filter(f => f.status === 'loaded').length)`);
  check(`the font "${font}" is in the app`, faces > 0);
}
// The first question of a new install. The back button closes it, and neither leaves the app nor brings it back later.
await until('the question about the level', () => page(`${byTestId('level-question')} !== null`));
await sleep(1000);
screenshot('0-level-question');
adb('shell', 'input', 'keyevent', 'BACK');
await until('the back button to close the question', () => page(`${byTestId('level-question')} === null`));
check('the back button closes the first question and stays on the home', onTop().includes(PACKAGE) && (await page('location.pathname')) === '/');
await sleep(1000);
screenshot('1-home');
// The WebView writes to the disk a few seconds later.
await sleep(6000);
adb('shell', 'am', 'force-stop', PACKAGE);
page = await open();
await sleep(3000);
check('the first question is asked once', await page(`${byTestId('level-question')} === null`));

await click(page, 'quick-multiple_choice');
await until('the answer options', () => page(`document.querySelector('[data-testid^="kana-mc-option-"]') !== null`));
await page(`document.querySelector('[data-testid^="kana-mc-option-"]').click()`);
await until('the attempt to be saved', async () => (await attempts(page)) === 1);
screenshot('2-kana-question');

adb('shell', 'input', 'keyevent', 'BACK');
await until('the back button to return to the home', async () => (await page('location.pathname')) === '/');
check('the back button returns to the home', true);
adb('shell', 'input', 'keyevent', 'BACK');
await until('the back button to leave the app', () => !onTop().includes(PACKAGE));
check('on the first screen, the back button leaves the app', true);

await sleep(3000);
page = await open();
await sleep(2000);
const safeAreaErrors = consoleErrors.filter(text => text.includes('safe area'));
check('the app comes back to the front with no safe-area error', safeAreaErrors.length === 0, safeAreaErrors.join(' | '));

await sleep(1000);
adb('shell', 'am', 'force-stop', PACKAGE);
page = await open();
check('the attempt is there after the app is killed', (await attempts(page)) === 1);

await sleep(3000);
adb('install', '-r', apk);
page = await open();
check('the attempt is there after an update is installed', (await attempts(page)) === 1);

await click(page, 'bottom-nav-progresso');
await sleep(1500);
screenshot('3-progress');

await click(page, 'bottom-nav-início');
await click(page, 'quick-listening');
await click(page, 'kana-listening-play-btn');
await until('the speech to end', () => page(`${byTestId('kana-listening-play-btn')}.disabled === false`));
const noVoice = await page(`${byTestId('kana-listening-no-voice')}?.textContent ?? null`);
check('the listening mode speaks, or says why not', true, noVoice === null ? '(it spoke)' : `(it said: ${noVoice})`);
await sleep(500);
screenshot('4-listening');

// The way to what the site has in its footer. Out of the drill first: the app asks before leaving one by a link.
adb('shell', 'input', 'keyevent', 'BACK');
await until('the back button to leave the drill', async () => (await page('location.pathname')) === '/');
await click(page, 'mobile-link-configurações');
await page(`${byTestId('settings-about')}.scrollIntoView({ block: 'center' })`);
await sleep(1000);
screenshot('5-settings-about');
await click(page, 'settings-link-privacy');
await until('the app\'s own privacy page', () => page(`document.querySelector('h1') !== null && document.body.innerText.includes('AdMob') && !document.body.innerText.includes('AdSense')`));
check('no website footer', await page(`document.querySelector('footer') === null`));
await page('scrollTo(0, 0)');
await sleep(1000);
screenshot('6-privacy');

// A kanji to write, whose strokes come with the app; and the back button closes it, without leaving the page.
await page(`history.pushState(null, '', '/kanji/aprender')`);
await until('the kanji table', () => page(`document.querySelector('[data-testid^="kanji-learn-card-"]') !== null`));
await page(`document.querySelector('[data-testid^="kanji-learn-card-"]').click()`);
await until('the strokes of a kanji with no network', () => page(`document.querySelector('[role="dialog"] .nb-tray button:last-child')?.disabled === false`));
await sleep(1000);
screenshot('7-kanji-offline');
adb('shell', 'input', 'keyevent', 'BACK');
await until('the back button to close the dialog', () => page(`document.querySelector('[role="dialog"]') === null`));
check('the back button closes a dialog and stays on the page', (await page('location.pathname')) === '/kanji/aprender');

// With the keyboard open, the kana asked, the field and the button that checks it are all on what is left of the screen.
adb('shell', 'settings', 'put', 'secure', 'show_ime_with_hard_keyboard', '1');
await page(`localStorage.setItem('koto:kana_train_mode', '"typing"'); history.pushState(null, '', '/kana/treinar')`);
await until('the field to type in', () => page(`${byTestId('kana-input')} !== null`));
await sleep(1500);
if (!isKeyboardOpen()) await tap('kana-input');
await until('the keyboard', isKeyboardOpen, 20);
await sleep(1500);
screenshot('8-keyboard');
const room = await page(`JSON.stringify({ height: innerHeight, bar: ${byTestId('session-bar')}.getBoundingClientRect().bottom, boxes: ['kana-character-display', 'kana-input', 'kana-submit-btn'].map(id => document.querySelector('[data-testid="' + id + '"]').getBoundingClientRect()).map(({ top, bottom }) => [top, bottom]) })`);
const { height, bar, boxes: [asked, typed, checks] } = JSON.parse(room);
check('with the keyboard open, the kana, the field and the button are on the screen', [asked, typed].every(([top, bottom]) => top >= bar && bottom <= checks[0]) && checks[1] <= height, room);
adb('shell', 'input', 'text', 'zz');
await tap('kana-submit-btn');
await until('the answer to a real tap on the button, over the keyboard', () => page(`${byTestId('kana-next-btn')} !== null`), 10);
check('the button over the keyboard takes the first tap', true);
// "I don't know" shows the answer before the next kana.
await click(page, 'kana-next-btn');
await until('the next kana', () => page(`${byTestId('kana-skip-btn')} !== null`));
// Two clicks of a script at once would count as one key pressed twice.
await sleep(450);
await click(page, 'kana-skip-btn');
await until('the way on after "I do not know"', () => page(`${byTestId('kana-next-btn')} !== null`), 10);
await sleep(1000);
screenshot('8-dont-know');
const told = await page(`${byTestId('answer-bar')}.textContent`);
check('"I do not know" shows the answer', /reads “[a-z]+”/.test(told), told);
if (isKeyboardOpen()) adb('shell', 'input', 'keyevent', 'BACK');
await until('the keyboard to close', () => !isKeyboardOpen(), 20);

// The question before leaving a drill has Android's own words, in the phone's language (MainActivity.java).
adb('shell', 'cmd', 'locale', 'set-app-locales', PACKAGE, '--locales', 'pt-BR');
await sleep(2000);
// Android restarts the app for it.
page = await open();
await page(`setTimeout(() => { window.answered = confirm('leave?'); }, 0); true`);
await sleep(2000);
screenshot('9-confirm');
check('its buttons are in the language of the phone', /text="cancelar"/i.test(await screenXml()));
adb('shell', 'input', 'keyevent', 'BACK');
await until('the question to be answered', () => page('window.answered === false'));
check('backing out of a question answers no', true);

// A lesson with a table wider than the phone, and an example to listen to.
await page(`history.pushState(null, '', '/trilha/nivel-1/kore-sore-are')`);
await until('the lesson', () => page(`${byTestId('lesson-example-listen')} !== null`));
await sleep(1500);
check('the lesson does not scroll sideways', await page('document.documentElement.scrollWidth <= document.documentElement.clientWidth'));
await page(`${byTestId('lesson-example-listen')}.scrollIntoView({ block: 'center' })`);
await click(page, 'lesson-example-listen');
// The open toast (components/ui/toast.tsx).
const hint = () => page(`document.querySelector('li[data-state="open"]')?.textContent ?? null`);
if (noVoice === null) {
  await sleep(3000);
  check('a lesson example speaks, or says why not', (await hint()) === null, '(it spoke)');
} else {
  const said = await until('the no-voice hint', hint, 15);
  check('a lesson example speaks, or says why not', true, `(it said: ${said})`);
}
screenshot('10-lesson');

await checkSecondTaps(page);

// The placement test on a small phone, 360x740: its button is on the first screen, and every question opens at its top,
// wherever the page before it was scrolled to.
try {
  adb('shell', 'wm', 'size', '1080x2220');
  adb('shell', 'wm', 'density', '480');
  await sleep(2000);
  page = await open();
  await page(`history.pushState(null, '', '/trilha/nivelamento')`);
  await until('the placement test', () => page(`${byTestId('placement-start')} !== null`));
  await page('scrollTo(0, 0)');
  await sleep(1500);
  screenshot('11-placement');
  const start = JSON.parse(await page(`JSON.stringify({ width: innerWidth, bottom: ${byTestId('placement-start')}.getBoundingClientRect().bottom, bar: document.querySelector('.pg-tabbar').getBoundingClientRect().top })`));
  check('the button that starts the placement test is on the first screen of a small phone', start.width === 360 && start.bottom <= start.bar, JSON.stringify(start));
  /** Scrolls down, taps, and says where the question that comes up is. */
  const questionAfter = async id => {
    await page('scrollTo(0, 300)');
    await sleep(300);
    const from = await page('scrollY');
    await click(page, id);
    await sleep(1000);
    return { from, ...JSON.parse(await page(`JSON.stringify({ top: document.querySelector('.nb-ask-sheet').getBoundingClientRect().top, bottom: document.querySelector('.nb-ask-sheet').getBoundingClientRect().bottom, bar: ${byTestId('session-bar')}.getBoundingClientRect().bottom, height: innerHeight })`)) };
  };
  for (const [what, id] of [['first', 'placement-start'], ['second', 'placement-dont-know']]) {
    const asked = await questionAfter(id);
    screenshot(`12-placement-${what}`);
    check(`the kana of the ${what} question is on the screen`, asked.from > 0 && asked.top >= asked.bar && asked.bottom <= asked.height, JSON.stringify(asked));
  }

  // The whole test, answered right: one question at a time on the page, each at its top. From a clean start.
  await page(`history.pushState(null, '', '/trilha')`);
  await until('the path', () => page(`${byTestId('placement-dont-know')} === null`));
  await page(`history.pushState(null, '', '/trilha/nivelamento')`);
  await until('the placement test', () => page(`${byTestId('placement-start')} !== null`));
  await click(page, 'placement-start');
  const answers = placementAnswers('pt-BR');
  let asked = 0;
  /** Questions with every option over the bar, with no scrolling. */
  let whole = 0;
  let blocks = 1;
  for (;;) {
    // A tap in the first moments of a question is taken for the second one of a double tap (src/utils/taps.ts).
    await sleep(450);
    if (await page(`${byTestId('placement-result')} !== null`)) break;
    if (await page(`${byTestId('placement-continue')} !== null`)) {
      blocks += 1;
      await click(page, 'placement-continue');
      continue;
    }
    const question = await until('a question', async () => JSON.parse(await page(`JSON.stringify(${PLACEMENT_QUESTION})`)));
    const pick = rightOption(answers, question);
    if (question.questions !== 1 || question.options.length > 4 || !question.inView || question.whole < 1 || pick < 0) {
      screenshot('failure-placement');
      check(`question ${asked + 1} of the placement test, in block ${blocks}, is alone and on the screen`, false, JSON.stringify(question));
    }
    asked += 1;
    if (question.whole === question.options.length) whole += 1;
    if (asked > 70) throw new Error('the placement test does not move on');
    if (blocks === 2 && asked === 12) screenshot('13-placement-block-2');
    await page(`scrollTo(0, 200); ${byTestId(`placement-option-${pick}`)}.click()`);
  }
  check('the whole placement test asks one question at a time, each on the screen', blocks === 7 && asked > 40, `(${asked} questions in ${blocks} blocks)`);
  // Two in three as measured; one in three before the head and the options got closer.
  check('on a small phone most questions show all their options at once', whole / asked > 0.5, `(${whole} of ${asked})`);

  // Only a browser breaks lines. The two computer widths are where the answers had the least room: with the column beside
  // them, and two by two next to the square.
  await checkWords(page, 'at 360px');
  for (const width of [1100, 1280]) {
    adb('shell', 'wm', 'size', `${width}x1600`);
    adb('shell', 'wm', 'density', '160');
    await until(`a screen ${width}px wide`, () => page(`innerWidth === ${width}`));
    await checkWords(page, `at ${width}px`);
  }
} finally {
  adb('shell', 'wm', 'size', 'reset');
  adb('shell', 'wm', 'density', 'reset');
}

process.exit(0);
