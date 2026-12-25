// Checks the learning data for what the TypeScript types cannot see: duplicate ids, links between
// files that point nowhere, exam answers that match no option. Needs no install: Node strips the
// types on import (.nvmrc pins a version that does), and the data files import only types or `.ts` paths.
//
//   node .claude/skills/learning-content/scripts/validate-content.mjs
//
// Exits 1 on any error. Warnings are links that could be added and do not fail the run.
// English coverage is a separate check: artifacts/koto/scripts/count-missing-translations.mjs.

import { readFile } from 'node:fs/promises';

const koto = new URL('../../../../artifacts/koto/', import.meta.url);
const load = path => import(new URL(`src/${path}`, koto).href);

const { vocabulary } = await load('data/vocabulary.ts');
const { kanji, KANJI_LEVELS, KANJI_LEVELS_AVAILABLE } = await load('data/kanji.ts');
const { allKana } = await load('data/kana.ts');
const { kanaWords } = await load('data/kanaWords.ts');
const { mockExams } = await load('data/mockExams.ts');
const { PATH_LEVELS } = await load('data/path/index.ts');
const { KANA_MNEMONICS } = await load('data/path/mnemonics.ts');
const labels = {
  'pt-BR': (await load('strings/pt-BR/vocabulary.ts')).vocabulary.categories,
  en: (await load('strings/en/vocabulary.ts')).vocabulary.categories,
};
const sitemap = await readFile(new URL('public/sitemap.xml', koto), 'utf8');

const errors = [];
const warnings = [];
const check = (ok, message) => { if (!ok) errors.push(message); };

function checkUnique(what, values) {
  const seen = new Set();
  for (const value of values) {
    check(!seen.has(value), `${what}: "${value}" appears more than once`);
    seen.add(value);
  }
}

const wordById = new Map(vocabulary.map(word => [word.id, word]));
const kanjiById = new Map(kanji.map(item => [item.id, item]));
const kanaById = new Map(allKana.map(item => [item.id, item]));
const KANA_ONLY = /^[\p{Script=Hiragana}\p{Script=Katakana}ー・\s]+$/u;

checkUnique('vocabulary id', vocabulary.map(word => word.id));
for (const word of vocabulary) {
  const at = `vocabulary ${word.id} ${word.japanese}`;
  check(/^v-\d{3}$/.test(word.id), `${at}: id is not v-NNN`);
  check(KANA_ONLY.test(word.kana), `${at}: kana "${word.kana}" has something other than kana`);
  check(KANJI_LEVELS.includes(word.level), `${at}: unknown level "${word.level}"`);
  for (const [locale, catalogue] of Object.entries(labels)) {
    check(Object.hasOwn(catalogue, word.category), `${at}: category "${word.category}" has no label in strings/${locale}/vocabulary.ts`);
  }
  for (const id of word.kanjiIds ?? []) {
    const item = kanjiById.get(id);
    check(item !== undefined, `${at}: kanjiIds has ${id}, which is not in kanji.ts`);
    if (item) check(word.japanese.includes(item.character), `${at}: kanjiIds has ${id} ${item.character}, which the word does not use`);
  }
  for (const item of kanji) {
    if (word.japanese.includes(item.character) && !word.kanjiIds?.includes(item.id)) {
      warnings.push(`${at}: uses ${item.character} (${item.id}) but kanjiIds does not list it`);
    }
  }
}

checkUnique('kanji id', kanji.map(item => item.id));
checkUnique('kanji character', kanji.map(item => item.character));
for (const item of kanji) {
  const at = `kanji ${item.id} ${item.character}`;
  check(/^kj-\d{3}$/.test(item.id), `${at}: id is not kj-NNN`);
  check(KANJI_LEVELS_AVAILABLE.includes(item.jlptLevel), `${at}: ${item.jlptLevel} is not in KANJI_LEVELS_AVAILABLE, so the app never offers it`);
  check(item.onyomi.length + item.kunyomi.length > 0, `${at}: no reading`);
  check((item.exampleWordIds?.length ?? 0) + (item.examples?.length ?? 0) > 0, `${at}: no example word`);
  for (const id of item.exampleWordIds ?? []) {
    const word = wordById.get(id);
    check(word !== undefined, `${at}: exampleWordIds has ${id}, which is not in vocabulary.ts`);
    if (word) check(word.japanese.includes(item.character), `${at}: exampleWordIds has ${id} ${word.japanese}, which does not use it`);
  }
  for (const example of item.examples ?? []) {
    check(example.japanese.includes(item.character), `${at}: example ${example.japanese} does not use it`);
    if (example.vocabId !== undefined) check(wordById.has(example.vocabId), `${at}: example vocabId ${example.vocabId} is not in vocabulary.ts`);
  }
}

checkUnique('kana id', allKana.map(item => item.id));
checkUnique('kana word id', kanaWords.map(word => word.id));
for (const word of kanaWords) {
  const spelled = word.kanaIds.map(id => kanaById.get(id)?.character ?? `<${id}?>`).join('');
  check(spelled === word.word, `kana word ${word.id}: kanaIds spell ${spelled}, the word is ${word.word}`);
}

