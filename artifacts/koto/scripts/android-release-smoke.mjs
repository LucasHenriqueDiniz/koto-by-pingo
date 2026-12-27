// Opens a release APK, made from the bundle for Play, on a running emulator: it has to draw its home and stay up. The
// release workflow runs it; by hand, with one device attached:
//
//   node scripts/android-release-smoke.mjs <apk> <folder for the screenshots>
//
// A release build has no DevTools socket, so this reads the screen as a screen reader does. The other checks
// (android-smoke.mjs and the rest) need the debug build, and test everything else.
// ⚠️ Never with a build that has the real ad ids.

import { mkdirSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';
import config from '../capacitor.config.ts';
import { adb, check, goOffline, screenshot, until } from './android-device.mjs';

const [apk, outDir] = process.argv.slice(2);
if (!apk || !outDir) throw new Error('usage: node scripts/android-release-smoke.mjs <apk> <outDir>');
mkdirSync(outDir, { recursive: true });

adb('install', '-r', apk);
// With a network Google's consent form opens over the home, and hides it from this.
await goOffline();
adb('logcat', '-c');
adb('shell', 'am', 'start', '-W', '-n', `${config.appId}/.MainActivity`);

const screen = () => {
  adb('shell', 'uiautomator', 'dump', '/data/local/tmp/ui.xml');
  return adb('exec-out', 'cat', '/data/local/tmp/ui.xml');
};
try {
  // A new install opens on its first question, over the home.
  await until('the first question', () => /Já sabe um pouco|Already know some/.test(screen()), 120);
  screenshot(outDir, 'release-question');
  adb('shell', 'input', 'keyevent', 'BACK');
  // Two words of the tab bar, in either language: the app opens in the device's.
  await until('the home of the app', () => /Trilha|Path/.test(screen()) && /Progress/.test(screen()), 120);
} finally {
  screenshot(outDir, 'release-home');
}
check('the release build draws its home', true);
await sleep(10_000);
check('it is still running', adb('shell', 'pidof', config.appId).trim() !== '');
const crashes = adb('logcat', '-b', 'crash', '-d');
check('nothing crashed', !crashes.includes(config.appId), crashes.slice(0, 2000));
