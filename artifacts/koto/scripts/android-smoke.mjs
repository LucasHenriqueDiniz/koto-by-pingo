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

const [apk, outDir] = process.argv.slice(2);
if (!apk || !outDir) throw new Error('usage: node scripts/android-smoke.mjs <apk> <outDir>');
mkdirSync(outDir, { recursive: true });

const screenshot = name => shoot(outDir, name);
const open = () => openApp(activity);

const attempts = page => page(`(JSON.parse(localStorage.getItem('koto:kana_progress'))?.attempts ?? []).length`);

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
await sleep(2000);
screenshot('1-home');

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
screenshot('5-lesson');

process.exit(0);