const questions = mockExams.flatMap(exam => exam.sections.flatMap(section => section.questions));
checkUnique('exam slug', mockExams.map(exam => exam.slug));
// Saved attempts refer to question ids, so they must be unique across every exam.
checkUnique('exam question id', questions.map(question => question.id));
for (const exam of mockExams) {
  check(sitemap.includes(`/simulados/${exam.slug}</loc>`), `exam ${exam.slug}: not in public/sitemap.xml, so it is not prerendered`);
}
for (const question of questions) {
  const at = `exam question ${question.id}`;
  const ids = question.options.map(option => option.id);
  check(ids.length === 4, `${at}: ${ids.length} options, expected 4`);
  checkUnique(`${at} option id`, ids);
  check(ids.includes(question.correctOptionId), `${at}: correctOptionId "${question.correctOptionId}" matches no option`);
  for (const locale of ['pt-BR', 'en']) checkUnique(`${at} option text (${locale})`, question.options.map(option => option.text[locale]));
  check(question.explanation !== undefined, `${at}: no explanation`);
}

/** A sentence without its spaces and marks. */
const plain = text => text.replace(/[\s、。？！]/g, '');

// The learning path (/trilha): ids are URL segments, kana steps point at real kana, quizzes have one answer in range.
const pathSteps = PATH_LEVELS.flatMap(level => level.steps.map(step => ({ level, step })));
checkUnique('path level id', PATH_LEVELS.map(level => level.id));
checkUnique('path step id', pathSteps.map(({ step }) => step.id));
for (const id of Object.keys(KANA_MNEMONICS)) check(kanaById.has(id), `mnemonic ${id}: not a kana id in kana.ts`);
for (const { level, step } of pathSteps) {
  const at = `path step ${level.id}/${step.id}`;
  check(/^[a-z0-9-]+$/.test(step.id), `${at}: id is not a lowercase URL segment`);
  check(sitemap.includes(`/trilha/${level.id}/${step.id}</loc>`), `${at}: not in public/sitemap.xml, so it is not prerendered`);
  if (step.kind === 'kana') {
    check(step.kanaIds.length > 0, `${at}: no kana`);
    checkUnique(`${at} kana id`, step.kanaIds);
    for (const id of step.kanaIds) check(kanaById.has(id), `${at}: kana id ${id} is not in kana.ts`);
  } else {
    check(step.quiz.length >= 4, `${at}: ${step.quiz.length} quiz questions, expected at least 4`);
    checkUnique(`${at} quiz id`, step.quiz.map(q => q.id));
    const checks = step.blocks.flatMap(block => (block.kind === 'check' ? [block.question] : []));
    checkUnique(`${at} check id`, checks.map(q => q.id));
    for (const q of [...step.quiz, ...checks]) {
      check(q.explanation.trim().length > 0, `${at} ${q.id}: no explanation`);
      if (/[\u4e00-\u9fff]/.test(q.spoken?.japanese ?? '')) check(q.spoken.reading, `${at} ${q.id}: spoken has kanji and no reading`);
      if ('pieces' in q) {
        check(q.pieces.length >= 2, `${at} ${q.id}: nothing to put in order`);
        checkUnique(`${at} ${q.id} piece`, [...q.pieces, ...q.extra]);
        for (const order of q.also ?? []) check(order.every(piece => q.pieces.includes(piece)) && new Set(order).size === order.length, `${at} ${q.id}: another sentence with other pieces`);
        const said = q.spoken?.reading ?? q.spoken?.japanese;
        check(said && plain(said) === plain(q.pieces.join('')), `${at} ${q.id}: spoken is not the sentence of the pieces`);
        continue;
      }
      check(q.options.length >= 2 && q.options.length <= 4, `${at} ${q.id}: ${q.options.length} options`);
      check(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `${at} ${q.id}: answer ${q.answer} is out of range`);
      for (const locale of ['pt-BR', 'en']) checkUnique(`${at} ${q.id} option (${locale})`, q.options.map(o => o[locale]));
    }
    for (const { sentence, stops } of step.blocks.filter(block => block.kind === 'walk')) {
      const walk = `${at} walk ${sentence.japanese}`;
      check(plain(sentence.reading ?? sentence.japanese) === plain(stops.filter(stop => stop.role !== 'hidden').map(stop => stop.words).join('')), `${walk}: the stops are not the sentence`);
      check(stops.at(-1).role === 'arrival', `${walk}: it does not end at an arrival`);
      for (const stop of stops) if (stop.sign) check(stop.words.endsWith(stop.sign), `${walk}: ${stop.words} does not end with its sign`);
    }
  }
}
// Every basic kana gets a mnemonic: the path teaches them one by one.
for (const item of allKana.filter(k => k.group === 'basic')) check(Object.hasOwn(KANA_MNEMONICS, item.id), `kana ${item.id}: no mnemonic`);

console.log(`${vocabulary.length} words, ${kanji.length} kanji, ${allKana.length} kana, ${kanaWords.length} kana words, ${mockExams.length} exams with ${questions.length} questions, ${pathSteps.length} path steps`);
for (const message of warnings) console.log(`warning  ${message}`);
for (const message of errors) console.log(`error    ${message}`);
console.log(`${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length === 0 ? 0 : 1);
