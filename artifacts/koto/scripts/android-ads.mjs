// Checks the AdMob banner and its consent on a running emulator or phone, with the network on: the
// device checks of slice 4 of plan play-app. The Android workflow runs it last; by hand, with one
// device attached:
//
//   node scripts/android-ads.mjs <apk> <folder for the screenshots and the report>
//
// A test build asks UMP to act as in the EEA, so the consent form shows wherever this runs. The
// script answers it through uiautomator, then walks the routes and reads, on each, both sides of the
// banner: the band the page reserves for it and the native AdView Android draws. It writes
// ads-report.md with one line per route.
// ⚠️ It clears the test app's data on the device first, and turns airplane mode off.

import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { PACKAGE, adb, byTestId, check, click, consoleMessages, goOffline, goOnline, install, open, screenshot as shoot, until } from './android-device.mjs';

const [apk, outDir] = process.argv.slice(2);
if (!apk || !outDir) throw new Error('usage: node scripts/android-ads.mjs <apk> <outDir>');
mkdirSync(outDir, { recursive: true });

const shell = (...args) => adb('shell', ...args);
const save = (name, text) => writeFileSync(path.join(outDir, name), text);
const screenshot = name => shoot(outDir, `ads-${name}`);

/** What is on the screen, the consent form's WebView included when it exposes its text: one entry per view. */
function screenNodes() {
  shell('uiautomator', 'dump', '/data/local/tmp/ui.xml');
  const xml = adb('exec-out', 'cat', '/data/local/tmp/ui.xml');
  return [...xml.matchAll(/<node [^>]*>/g)].map(([node]) => {
    const attribute = name => new RegExp(` ${name}="([^"]*)"`).exec(node)?.[1] ?? '';
    const [left, top, right, bottom] = (attribute('bounds').match(/\d+/g) ?? []).map(Number);
    return { text: attribute('text') || attribute('content-desc'), x: Math.round((left + right) / 2), y: Math.round((top + bottom) / 2) };
  });
}

/** The button of Google's consent form that gives consent ("Consent" on an English device). */
const consentButton = () => screenNodes().find(node => /^(consent|consentir|aceitar|accept|agree|concordo)$/i.test(node.text.trim()));

/**
 * The native banner as Android draws it, from the top activity's view hierarchy: whether an AdView
 * exists, whether it and every view above it are VISIBLE, and its size in pixels.
 */
