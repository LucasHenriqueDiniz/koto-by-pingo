# TODO — Feature: JLPT mock exams

**Status:** MVP implemented with a mini for each level, N5 to N1. Expansion planned.

---

## Current structure

- 5 mock exams, one mini for each level: 16 questions in N5 and N4, 12 in N3, N2 and N1
- Four sections in each: vocabulary, kana/kanji, grammar and reading
- A result screen with per-question review and explanations
- Attempts saved in localStorage, listed in the history on `/simulados` with date, score and right answers
- An exam left halfway is kept, and its page offers to continue it (`hooks/useExamRun.ts`)

---

## Breakdown by JLPT level

| Level | Target | Vocabulary | Kanji | Grammar |
|-------|--------|------------|-------|---------|
| N5 | beginner | ~800 words | ~100 | basic structures |
| N4 | elementary | ~1,500 words | ~300 | verb forms |
| N3 | intermediate | ~3,750 words | ~650 | complex structures |
| N2 | advanced | ~6,000 words | ~1,000 | advanced grammar |
| N1 | proficient | ~10,000 words | ~2,000 | native level |

---

## Sections in a full mock exam

Every real JLPT exam has 4 sections:

```ts
type SectionType = 'vocabulary' | 'grammar' | 'reading' | 'listening';
```

| Section | What it tests | Notes |
|---------|---------------|-------|
| Vocabulary | reading, meaning, contextual use | ✅ implemented |
| Grammar | particles, conjugation, structure | ✅ implemented (N5 to N1) |
| Reading | interpreting a Japanese text | ✅ implemented (N5 to N1) |
| Listening | audio recognition | 🔲 blocked on audio |

---

## Planned features

### Per-section timer
- [ ] A countdown per section (e.g. 25 min for vocabulary)
- [ ] A warning when 5 minutes are left
- [ ] Automatic submission when it expires
- [ ] Record the time spent per question

### Attempt history
- [x] List every mock exam taken, with date and score
- [ ] Compare performance across attempts
- [ ] An evolution chart per exam

### Review by mistake
- [ ] After the exam: filter down to the wrong answers
- [ ] A "redo only the mistakes" mode
- [ ] Save the troublesome questions

### Question bank
- [ ] A structure that holds >100 questions per level
- [ ] Topic tags (e.g. particles, verb tense, N3 reading)
- [ ] Difficulty per question (1–5)
- [ ] Random selection by difficulty

### Content import
- [ ] A JSON format for importing a question bank
- [ ] Schema validation
- [ ] An admin panel for managing questions (later)

---

## Next mock exams to author

| Exam | Priority | Expected questions |
|------|----------|--------------------|
| N5 Full | High | 35 questions, 3 sections |
| N4 Full | High | 35 questions, 3 sections |
| N5 Grammar | Medium | 15 questions |

---

## How to add questions

Edit `src/data/mockExams.ts`. Every text a learner reads is a `LocalizedText`, written in pt-BR and
in English (`types/exams.ts`); an option that is Japanese and reads the same in both uses
`sameInEveryLocale('は')`. The topic tags are product data and stay pt-BR:

```ts
{
  id: 'n5-qXX',
  type: 'vocabulary',
  prompt: { 'pt-BR': 'Pergunta aqui', en: 'Question here' },
  japaneseText: '漢字',
  reading: 'かんじ',
  options: [
    { id: 'a', text: { 'pt-BR': 'opção A', en: 'option A' } },
    { id: 'b', text: { 'pt-BR': 'opção B', en: 'option B' } },
    { id: 'c', text: { 'pt-BR': 'opção C', en: 'option C' } },
    { id: 'd', text: { 'pt-BR': 'opção D', en: 'option D' } },
  ],
  correctOptionId: 'a',
  explanation: { 'pt-BR': 'Explicação detalhada aqui.', en: 'A detailed explanation here.' },
  tags: ['vocabulário', 'n5'],
  difficulty: 2,
}
```

---

## Status

| Feature | Status |
|---------|--------|
| N5 Mini exam | ✅ implemented |
| N4 Mini exam | ✅ implemented |
| Per-section timer | not implemented |
| Full history | partial: a list with date, score and time on `/simulados`, in localStorage |
| Review by mistake | ✅ implemented |
| Question bank | minimal |
| N3, N2 and N1 mini exams | ✅ implemented |
