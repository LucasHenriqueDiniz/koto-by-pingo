// What the app reads aloud, in one list: the first step of recording the voices (README.md).
//   node scripts/voices/texts.mjs lessons <file.json>     the kana, the words and the sentences of the lessons
//   node scripts/voices/texts.mjs jlpt <file.json>        the words and kanji of the JLPT lists that the lessons do not have
// Every `speak(` of the app takes its text from one of the places below.
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const app = path.resolve(here, '../../artifacts/koto');
const [set, output] = process.argv.slice(2);
if (!['lessons', 'jlpt'].includes(set) || !output) throw new Error('usage: node scripts/voices/texts.mjs lessons|jlpt <file.json>');

const vite = await import(pathToFileURL(path.join(path.dirname(createRequire(`${app}/package.json`).resolve('vite/package.json')), 'dist/node/index.js')).href);
const server = await vite.createServer({
  configFile: false, root: app, logLevel: 'error', appType: 'custom', optimizeDeps: { noDiscovery: true },
  server: { middlewareMode: true, hmr: false, watch: null, ws: false }, resolve: { alias: { '@': `${app}/src` } },
});
const load = file => server.ssrLoadModule(`/src/${file}`);
const { voiceFile } = await load('services/voice/voiceFile.ts');
const kanji = JSON.parse(readFileSync(path.join(here, 'kanji.json'), 'utf8'));

const lines = new Map();
/** `source` is what the voices read: with kanji whenever there is one, because the pitch of a word comes from it. */
const add = (from, kind, say, written = say) => {
  const spoken = { say: say.replace(/\s+/g, ''), written: written.replace(/\s+/g, '') };
  const id = voiceFile(spoken);
  const known = lines.get(id);
  if (known && kind !== 'kana' && known.kind !== 'kana' && (known.say !== spoken.say || known.written !== spoken.written)) throw new Error(`two texts with the name ${id}: ${known.say}, ${spoken.say}`);
  if (!known) lines.set(id, { id, from, kind, ...spoken, source: kanji[spoken.written] ?? spoken.written });
};

const lessons = async () => {
  const { allKana } = await load('data/kana.ts');
  const { kanaWords } = await load('data/kanaWords.ts');
  const { vocabulary } = await load('data/vocabulary.ts');
  const { kanji: cards } = await load('data/kanji.ts');
  const { exampleOf } = await load('data/kanjiExamples.ts');
  const { LANDING_WORDS } = await load('data/landingWords.ts');
  const { allPathSteps } = await load('data/path/index.ts');
  const { VOICE_SAMPLE } = await load('data/voices.ts');
  add('sample', 'sentence', VOICE_SAMPLE.say, VOICE_SAMPLE.written);
  for (const kana of allKana) add('kana', 'kana', kana.character);
  for (const kana of allKana) for (const example of kana.examples ?? []) add('kana', 'word', example.word);
  for (const word of kanaWords) add('kana', 'word', word.word);
  for (const { kana, word } of LANDING_WORDS) add('landing', 'word', kana, word);
  for (const word of vocabulary) add('vocabulary', 'word', word.kana, word.japanese);
  for (const example of cards.map(exampleOf)) if (example) add('kanji', 'word', example.reading, example.japanese);
  for (const { level, step } of allPathSteps()) {
    const visit = value => {
      if (Array.isArray(value)) return value.forEach(visit);
      if (value === null || typeof value !== 'object') return;
      if (value.kind === 'examples') for (const example of value.items) add(level.id, /[。？！]$/.test(example.japanese) ? 'sentence' : 'word', example.reading ?? example.japanese, example.japanese);
      // What a lesson of the walk says (types/path.ts): the sentence, the answer of a question, a number.
      const sound = ({ japanese, reading = japanese }) => add(level.id, /[。？！]$/.test(japanese) ? 'sentence' : 'word', reading, japanese);
      if (value.kind === 'walk') sound(value.sentence);
      if (value.kind === 'numbers') value.items.forEach(({ japanese, written = japanese }) => sound({ japanese: written, reading: japanese }));
      if (value.spoken) sound(value.spoken);
      Object.values(value).forEach(visit);
    };
    visit(step);
  }
};

await lessons();
if (set === 'jlpt') {
  const inLessons = new Set(lines.keys());
  const { JLPT_LISTS, loadJlptList } = await load('data/jlptLists.ts');
  const { kanjiSpoken } = await load('utils/jlpt.ts');
  for (const { level } of JLPT_LISTS) {
    const list = await loadJlptList(level);
    for (const word of list.words) add(level, 'word', word.kana, word.written);
    for (const { say, written } of list.kanji.map(kanjiSpoken)) add(level, 'kanji', say, written);
  }
  for (const id of inLessons) lines.delete(id);
}
await server.close();
writeFileSync(output, `[\n${[...lines.values()].map(line => JSON.stringify(line)).join(',\n')}\n]\n`);
const count = {};
for (const { kind } of lines.values()) count[kind] = (count[kind] ?? 0) + 1;
console.log(`${lines.size} texts`, count);
process.exit(0);