function nativeBanner() {
  const section = shell('dumpsys', 'activity', 'top').split(/\n(?=TASK |\s*ACTIVITY )/).find(part => part.includes(`ACTIVITY ${PACKAGE}/`)) ?? '';
  const lines = section.split('\n');
  const index = lines.findIndex(line => /com\.google\.android\.gms\.ads\.AdView\{/.test(line));
  if (index < 0) return { present: false, visible: false, size: '' };
  const indent = line => line.match(/^\s*/)[0].length;
  const flag = line => line.match(/\{[0-9a-f]+ (\S)/)?.[1];
  const box = lines[index].match(/(-?\d+),(-?\d+)-(-?\d+),(-?\d+)/);
  const [width, height] = box ? [box[3] - box[1], box[4] - box[2]] : [0, 0];
  let visible = flag(lines[index]) === 'V' && height > 0;
  let level = indent(lines[index]);
  for (let i = index - 1; i >= 0 && visible; i -= 1) {
    if (indent(lines[i]) >= level) continue;
    level = indent(lines[i]);
    if (flag(lines[i]) && flag(lines[i]) !== 'V') visible = false;
    if (lines[i].includes('DecorView')) break;
  }
  return { present: true, visible, size: `${width}x${height}` };
}

/** Both sides of the banner: the page's band and Android's AdView. */
async function bannerState(page) {
  const band = await page(`document.documentElement.dataset.adBand !== undefined`);
  return { band, ...nativeBanner() };
}
const showing = state => state.band && state.visible;
const absent = state => !state.band && !state.visible;

async function goTo(page, route) {
  await page(`history.pushState(null, '', ${JSON.stringify(route)})`);
  await until(`the page at ${route}`, () => page(`location.pathname + location.search === ${JSON.stringify(route)}`));
  await sleep(800);
  check(`${route} is a page of the app`, (await page(`document.querySelector('[data-testid=page-not-found]') !== null`)) === false);
}

/** What someone can tap that stays at the bottom of the screen as the page scrolls, and is under the ad's band: it has to be nothing. */
const underBand = page => page(`(() => {
  const band = parseFloat(getComputedStyle(document.body, '::after').height);
  const top = innerHeight - band;
  // One that sticks to the top scrolls up and out of the band.
  const holds = ({ position, bottom }) => position === 'fixed' || (position === 'sticky' && bottom !== 'auto');
  const stays = element => element && element !== document.body && (holds(getComputedStyle(element)) || stays(element.parentElement));
  return [...document.querySelectorAll('a, button')]
    .filter(element => !element.closest('.pg-tabbar') && element.checkVisibility() && stays(element) && element.getBoundingClientRect().bottom > top)
    .map(element => element.textContent.trim().slice(0, 40));
})()`);

const report = [];
/** Opens a route and asserts that it shows a banner or not, within a wait long enough for an ad to load. */
async function expect(page, route, wanted, what = route, prepare) {
  await goTo(page, route);
  if (prepare) await prepare();
  let state;
  if (wanted) {
    state = await until(`a banner on ${what}`, async () => {
      const current = await bannerState(page);
      return showing(current) ? current : false;
    }, 45);
  } else {
    // Long enough for a banner that was going to show to show.
    await sleep(3000);
    state = await bannerState(page);
  }
  const hidden = wanted ? await underBand(page) : [];
  check(`${what}: no button that stays on the screen is under the ad`, hidden.length === 0, hidden.join(' | '));
  const ok = wanted ? showing(state) : absent(state);
  report.push(`| ${what} | ${wanted ? 'yes' : 'no'} | ${state.band ? 'yes' : 'no'} | ${state.present ? (state.visible ? `visible ${state.size}` : 'hidden') : 'none'} | ${ok ? 'ok' : 'FAILED'} |`);
  check(`${what}: ${wanted ? 'a banner' : 'no banner'}`, ok, JSON.stringify(state));
  return state;
}

// ---------------------------------------------------------------------------------------------

const activity = install(apk);
adb('shell', 'pm', 'clear', PACKAGE);
adb('logcat', '-c');

/**
 * Starts the app with a drill already on the screen when it asks Google about consent, which is what
 * a slow network does to a person who goes straight to a drill. It opens with no network, so that
 * start gives up on ads; then the page loads again, online, at the drill's address.
 */
async function openInDrill() {
  adb('shell', 'am', 'force-stop', PACKAGE);
  await goOffline();
  let seen = consoleMessages.length;
  const drillPage = await open(activity);
  await until('the app to give up on ads offline', () => consoleMessages.slice(seen).some(text => text.includes('ads stay off this run')), 120);
  await goOnline();
  seen = consoleMessages.length;
  // The browser's own replaceState: the router does not hear it, so no session starts before the reload.
  await drillPage(`History.prototype.replaceState.call(history, null, '', '/kana/treinar'); setTimeout(() => location.reload(), 100); true`);
  await until('the consent answer to arrive during the drill', () => consoleMessages.slice(seen).some(text => text.includes('the consent form waits')), 90);
  check('the drill is on the screen', (await drillPage(`location.pathname === '/kana/treinar' && document.querySelector('nav, main') !== null`)) === true);
  return drillPage;
}

/** The SDK writes this line for every ad it asks for; the last check of this script proves that it does. */
const adsRequested = () => /test device/i.test(adb('logcat', '-d', '-v', 'brief', '-s', 'Ads:*'));

const consentForm = () => until('the consent form', consentButton, 60).catch(error => {
  save('ads-consent-missing.xml', adb('exec-out', 'cat', '/data/local/tmp/ui.xml'));
  screenshot('0-no-consent-form');
  throw error;
});

// The answer arrives in the middle of a drill: no form over it, and no ad asked for.
await openInDrill();
await sleep(12_000);
const { early } = await until('a look at the screen', () => ({ early: consentButton() }));
screenshot('0-consent-waits');
check('no consent form over a drill', !early);
check('no ad is requested while the form waits', !adsRequested() && !nativeBanner().present);

// Closed without leaving the drill: the next start asks.
adb('shell', 'am', 'force-stop', PACKAGE);
let page = await open(activity);
// A new install asks about the level first, with nothing of the ads over the question or over the test it leads to.
await until('the question about the level', () => page(`${byTestId('level-question')} !== null`));
await sleep(12_000);
const { over } = await until('a look at the screen', () => ({ over: consentButton() }));
check('no consent form over the question about the level', !over);
await click(page, 'level-test');
await until('the placement test', () => page(`location.pathname === '/trilha/nivelamento' && ${byTestId('placement-start')} !== null && ${byTestId('level-question')} === null`));
await sleep(5000);
const { during } = await until('a look at the screen', () => ({ during: consentButton() }));
check('no consent form over the placement test', !during);
await goTo(page, '/trilha');
await consentForm();
check('closed during the drill, the app shows the form on the next start', true);

// Again in a drill, and this time out of it: the form opens on the first screen outside.
page = await openInDrill();
await sleep(5000);
check('no ad is requested while the form waits, the second time', !adsRequested() && !nativeBanner().present);
await goTo(page, '/kana');
const button = await consentForm();
check('the form opens on the first screen outside the drill', (await page('location.pathname')) === '/kana');
await sleep(1500);
screenshot('1-consent-form');
check('the consent form shows', true, `("${button.text}" at ${button.x},${button.y})`);
// The page goes on under the form: this screen has a slot, and still shows no banner.
await sleep(4000);
const beforeConsent = await bannerState(page);
check('no banner before consent, even on a screen with a slot', absent(beforeConsent), JSON.stringify(beforeConsent));
check('no ad is requested before consent', !adsRequested());
report.push(`| /kana, consent form open | no | ${beforeConsent.band ? 'yes' : 'no'} | ${beforeConsent.present ? 'present' : 'none'} | ${absent(beforeConsent) ? 'ok' : 'FAILED'} |`);
shell('input', 'tap', String(button.x), String(button.y));
await until('the consent form to close', () => !consentButton(), 30);

// Then the age question, once; the banner waits for it.
await until('the age question', () => page(`${byTestId('ads-age-question')} !== null`), 30);
await sleep(1000);
screenshot('2-age-question');
// The question is never over a drill: it goes when one opens, and is back on the first screen outside it.
await page(`history.pushState(null, '', '/kana/treinar')`);
await until('the age question to leave the drill alone', () => page(`location.pathname === '/kana/treinar' && ${byTestId('ads-age-question')} === null`), 15);
await sleep(3000);
check('no age question over a drill', await page(`${byTestId('ads-age-question')} === null`));
check('a question the drill hid does not count as asked', (await page(`JSON.parse(localStorage.getItem('koto:app_settings') ?? '{}').adsAgeAsked === true`)) === false);
await page(`history.pushState(null, '', '/kana')`);
await until('the age question again, outside the drill', () => page(`${byTestId('ads-age-question')} !== null`), 15);
const duringAge = await bannerState(page);
check('no banner while the age question is open', absent(duringAge), JSON.stringify(duringAge));
await click(page, 'ads-age-under-18');
check('the answer is saved', (await page(`JSON.parse(localStorage.getItem('koto:app_settings')).adsAgeGroup`)) === 'under-18');

// Screens with a slot, outside drills: a banner.
const ALLOWED = [
  '/kana', '/kana/aprender', '/kana/revisar', '/kana/estatisticas',
  '/kanji', '/kanji/aprender', '/kanji/revisar', '/kanji/estatisticas',
  '/vocabulario', '/vocabulario/jlpt/n5', '/trilha', '/simulados', '/simulados/jlpt-n5-mini',
  '/guias/hiragana-pronuncia-para-brasileiros',
];
// Screens with no slot: no banner. /progresso has one only once there is progress; on this fresh
// install it shows its empty state, which has none.
const NO_SLOT = ['/', '/guias', '/kana/configurar', '/configuracoes', '/sobre', '/progresso'];
const KANA_MODES = ['typing', 'flashcards', 'multiple_choice', 'matching_pairs', 'listening', 'word_builder', 'tracing'];
const VOCAB_MODES = ['flashcards', 'translation_quiz', 'matching_pairs', 'word_selection'];

let shots = 0;
for (const route of ALLOWED) {
  await expect(page, route, true);
  if (shots++ < 4) screenshot(`3-allowed-${route.replaceAll('/', '_')}`);
}
for (const route of NO_SLOT) await expect(page, route, false);

// Drills, each entered from a screen that shows a banner, so a banner that stays is caught.
const drills = [];
for (const mode of KANA_MODES) {
  drills.push({ what: `/kana/treinar, ${mode}`, route: '/kana/treinar', prepare: () => page(`localStorage.setItem('koto:kana_train_mode', '"${mode}"')`) });
}
drills.push({ what: '/kanji/treinar', route: '/kanji/treinar' });
drills.push({ what: '/vocabulario/treinar, choosing a mode', route: '/vocabulario/treinar' });
for (const mode of VOCAB_MODES) {
  drills.push({
    what: `/vocabulario/treinar, ${mode}`,
    route: '/vocabulario/treinar',
    after: async () => click(page, `vocab-mode-${mode}`),
  });
}
drills.push({ what: '/vocabulario/jlpt/n5/estudar', route: '/vocabulario/jlpt/n5/estudar' });
drills.push({ what: '/trilha/nivelamento', route: '/trilha/nivelamento' });
drills.push({ what: '/trilha/nivel-1/kore-sore-are', route: '/trilha/nivel-1/kore-sore-are' });

for (const [n, drill] of drills.entries()) {
  await expect(page, '/kana', true, `/kana, before ${drill.what}`);
  if (drill.prepare) await drill.prepare();
  await expect(page, drill.route, false, drill.what, drill.after);
  if (n === 0 || drill.what.includes('word_selection')) screenshot(`4-drill-${n}`);
}

// The writing board opens over a page with a banner: the banner leaves, and comes back with the page.
await expect(page, '/kana/aprender', true, '/kana/aprender, before the writing board');
await click(page, 'kana-learn-card-h-ki');
await sleep(3000);
const underBoard = nativeBanner();
report.push(`| /kana/aprender, writing board open | no | - | ${underBoard.visible ? `visible ${underBoard.size}` : 'hidden'} | ${underBoard.visible ? 'FAILED' : 'ok'} |`);
check('/kana/aprender, writing board open: no banner', !underBoard.visible, JSON.stringify(underBoard));
screenshot('4-writing-board');
adb('shell', 'input', 'keyevent', 'BACK');
await until('the banner to come back after the board', async () => showing(await bannerState(page)), 45);

// A mock exam: the intro has a banner, the exam itself none.
await expect(page, '/simulados/jlpt-n5-mini', true, '/simulados/jlpt-n5-mini, intro');
await click(page, 'exam-start-practice');
await sleep(3000);
const inExam = await bannerState(page);
const examOk = absent(inExam);
report.push(`| /simulados/jlpt-n5-mini, exam running | no | ${inExam.band ? 'yes' : 'no'} | ${inExam.present ? (inExam.visible ? `visible ${inExam.size}` : 'hidden') : 'none'} | ${examOk ? 'ok' : 'FAILED'} |`);
check('/simulados/jlpt-n5-mini, exam running: no banner', examOk, JSON.stringify(inExam));
screenshot('5-exam-running');

// The settings: the age as answered, and the way back to the consent choices.
await goTo(page, '/configuracoes');
await page(`${byTestId('settings-ads')}.scrollIntoView({ block: 'center' })`);
await sleep(1000);
check('the settings show the age as answered', (await page(`${byTestId('setting-ads-age-under-18')}.getAttribute('aria-pressed')`)) === 'true');
check('the settings offer the consent choices again (EEA)', await page(`${byTestId('setting-ads-privacy')} !== null`));
screenshot('6-settings');

// A second start: no consent form, no age question, and the banner straight away.
await sleep(1000);
adb('shell', 'am', 'force-stop', PACKAGE);
page = await open(activity);
await sleep(8000);
// Android sometimes kills `uiautomator dump` on a busy emulator (exit code 137): look again then.
const { form } = await until('a look at the screen', () => ({ form: consentButton() }));
check('a second start shows no consent form', !form);
check('a second start does not ask the age again', (await page(`${byTestId('ads-age-question')} === null`)) === true);
await expect(page, '/kana', true, '/kana, after a restart');
screenshot('7-after-restart');

// Ads allowed, and none comes: no network, a blocker, nothing to serve. The space goes, and a drill can be done to the end.
adb('shell', 'am', 'force-stop', PACKAGE);
page = await open(activity);
await goTo(page, '/configuracoes');
await until('the ads to be ready', () => page(`${byTestId('setting-ads-privacy')} !== null`), 60);
await goOffline();
const before = consoleMessages.length;
const adFailures = () => consoleMessages.slice(before).filter(text => text.includes('ad banner failed')).length;
await goTo(page, '/vocabulario');
await until('the ad to fail', adFailures, 90);
await sleep(1000);
const without = await bannerState(page);
screenshot('8-no-ad');
check('an ad that does not come leaves no space behind', absent(without), JSON.stringify(without));
await goTo(page, '/vocabulario/treinar');
await click(page, 'vocab-mode-translation_quiz');
for (let n = 1; n <= 5; n++) {
  await until(`word ${n}`, () => page(`document.querySelector('[data-testid^="translation-quiz-option-"]:not(:disabled)') !== null`));
  // Two clicks of a script at once would count as one key pressed twice (src/utils/taps.ts).
  await sleep(450);
  await page(`document.querySelector('[data-testid^="translation-quiz-option-"]').click()`);
  await until('the answer', () => page(`${byTestId('translation-quiz-next-btn')} !== null`));
  await sleep(500);
  if (n === 1) screenshot('8-no-ad-drill');
  const reachable = await page(`(() => {
    const next = ${byTestId('translation-quiz-next-btn')};
    const box = next.getBoundingClientRect();
    return next.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2));
  })()`);
  check(`with no ad, "next" can be tapped after word ${n}`, reachable && absent(await bannerState(page)));
  await click(page, 'translation-quiz-next-btn');
}
await goOnline();
await sleep(60_000);
await expect(page, '/kana', true, '/kana, with the network back');

// What the SDK logged: test ads, not real ones.
const sdkLog = adb('logcat', '-d', '-v', 'brief', '-s', 'Ads:*', 'UserMessagingPlatform:*');
save('ads-logcat.txt', sdkLog);
const loaded = consoleMessages.filter(text => text.includes('ad banner loaded')).length;
const failed = consoleMessages.filter(text => text.includes('ad banner failed'));
check('the SDK says the requests come from a test device', /test device/i.test(sdkLog));
check('banners loaded', loaded > 0, `(${loaded} loads, ${failed.length} failures${failed.length ? `: ${failed.join(' | ')}` : ''})`);

const rows = report.length;
const failures = report.filter(line => line.includes('FAILED')).length;
const withBanner = report.filter(line => / \| yes \| yes \| visible/.test(line)).length;
const withoutBanner = report.filter(line => / \| no \| no \| (none|hidden) \| ok/.test(line)).length;
const header = [
  '# AdMob device check',
  '',
  `${rows} screens read: ${withBanner} showed the banner they should, ${withoutBanner} showed none as they should ` +
    `(${drills.length + 1} of them drills, ${NO_SLOT.length} screens with no slot, 1 under the consent form), ${failures} failed. ` +
    `Banner loads: ${loaded}; load failures: ${failed.length}.`,
  '',
  '| screen | banner expected | page band | native AdView | result |',
  '|---|---|---|---|---|',
];
save('ads-report.md', [...header, ...report, ''].join('\n'));
console.log([...header, ...report].join('\n'));

process.exit(0);
