// Checks the daily reminder on a running emulator or phone: the device checks of slice 6 of plan
// play-app. The Android workflow runs it after android-smoke.mjs; by hand, with one device attached:
//
//   node scripts/android-reminder.mjs <apk> <folder for the screenshots>
//
// It waits for three real reminders, one or two minutes ahead each, so it takes about ten minutes.
// It answers the system's permission dialog and taps the notification through uiautomator.
// ⚠️ It clears the test app's data on the device first.

import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
// The emulator is in English, and so is the app on its first start.
import { app } from '../src/strings/en/app.ts';
import { PACKAGE, adb, attach, byTestId, check, click, consoleErrors, install, onTop, open, screenshot as shoot, until } from './android-device.mjs';

const [apk, outDir] = process.argv.slice(2);
if (!apk || !outDir) throw new Error('usage: node scripts/android-reminder.mjs <apk> <outDir>');
mkdirSync(outDir, { recursive: true });

/** The id src/adapters/android/reminders.ts gives the reminder. */
const REMINDER_ID = 1;
const TRAINER = '/kana/treinar';
const SETTINGS = '/configuracoes';

const screenshot = name => shoot(outDir, name);

/**
 * A screenshot of the app once it has drawn its page. A slow emulator shows an empty white screen
 * for a while after the app starts or comes back, and the page's own state cannot tell: the
 * document is there before the screen is. An empty screen compresses to about 20 kB, a page to
 * well over 100 kB. One that stays empty is a failure, and the picture of it is kept.
 */
async function screenshotOfPage(name) {
  let capture;
  try {
    await until('the app to draw its page', () => {
      capture = execFileSync('adb', ['exec-out', 'screencap', '-p'], { maxBuffer: 2 ** 26 });
      return capture.length > 60_000;
    }, 30);
  } finally {
    if (capture) writeFileSync(path.join(outDir, `${name}.png`), capture);
  }
  await sleep(1500);
  screenshot(name);
}

/** A screenshot of the settings with the reminder in the middle of the screen. */
async function screenshotSetting(page, name) {
  await page(`${byTestId('setting-reminder')}.scrollIntoView({ block: 'center' })`);
  await screenshotOfPage(name);
}
const save = (name, text) => writeFileSync(path.join(outDir, name), text);
const shell = (...args) => adb('shell', ...args);
const deviceNow = () => Number(shell('date', '+%s').trim()) * 1000;
const clock = ms => `${new Date(ms).toISOString().slice(11, 19)} UTC`;

/** `pidof` fails when there is no such process. */
function appPid() {
  try {
    return shell('pidof', PACKAGE).trim();
  } catch {
    return '';
  }
}

/** What is on the screen, system dialogs and the notification shade included: one entry per view. */
function screenNodes() {
  shell('uiautomator', 'dump', '/data/local/tmp/ui.xml');
  const xml = adb('exec-out', 'cat', '/data/local/tmp/ui.xml');
  return [...xml.matchAll(/<node [^>]*>/g)].map(([node]) => {
    const attribute = name => new RegExp(` ${name}="([^"]*)"`).exec(node)?.[1] ?? '';
    const [left, top, right, bottom] = (attribute('bounds').match(/\d+/g) ?? []).map(Number);
    return { id: attribute('resource-id'), text: attribute('text'), x: Math.round((left + right) / 2), y: Math.round((top + bottom) / 2) };
  });
}

/** Touches the first view on the screen that matches, as a finger would, once it stands still: a dialog that is still opening misses the touch. */
async function tap(what, matches) {
  let last;
  const node = await until(what, () => {
    const seen = screenNodes().find(matches);
    const still = seen && last && seen.x === last.x && seen.y === last.y;
    last = seen;
    return still && seen;
  }, 30);
  shell('input', 'tap', String(node.x), String(node.y));
}

