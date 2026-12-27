// Takes the pictures of the app for its Play listing, on a running emulator with the debug APK. By hand, with one
// device attached, or from the Actions tab ("Android", with `store_shots`):
//
//   node scripts/android-store-shots.mjs <apk> <folder>
//
// Every picture is the app itself, with no network, so no ad can be in one. The study in them is made up: a week of
// kana, enough for no screen to be empty. store/README.md says how they become the listing's images.
// ⚠️ It clears the test app's data on the device first, and changes the size of its screen.

import { mkdirSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';
import { allKana } from '../src/data/kana.ts';
import { PACKAGE, adb, byTestId, check, click, consoleMessages, goOffline, install, open, screenshot, until } from './android-device.mjs';

const [apk, outDir] = process.argv.slice(2);
if (!apk || !outDir) throw new Error('usage: node scripts/android-store-shots.mjs <apk> <outDir>');
mkdirSync(outDir, { recursive: true });
const shell = (...args) => adb('shell', ...args);

/** Seven days up to today of the first three rows of hiragana, and a first exam. */
const seed = (language, theme) => `(() => {
  const save = (key, value) => localStorage.setItem('koto:' + key, JSON.stringify(value));
  const day = ago => { const d = new Date(); d.setDate(d.getDate() - ago); return d; };
  const ids = ['a','i','u','e','o','ka','ki','ku','ke','ko','sa','shi','su','se','so'];
  const attempts = [];
  for (let ago = 6; ago >= 0; ago--) for (const [n, id] of ids.entries()) {
    if (n >= (7 - ago) * 5 && n > 4) continue;
    attempts.push({ kanaId: 'h-' + id, correct: (n + ago) % 9 !== 4 || ago < 3, timestamp: day(ago).toISOString(), mode: 'multiple_choice', group: 'basic' });
    if (ago === 0) for (let i = 0; i < 2; i++) attempts.push({ kanaId: 'h-' + id, correct: true, timestamp: day(0).toISOString(), mode: 'typing', group: 'basic' });
  }
  localStorage.clear();
  save('app_settings', { theme: '${theme}', language: '${language}', adsAgeAsked: true, adsAgeGroup: 'adult' });
  save('kana_progress', { attempts });
  save('path_progress', { 'como-se-escreve': { bestScore: 100, completedAt: day(6).toISOString() } });
  save('kana_train_mode', 'multiple_choice');
  return attempts.length;
})()`;

const activity = install(apk);
shell('pm', 'clear', PACKAGE);
shell('wm', 'size', '1080x2160');
shell('wm', 'density', '420');
// Android's demo mode: a clean status bar.
shell('settings', 'put', 'global', 'sysui_demo_allowed', '1');
const demo = (...extras) => shell('am', 'broadcast', '-a', 'com.android.systemui.demo', ...extras.flatMap(([key, value]) => ['-e', key, value]));
demo(['command', 'enter']);
demo(['command', 'clock'], ['hhmm', '0941']);
demo(['command', 'battery'], ['level', '100'], ['plugged', 'false']);
demo(['command', 'notifications'], ['visible', 'false']);
demo(['command', 'network'], ['airplane', 'hide']);
await goOffline();
demo(['command', 'network'], ['airplane', 'hide']);

const page = await open(activity);
await until('the app to give up on ads for this run', () => consoleMessages.some(text => text.includes('ads stay off this run')), 120);

const goTo = async route => {
  await page(`history.pushState(null, '', ${JSON.stringify(route)}); scrollTo(0, 0)`);
  await sleep(1500);
};
/** Puts the top of an element right under the bar. */
const lift = (selector, gap = 90) => page(`(() => { const e = document.querySelector(${JSON.stringify(selector)}); scrollTo(0, e.getBoundingClientRect().top + scrollY - ${gap}); })()`);

const SHOTS = {
  path: () => goTo('/trilha'),
  write: async () => {
    await goTo('/kana/aprender');
    await click(page, 'kana-learn-card-h-ki');
    await until('the board', () => page(`document.querySelector('[role="dialog"] .nb-tray') !== null`));
  },
  quiz: async () => {
    await goTo('/kana/treinar');
    await until('a question', () => page(`document.querySelector('[data-testid^="kana-mc-option-"]') !== null`));
    // One of the kana of the made-up week, answered right.
    for (;;) {
      const asked = await page(`${byTestId('kana-mc-character-display')}.innerText`);
      const kana = allKana.find(item => item.script === 'hiragana' && item.group === 'basic' && asked.trim().startsWith(item.character) && !/[ゃゅょ]/.test(asked));
      if (kana) {
        await click(page, `kana-mc-option-${kana.romaji}`);
        break;
      }
      await goTo('/progresso');
      await goTo('/kana/treinar');
    }
    await sleep(900);
    check('the answer is right', await page(`document.querySelector('[data-testid="kana-mc-next-btn"]') !== null`));
  },
  lesson: async () => {
    await goTo('/trilha/nivel-1/kore-sore-are');
    await until('the lesson', () => page(`${byTestId('lesson-example-listen')} !== null`));
    await lift('.k-lesson-main', 80);
  },
  exam: async () => {
    await goTo('/simulados/jlpt-n5-mini');
    await click(page, 'exam-start-practice');
    await click(page, 'exam-option-1');
    await sleep(800);
  },
  words: async () => {
    await goTo('/vocabulario/jlpt/n5');
    await sleep(1500);
    await lift('.k-notebook', 90);
  },
  home: async () => {
    await goTo('/');
    await lift('.hm-week', 120);
  },
};
/** The lessons of the path are in Portuguese only (decision D11), so the English listing does not show them. */
const LISTINGS = [
  { locale: 'pt-BR', shots: ['path', 'write', 'quiz', 'lesson', 'exam', 'words'], last: 'home' },
  { locale: 'en', shots: ['write', 'quiz', 'exam', 'words'], last: 'home' },
];

for (const { locale, shots, last } of LISTINGS) {
  for (const [n, name] of [...shots, last].entries()) {
    const theme = name === last ? 'dark' : 'light';
    await page(seed(locale, theme));
    await page(`setTimeout(() => location.assign('/'), 50); true`);
    await sleep(2500);
    await until('the app again', () => page(`document.querySelector('nav') !== null`));
    await SHOTS[name]();
    await sleep(1500);
    check(`${locale}: ${name} has no ad`, await page('document.documentElement.dataset.adBand === undefined'));
    screenshot(outDir, `${locale}-${n + 1}-${name}`);
    // Out of the drill inside the app: a new load in the middle of one asks first.
    await goTo('/progresso');
  }
}

shell('am', 'broadcast', '-a', 'com.android.systemui.demo', '-e', 'command', 'exit');
shell('wm', 'size', 'reset');
shell('wm', 'density', 'reset');
process.exit(0);
