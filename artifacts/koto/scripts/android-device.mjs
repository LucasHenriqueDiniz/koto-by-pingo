// What the device checks share (android-smoke.mjs, android-reminder.mjs): adb, and the app's page
// read through the WebView's DevTools socket, which only a debug build opens.

import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import config from '../capacitor.config.ts';

/** The test build: android/app/build.gradle adds the suffix to debug builds. */
export const PACKAGE = `${config.appId}.debug`;
const DEVTOOLS_PORT = 9222;
/** An open confirm() stops the page, and with it every answer. */
const ANSWER_MS = 60_000;

export const adb = (...args) => execFileSync('adb', args, { encoding: 'utf8', maxBuffer: 2 ** 26 });

/** Every console.error the page logged, across every opening of the app. */
export const consoleErrors = [];
/** Everything the page logged, as "<type>: <text>", across every opening of the app. */
export const consoleMessages = [];

export function screenshot(outDir, name) {
  writeFileSync(path.join(outDir, `${name}.png`), execFileSync('adb', ['exec-out', 'screencap', '-p'], { maxBuffer: 2 ** 26 }));
}

/** Polls until the probe returns something truthy. A probe that throws counts as "not yet". */
export async function until(what, probe, seconds = 60) {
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

export function check(what, ok, detail = '') {
  if (!ok) throw new Error(`FAILED: ${what} ${detail}`);
  console.log(`ok  ${what} ${detail}`);
}

/** Asks a name server for Google's consent host, as the app would: true when the device got an address. */
function resolvesNames() {
  let answer;
  try {
    answer = adb('shell', 'ping -c 1 -W 1 fundingchoicesmessages.google.com 2>&1; true');
  } catch {
    return false;
  }
  return answer.startsWith('PING ');
}

const airplaneMode = state => adb('shell', 'cmd', 'connectivity', 'airplane-mode', state);

export async function goOnline() {
  airplaneMode('disable');
  await until('the device to be online', resolvesNames, 120);
}

/**
 * Takes the network away, and returns only once it is gone. "Active default network: none" does not
 * say so: a device that has just started prints it before its first connection, and goes on to connect
 * for some seconds with airplane mode already on. So the network has to be there first, and then stay
 * away for a while.
 */
export async function goOffline() {
  await goOnline();
  airplaneMode('enable');
  let misses = 0;
  await until('the device to go offline', () => {
    misses = resolvesNames() ? 0 : misses + 1;
    return misses >= 8;
  }, 90);
}

/** Installs the APK and returns its launcher entry, as "<package>/<activity class>". */
export function install(apk) {
  adb('install', '-r', apk);
  const activity = adb('shell', 'cmd', 'package', 'resolve-activity', '--brief', '-c', 'android.intent.category.LAUNCHER', PACKAGE).trim().split('\n').pop().trim();
  if (!activity.startsWith(`${PACKAGE}/`)) throw new Error(`no launcher activity for ${PACKAGE}: ${activity}`);
  return activity;
}

/**
 * Connects to the page of the running app and returns a function that evaluates an expression in
 * it, as if the user had touched the screen: Chromium may skip a page opened without a touch when
 * going back.
 */
export async function attach() {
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
    if (message.method === 'Runtime.consoleAPICalled') {
      const text = message.params.args.map(arg => arg.value ?? arg.description).join(' ');
      consoleMessages.push(`${message.params.type}: ${text}`);
      if (message.params.type === 'error') consoleErrors.push(text);
    }
    pending.get(message.id)?.(message);
    pending.delete(message.id);
  };
  // Once the app's process ends, a question to its page would wait for ever.
  socket.onclose = () => {
    for (const settle of pending.values()) settle({ error: { message: 'the DevTools socket closed' } });
    pending.clear();
  };
  // Also replays what the page logged before the socket opened.
  socket.send(JSON.stringify({ id: 0, method: 'Runtime.enable' }));
  let id = 0;
  const page = expression =>
    new Promise((resolve, reject) => {
      // A closed socket drops what is sent to it without a word: say so, with the crash that may have closed it.
      if (socket.readyState !== WebSocket.OPEN) {
        reject(new Error(`the DevTools socket is closed; the app's crash log: ${adb('logcat', '-b', 'crash', '-d', '-t', '40') || 'empty'}`));
        return;
      }
      id += 1;
      const timer = setTimeout(() => reject(new Error(`no answer from the page (is a question open over it?): ${expression.slice(0, 120)}`)), ANSWER_MS);
      pending.set(id, ({ result, error }) => {
        clearTimeout(timer);
        if (error || result.exceptionDetails) reject(new Error(JSON.stringify(error ?? result.exceptionDetails)));
        else resolve(result.result.value);
      });
      socket.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true, userGesture: true } }));
    });
  await until('the app to render', () => page(`document.querySelector('nav') !== null`));
  return page;
}

/** Starts the app from its launcher entry and connects to its page. */
export async function open(activity) {
  adb('shell', 'am', 'start', '-W', '-n', activity);
  return attach();
}

export const byTestId = id => `document.querySelector('[data-testid="${id}"]')`;

export async function click(page, id) {
  await until(`"${id}" on screen`, () => page(`${byTestId(id)} !== null`));
  await page(`${byTestId(id)}.click()`);
}

/** The activity in front, as Android names it. */
export const onTop = () => adb('shell', 'dumpsys', 'activity', 'activities').match(/topResumedActivity.*/)?.[0] ?? '';