/**
 * The alarms Android holds for the app, each with the lines `dumpsys alarm` prints under it. The
 * dump also names the app in its statistics of past alarms, so only "… #n: Alarm{… <package>}"
 * counts: that is how it lists one that is pending.
 */
function pendingAlarms() {
  const lines = shell('dumpsys', 'alarm').split('\n');
  const alarms = [];
  lines.forEach((line, index) => {
    if (/^\s*\S+ #\d+: Alarm\{[^}]*\}/.test(line) && line.trimEnd().endsWith(` ${PACKAGE}}`)) {
      alarms.push(lines.slice(index, index + 4).map(detail => detail.trim()).join(' · '));
    }
  });
  return alarms;
}

/** Whether the reminder is among the notifications showing now: a posted one has the key "<user>|<package>|<id>|…". */
function reminderShown() {
  const showing = shell('dumpsys', 'notification', '--noredact').split('Notification List:')[1]?.split(/\n {2}(?! )/)[0] ?? '';
  return showing.includes(`|${PACKAGE}|${REMINDER_ID}|`);
}

const goTo = async (page, route, testId) => {
  await page(`history.pushState(null, '', '${route}')`);
  await until(`"${testId}" on ${route}`, () => page(`${byTestId(testId)} !== null`));
};
const reminderIsOn = async page => (await page(`${byTestId('setting-reminder')}.getAttribute('aria-checked')`)) === 'true';

/**
 * Types a time into the settings, `minutes` whole minutes after the next full minute, and returns
 * that moment on the device's clock. The field belongs to React, so the value goes in the way a
 * keyboard's would: through the element's own setter, then an input event.
 */
async function setReminderAhead(page, minutes) {
  const target = await page(`(() => {
    const at = new Date(Math.ceil(Date.now() / 60000) * 60000 + ${minutes} * 60000);
    const input = ${byTestId('setting-reminder-time')};
    const value = String(at.getHours()).padStart(2, '0') + ':' + String(at.getMinutes()).padStart(2, '0');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    return at.getTime();
  })()`);
  // The plugin records a notification after it has set its alarm, so its list having the new
  // time means the alarm moved. The time is compared in the page, on the device's own time zone.
  await until('the reminder to move to the new time', () =>
    page(`window.Capacitor.nativePromise('LocalNotifications', 'getPending', {}).then(({ notifications }) => {
      const at = new Date(${target});
      const saved = JSON.parse(localStorage.getItem('koto:app_settings')).dailyReminderTime;
      const on = notifications.find(notification => notification.id === ${REMINDER_ID})?.schedule?.on;
      return saved.hour === at.getHours() && saved.minute === at.getMinutes() && on?.hour === at.getHours() && on?.minute === at.getMinutes();
    })`),
  );
  return target;
}

/** Waits for the reminder to show, up to four minutes past its time, and returns how late it was, in seconds. */
async function reminderArrives(target) {
  await until('the reminder to arrive', reminderShown, (target - deviceNow()) / 1000 + 240);
  return Math.round((deviceNow() - target) / 1000);
}

/** Opens the notification shade and touches the reminder. */
async function tapReminder(shot) {
  shell('cmd', 'statusbar', 'expand-notifications');
  await until('the reminder in the notification shade', () => screenNodes().some(node => node.text === app.reminder.title), 30);
  await sleep(1000);
  screenshot(shot);
  await tap('the reminder in the notification shade', node => node.text === app.reminder.title);
}

