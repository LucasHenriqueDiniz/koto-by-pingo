// Checks the debug APK on a running emulator or phone, with no network: the device checks of
// slice 3 of plan play-app. The Android workflow runs it; by hand, with one device attached:
//
//   node scripts/android-smoke.mjs <apk> <folder for the screenshots>
//
// It reads the page through the WebView's DevTools socket, which only a debug build opens.
// ⚠️ It clears the test app's data on the device first.

import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import config from '../capacitor.config.ts';

const [apk, outDir] = process.argv.slice(2);
if (!apk || !outDir) throw new Error('usage: node scripts/android-smoke.mjs <apk> <outDir>');
mkdirSync(outDir, { recursive: true });

const PACKAGE = `${config.appId}.debug`;
const DEVTOOLS_PORT = 9222;

const adb = (...args) => execFileSync('adb', args, { encoding: 'utf8' });

/** Every console.error the page logged, across every opening of the app. */
const consoleErrors = [];

function screenshot(name) {
  writeFileSync(path.join(outDir, `${name}.png`), execFileSync('adb', ['exec-out', 'screencap', '-p'], { maxBuffer: 2 ** 26 }));
}

/** Polls until the probe returns something truthy. A probe that throws counts as "not yet". */
async function until(what, probe, seconds = 60) {
  const deadline = Date.now() + seconds * 1000;
  let last;
  while (Date.now() < deadline) {
    try {
      last = await probe();
      if (last) return last;
    } catch (error) {
      last = error;
    }
    await sleep(500);
  }
  throw new Error(`timed out waiting for ${what}; last: ${last}`);
}

function check(what, ok, detail = '') {
  if (!ok) throw new Error(`FAILED: ${what} ${detail}`);
  console.log(`ok  ${what} ${detail}`);
}

/**
 * Starts the app and returns a function that evaluates an expression in its page, as if the user
 * had touched the screen: Chromium may skip a page opened without a touch when going back.
 */
async function open() {
  adb('shell', 'am', 'start', '-W', '-n', activity);
  const pid = await until('the app process', () => adb('shell', 'pidof', PACKAGE).trim());
  adb('forward', `tcp:${DEVTOOLS_PORT}`, `localabstract:webview_devtools_remote_${pid}`);
  const target = await until('the WebView', async () => {
    const targets = await (await fetch(`http://127.0.0.1:${DEVTOOLS_PORT}/json`)).json();
    return targets.find(t => t.type === 'page');
  });

  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.onopen = resolve;
    socket.onerror = () => reject(new Error('could not open the DevTools socket'));
  });
  const pending = new Map();
  socket.onmessage = event => {
    const message = JSON.parse(event.data);
    if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') {
      consoleErrors.push(message.params.args.map(arg => arg.value ?? arg.description).join(' '));
    }
    pending.get(message.id)?.(message);
    pending.delete(message.id);
  };
  // Also replays what the page logged before the socket opened.
  socket.send(JSON.stringify({ id: 0, method: 'Runtime.enable' }));
  let id = 0;
  const page = expression =>
    new Promise((resolve, reject) => {
      id += 1;
      pending.set(id, ({ result, error }) => {
        if (error || result.exceptionDetails) reject(new Error(JSON.stringify(error ?? result.exceptionDetails)));
        else resolve(result.result.value);
      });
      socket.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true, userGesture: true } }));
    });
  await until('the app to render', () => page(`document.querySelector('nav') !== null`));
  return page;
}

const byTestId = id => `document.querySelector('[data-testid="${id}"]')`;
const click = async (page, id) => {
  await until(`"${id}" on screen`, () => page(`${byTestId(id)} !== null`));
  await page(`${byTestId(id)}.click()`);
};
const attempts = page => page(`(JSON.parse(localStorage.getItem('koto:kana_progress'))?.attempts ?? []).length`);
const onTop = () => adb('shell', 'dumpsys', 'activity', 'activities').match(/topResumedActivity.*/)?.[0] ?? '';

adb('install', '-r', apk);
// The launcher's entry, as "<package>/<activity class>", so the class's own package is not repeated here.
const activity = adb('shell', 'cmd', 'package', 'resolve-activity', '--brief', '-c', 'android.intent.category.LAUNCHER', PACKAGE).trim().split('\n').pop().trim();
if (!activity.startsWith(`${PACKAGE}/`)) throw new Error(`no launcher activity for ${PACKAGE}: ${activity}`);
adb('shell', 'pm', 'clear', PACKAGE);
adb('shell', 'cmd', 'connectivity', 'airplane-mode', 'enable');
await until('the device to go offline', () => adb('shell', 'dumpsys', 'connectivity').includes('Active default network: none'));

let page = await open();
check('a cold start with no network opens the study home', (await page('location.pathname')) === '/', await page('navigator.userAgent'));
// Not navigator.onLine: without the ACCESS_NETWORK_STATE permission a WebView always says it is online.
check('the app cannot reach the network', await page(`fetch('https://cdn.jsdelivr.net/', { mode: 'no-cors' }).then(() => false, () => true)`));
check('nothing links to the sign-in', (await page(`document.querySelectorAll('a[href="/entrar"]').length`)) === 0);
for (const font of ['Nunito', 'Noto Sans JP', 'Material Symbols Outlined']) {
  const faces = await page(`document.fonts.load("24px '${font}'", 'あa').then(faces => faces.filter(f => f.status === 'loaded').length)`);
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
