// Counts learning content that has no English: items without a non-empty `meaningEn` in the kana,
// kana-word, kanji and vocabulary data, and mock-exam texts without a non-empty `en`. The types make
// both fields required, so tsc already refuses a missing one; this also catches an empty string.
// Exits 1 when anything is missing (plan play-app, slice 7).
//
//   node scripts/count-missing-translations.mjs
//
// Node 24 strips the TypeScript types when importing the data files.

const { allKana } = await import('../src/data/kana.ts');
const { kanaWords } = await import('../src/data/kanaWords.ts');
const { kanji } = await import('../src/data/kanji.ts');
const { vocabulary } = await import('../src/data/vocabulary.ts');
const { mockExams } = await import('../src/data/mockExams.ts');

const hasEnglish = item => typeof item.meaningEn === 'string' && item.meaningEn.trim() !== '';

function count(label, items) {
  const missing = items.filter(item => !hasEnglish(item));
  return { label, total: items.length, missing: missing.length, sample: missing.slice(0, 3).map(i => i.meaningPt) };
}

const examTexts = [];
for (const exam of mockExams) {
  examTexts.push(exam.title, exam.description);
  for (const section of exam.sections) {
    examTexts.push(section.title);
    for (const question of section.questions) {
      examTexts.push(question.prompt, ...question.options.map(option => option.text));
      if (question.explanation !== undefined) examTexts.push(question.explanation);
    }
  }
}
const isLocalized = text => typeof text === 'object' && text !== null
  && typeof text.en === 'string' && text.en.trim() !== ''
  && typeof text['pt-BR'] === 'string' && text['pt-BR'].trim() !== '';

const rows = [
  count('kana.ts examples', allKana.flatMap(item => item.examples ?? [])),
  count('kanaWords.ts', kanaWords),
  count('kanji.ts kanji', kanji),
  count('kanji.ts inline examples', kanji.flatMap(item => item.examples ?? [])),
  count('vocabulary.ts words', vocabulary),
  count('vocabulary.ts examples', vocabulary.flatMap(word => word.examples ?? [])),
  { label: 'mockExams.ts texts', total: examTexts.length, missing: examTexts.filter(t => !isLocalized(t)).length, sample: [] },
];

let missing = 0;
for (const row of rows) {
  missing += row.missing;
  const sample = row.sample.length ? `  e.g. ${row.sample.join(', ')}` : '';
  console.log(`${row.label.padEnd(26)} ${String(row.total).padStart(4)} items, ${row.missing} without English${sample}`);
}
console.log(`total without English: ${missing}`);
process.exit(missing === 0 ? 0 : 1);
