/**
 * Checks the Play kit: the length of each text, words a listing must not have, the size of each image, and the numbers
 * the listing gives, against the data of the app.
 *
 * usage: node store/check-kit.mjs
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { allKana } from '../artifacts/koto/src/data/kana.ts';
import { kanji } from '../artifacts/koto/src/data/kanji.ts';
import { VOICE_IDS } from '../artifacts/koto/src/data/voices.ts';

const at = file => fileURLToPath(new URL(file, import.meta.url));
const read = file => readFileSync(at(file), 'utf8').replaceAll('\r\n', '\n');
const app = file => read(`../artifacts/koto/src/${file}`);

let failures = 0;
function report(isOk, text) {
  if (!isOk) failures += 1;
  console.log(`${isOk ? 'ok  ' : 'FAIL'} ${text}`);
}

/** Affiliation, ranking and price claims, and promises nobody can prove. */
const FORBIDDEN = /\boficia(l|is)\b|\bofficial\b|\bo melhor\b|\bbest\b|nº ?1\b|#1|grátis|gratuit|\bfree\b|flu[eê]n|com\.pingo/i;
const FIELDS = [[/^## (Título|Title)/m, 30], [/^## (Descrição curta|Short)/m, 80], [/^## (Descrição completa|Full)/m, 4000], [/^## (Notas da versão|Release notes)/m, 500]];

const count = (text, pattern) => text.match(pattern)?.length ?? 0;
const steps = JSON.parse(app('data/path/outline.json')).reduce((sum, level) => sum + level.steps.length, 0);
const kanaModes = count(/type KanaTrainingMode =([^;]*);/.exec(app('types/kana.ts'))[1], /'/g) / 2;
const exams = count(app('data/mockExams.ts'), /slug: 'jlpt-/g);
const NUMBERS = {
  'listing-pt-BR.md': [[steps, 'trilha de N passos'], [allKana.length, 'completa: N kana'], [kanji.length, 'Treino de N kanji']],
  'listing-en.md': [[allKana.length, 'chart: N kana'], [kanji.length, 'Practice for N kanji']],
};
report(kanaModes === 7, `seven ways to practise kana: ${kanaModes}`);
report(exams === 5, `one exam for each of the five levels: ${exams}`);
report(VOICE_IDS.length === 4, `four voices: ${VOICE_IDS.length}`);

for (const [file, numbers] of Object.entries(NUMBERS)) {
  const markdown = read(file);
  for (const [heading, limit] of FIELDS) {
    const text = /```\n([\s\S]*?)\n```/.exec(markdown.slice(markdown.search(heading)))[1];
    const name = `${file}, ${heading.exec(markdown)[1]}`;
    report([...text].length <= limit, `${name}: ${[...text].length}/${limit}`);
    const forbidden = FORBIDDEN.exec(text);
    report(!forbidden, `${name}: ${forbidden ? `has "${forbidden[0]}"` : 'no forbidden word'}`);
  }
  for (const [number, sentence] of numbers) report(markdown.includes(sentence.replace('N', number)), `${file}: "${sentence.replace('N', number)}"`);
}

const PNG_RGB = 2;
function image(file, width, height, maxBytes) {
  const png = readFileSync(at(file));
  const [w, h, colour] = [png.readUInt32BE(16), png.readUInt32BE(20), png[25]];
  report(w === width && h === height && colour === PNG_RGB && statSync(at(file)).size <= maxBytes, `${file}: ${w}x${h}, ${Math.round(png.length / 1024)} KB${colour === PNG_RGB ? '' : ', with alpha or a palette'}`);
}
image('play-icon-512.png', 512, 512, 1024 ** 2);
for (const locale of ['pt-BR', 'en']) {
  image(`feature-graphic-${locale}.png`, 1024, 500, 15 * 1024 ** 2);
  const shots = readdirSync(at(`screenshots/${locale}`)).filter(name => name.endsWith('.png'));
  report(shots.length >= 4 && shots.length <= 8, `${locale}: ${shots.length} screenshots`);
  for (const name of shots) image(`screenshots/${locale}/${name}`, 1080, 1920, 8 * 1024 ** 2);
}
process.exitCode = failures ? 1 : 0;
