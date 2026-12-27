/**
 * Makes the images of the Play listing from the pictures of the app: the screenshots (1080x1920) and the feature graphic
 * (1024x500), in both languages. How to run it: store/README.md.
 *
 * usage: PLAYWRIGHT=<module with chromium> node store/compose.mjs <address of the built site> <folder of the pictures> <output folder>
 *
 * It is drawn with the app's own stylesheet and drawings, taken from the built site: the wall and the desk, the titles
 * and Pingo are the ones of its pages. The picture of the app is not touched, only cut: Android's status bar at the top, and the bottom.
 */
import { mkdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const [base, rawDir, outDir] = process.argv.slice(2);
if (!base || !rawDir || !outDir) throw new Error('usage: node store/compose.mjs <site> <pictures> <out>');
const { chromium } = await import(process.env.PLAYWRIGHT ?? 'playwright-core');

const LISTINGS = {
  'pt-BR': {
    feature: 'Hiragana, katakana, kanji<br>e mini simulados do N5 ao N1',
    shots: [
      { raw: '1-path', pose: 'happy-720', title: 'Do zero ao N1,<br>passo a passo', text: 'Uma trilha de 137 passos' },
      { raw: '2-write', pose: 'writing', title: 'Escreva<br>com o dedo', text: 'Na ordem certa dos traços' },
      { raw: '3-quiz', pose: 'celebrate', title: 'Treine hiragana<br>e katakana', text: 'De sete jeitos diferentes' },
      { raw: '4-lesson', pose: 'showing', title: 'Gramática<br>em português', text: 'Com exemplos para ouvir' },
      { raw: '5-exam', pose: 'writing', title: 'Mini simulados<br>do N5 ao N1', text: 'Com a explicação na hora' },
      { raw: '6-words', pose: 'laptop', title: 'As palavras<br>de cada nível', text: 'Com o significado em português' },
      { raw: '7-home', pose: 'happy-720', title: 'Acompanhe<br>a sua semana', text: 'No tema claro ou no escuro', dark: true },
    ],
  },
  en: {
    feature: 'Hiragana, katakana, kanji<br>and mini mock exams, N5 to N1',
    shots: [
      { raw: '1-write', pose: 'writing', title: 'Write it with<br>your finger', text: 'In the right stroke order' },
      { raw: '2-quiz', pose: 'celebrate', title: 'Learn hiragana<br>and katakana', text: 'In seven different ways' },
      { raw: '3-exam', pose: 'showing', title: 'Mini mock exams,<br>N5 to N1', text: 'Each answer explained' },
      { raw: '4-words', pose: 'laptop', title: 'The words of<br>each level', text: 'With readings and meanings' },
      { raw: '5-home', pose: 'happy-720', title: 'Follow<br>your week', text: 'In light or dark', dark: true },
    ],
  },
};

const STATUS_BAR = 115;

const site = await (await fetch(base)).text();
const styles = [...site.matchAll(/<link[^>]+rel="stylesheet"[^>]*>/g)].map(([tag]) => tag).join('');
if (!styles) throw new Error(`no stylesheet at ${base}: is it the built site?`);

const document = (dark, css, body) => `<!doctype html><html lang="pt-BR" class="${dark ? 'dark' : ''}"><head><meta charset="utf-8"><base href="${base}/">${styles}<style>
  body { margin: 0; overflow: hidden; } .k-page { position: relative; height: 100vh; overflow: hidden; }
  .k-page .k-on { position: absolute; inset: 0 0 auto; margin: 0; padding: 0; } .k-page .k-on::before { display: none; }
  .title { position: absolute; margin: 0; font-family: Nunito; font-weight: 900; line-height: 1.04; letter-spacing: -0.02em; color: #fff; }
  .text { position: absolute; margin: 0; font-family: 'Zen Kaku Gothic New', sans-serif; font-weight: 700; color: #fff; }
  .pingo { position: absolute; } ${css}</style></head><body><div class="k-page">${body}</div></body></html>`;

const shot = ({ title, text, pose, dark }, picture) => document(dark, `
  .wall { height: 520px; border-bottom: 8px solid var(--sc-ink); zoom: 1; } .k-page .wall { background-size: 150px 150px; }
  .k-page .wood { top: 520px; height: 1400px; background-size: 2200px 1000px; }
  .title { top: 92px; left: 72px; font-size: 92px; } .text { top: 312px; left: 74px; font-size: 41px; }
  .pingo { right: 44px; bottom: calc(1920px - 452px); height: 300px; }
  .phone { position: absolute; top: 420px; left: 110px; width: 860px; height: 1600px; border: 9px solid var(--sc-ink); border-radius: 54px; overflow: hidden; background: #fff; box-shadow: 14px 16px 0 rgb(20 24 41 / 0.28); }
  /* Android's status bar: ${STATUS_BAR} of the 1080 pixels of the picture's width. */
  .phone img { display: block; width: 100%; margin-top: calc(-100% * ${STATUS_BAR} / 1080); }`,
  `<div class="k-on wall" data-on="wall"></div><div class="k-on wood" data-on="wood"></div>
   <h1 class="title">${title}</h1><p class="text">${text}</p><img class="pingo" src="pingo-${pose}.webp">
   <div class="phone"><img src="data:image/png;base64,${picture}"></div>`);

const feature = text => document(false, `
  .k-page .wall { height: 412px; background-size: 96px 96px; border-bottom: 6px solid var(--sc-ink); }
  .k-page .wood { top: 412px; height: 88px; background-size: 1500px 680px; }
  .title { top: 112px; left: 60px; font-size: 80px; } .text { top: 222px; left: 62px; font-size: 31px; line-height: 1.35; }
  .pingo { right: -20px; bottom: 22px; height: 440px; }`,
  `<div class="k-on wall" data-on="wall"></div><div class="k-on wood" data-on="wood"></div>
   <h1 class="title">Pingo Japonês</h1><p class="text">${text}</p><img class="pingo" src="pingo-hiragana.webp">`);

const browser = await chromium.launch();
async function draw(width, height, html, file) {
  const page = await browser.newPage({ viewport: { width, height } });
  // From an address of the site: Chrome lets no other page load from a local one.
  await page.goto(`${base}/ads.txt`);
  await page.setContent(html, { waitUntil: 'load' });
  const broken = await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.allSettled([...document.images].map(image => image.decode()));
    return [...document.images].filter(image => image.naturalWidth === 0).map(image => image.src.slice(0, 80));
  });
  if (broken.length > 0) throw new Error(`did not load: ${broken}`);
  mkdirSync(path.dirname(file), { recursive: true });
  await page.screenshot({ path: file });
  await page.close();
  console.log(file);
}

for (const [locale, { feature: text, shots }] of Object.entries(LISTINGS)) {
  await draw(1024, 500, feature(text), path.join(outDir, `feature-graphic-${locale}.png`));
  for (const item of shots) {
    const picture = readFileSync(path.join(rawDir, `${locale}-${item.raw}.png`)).toString('base64');
    await draw(1080, 1920, shot(item, picture), path.join(outDir, 'screenshots', locale, `${item.raw}.png`));
  }
}
await browser.close();