async function run() {
  const activity = install(apk);
  shell('pm', 'clear', PACKAGE);
  // The screen stays on, so the notification shade can be read whenever the reminder arrives.
  shell('svc', 'power', 'stayon', 'true');
  shell('input', 'keyevent', 'WAKEUP');
  shell('wm', 'dismiss-keyguard');

  const permissions = shell('dumpsys', 'package', PACKAGE);
  check('the installed app asks for the permission to notify', permissions.includes('android.permission.POST_NOTIFICATIONS'));
  check('the installed app does not ask for SCHEDULE_EXACT_ALARM', !permissions.includes('SCHEDULE_EXACT_ALARM'));

  // 1. The permission denied.
  let page = await open(activity);
  const pid = appPid();
  await until('the question about the level', () => page(`${byTestId('level-question')} !== null`));
  await click(page, 'level-zero');
  await until('the path', async () => (await page('location.pathname')) === '/trilha');
  await goTo(page, SETTINGS, 'setting-reminder');
  check('the reminder starts off, with nothing scheduled', !(await reminderIsOn(page)) && pendingAlarms().length === 0);
  await click(page, 'setting-reminder');
  await tap(`"Don't allow" in the system's permission dialog`, node => node.id.endsWith(':id/permission_deny_button'));
  const blocked = await until('the setting to say that notifications are blocked', () => page(`${byTestId('setting-reminder-blocked')}?.textContent`));
  check('permission denied: the setting says so', true, `(it said: ${blocked})`);
  check('permission denied: the reminder stays off and nothing is scheduled', !(await reminderIsOn(page)) && pendingAlarms().length === 0);
  const reminderErrors = consoleErrors.filter(text => text.includes('reminder'));
  check(
    'permission denied: nothing crashes',
    appPid() === pid && onTop().includes(PACKAGE) && (await page('location.pathname')) === SETTINGS && reminderErrors.length === 0,
    reminderErrors.join(' | '),
  );
  await screenshotSetting(page, 'reminder-1-denied');

  // 2. The permission granted, and a reminder two minutes ahead, with the app no longer running.
  await click(page, 'setting-reminder');
  await tap(`"Allow" in the system's permission dialog`, node => node.id.endsWith(':id/permission_allow_button'));
  await until('the reminder to turn on', () => reminderIsOn(page));
  check('permission granted: the reminder turns on, and the warning goes', (await page(`${byTestId('setting-reminder-blocked')} === null`)) === true);
  let target = await setReminderAhead(page, 2);
  let alarms = pendingAlarms();
  check(`one alarm is set, for ${clock(target)}`, alarms.length === 1, `(now ${clock(deviceNow())}; ${alarms[0]})`);
  const exact = await page(
    `window.Capacitor.nativePromise('LocalNotifications', 'getPending', {}).then(({ notifications }) => notifications.map(notification => notification.isExactNotification))`,
  );
  // The emulator runs Android 16, where the app cannot set an exact alarm without asking.
  check('the plugin holds it as an inexact notification', exact.length === 1 && exact[0] === false);
  await screenshotSetting(page, 'reminder-2-on');
  shell('input', 'keyevent', 'HOME');
  await until('the app to leave the front', () => !onTop().includes(PACKAGE));
  await until('the app process to end', () => {
    shell('am', 'kill', PACKAGE);
    return appPid() === '';
  }, 30);
  check('nothing shows before the time', !reminderShown());
  let late = await reminderArrives(target);
  check('a reminder two minutes ahead arrives, with the app not running', late >= 0, `(${late}s after ${clock(target)})`);
  await tapReminder('reminder-3-notification');
  page = await attach();
  await until(`the app to open ${TRAINER}`, async () => (await page('location.pathname')) === TRAINER);
  check(`tapping the reminder starts the app on ${TRAINER}`, true);
  await until('the reminder to leave the shade', () => !reminderShown());
  // The app's start sets the alarm again (restoreDailyReminder), and the plugin cancels the old one
  // before it sets the new one: a look in between finds none.
  alarms = await until('the next alarm to be set', () => {
    const pending = pendingAlarms();
    return pending.length === 1 && pending;
  }, 15);
  check('the tapped reminder leaves the shade, and the next one is set', alarms.length === 1, `(${alarms[0]})`);
  await screenshotOfPage('reminder-4-trainer');
  check('started from the reminder, the app draws the trainer', true);

  // 3. The same with the app still open, behind the home screen.
  await goTo(page, SETTINGS, 'setting-reminder-time');
  target = await setReminderAhead(page, 1);
  await page('window.scrollTo(0, document.documentElement.scrollHeight)');
  check('the settings are left scrolled down', (await page('window.scrollY')) > 100);
  const openPid = appPid();
  shell('input', 'keyevent', 'HOME');
  await until('the app to leave the front', () => !onTop().includes(PACKAGE));
  late = await reminderArrives(target);
  check('a reminder arrives with the app in the background', late >= 0, `(${late}s after ${clock(target)})`);
  await tapReminder('reminder-5-notification-again');
  await until('the app to come to the front', () => onTop().includes(PACKAGE));
  // Android may end a process it keeps in the background; then the tap was another cold start.
  const keptRunning = appPid() === openPid;
  if (!keptRunning) page = await attach();
  await until(`the app to show ${TRAINER}`, async () => (await page('location.pathname')) === TRAINER);
  check(
    `tapping the reminder brings the app back on ${TRAINER}, from ${SETTINGS}`,
    true,
    keptRunning ? '(the same process, kept in the background)' : '(Android had ended the process: it started again)',
  );
  check('the trainer opens at its top', (await page('window.scrollY')) === 0);
  await until('the reminder to leave the shade', () => !reminderShown());
  await screenshotOfPage('reminder-6-trainer-again');
  check('brought back by the reminder, the app draws the trainer', true);

  // 4. Force-stopped, which is when Android forgets the app's alarms: the next start sets it again.
  shell('am', 'force-stop', PACKAGE);
  await until('Android to drop the alarm', () => pendingAlarms().length === 0);
  check('force-stopping the app drops its alarm', true);
  page = await open(activity);
  alarms = await until('the app to set the reminder again', () => {
    const pending = pendingAlarms();
    return pending.length === 1 && pending;
  });
  check('started again, the app sets the reminder again by itself', true, `(${alarms[0]})`);

  // 5. Turned off.
  await goTo(page, SETTINGS, 'setting-reminder-time');
  target = await setReminderAhead(page, 1);
  check('before it is turned off, one alarm is set', pendingAlarms().length === 1, `(for ${clock(target)})`);
  await click(page, 'setting-reminder');
  await until('the reminder to turn off', async () => !(await reminderIsOn(page)));
  await until('the alarm to go', () => pendingAlarms().length === 0);
  check('turned off: the alarm is gone, and the choice is saved', (await page(`JSON.parse(localStorage.getItem('koto:app_settings')).dailyReminders`)) === false);
  shell('input', 'keyevent', 'HOME');
  const waitUntil = target + 90_000;
  await sleep(Math.max(0, waitUntil - deviceNow()));
  check('turned off: nothing arrives', !reminderShown() && pendingAlarms().length === 0, `(watched until ${clock(deviceNow())}; it had been set for ${clock(target)})`);
  shell('am', 'start', '-W', '-n', activity);
  await until('the app to come to the front', () => onTop().includes(PACKAGE));
  await screenshotSetting(page, 'reminder-7-off');
}

try {
  await run();
} catch (error) {
  // What a failed run on CI needs to be understood from its artifacts alone.
  for (const [name, read] of [
    ['failure-alarms.txt', () => shell('dumpsys', 'alarm')],
    ['failure-notifications.txt', () => shell('dumpsys', 'notification', '--noredact')],
    ['failure-screen.xml', () => (shell('uiautomator', 'dump', '/data/local/tmp/ui.xml'), adb('exec-out', 'cat', '/data/local/tmp/ui.xml'))],
    ['failure-console-errors.txt', () => consoleErrors.join('\n')],
  ]) {
    try {
      save(name, read());
    } catch {
      // The device may be the thing that failed.
    }
  }
  try {
    screenshot('failure');
  } catch {
    // As above.
  }
  throw error;
}
process.exit(0);
