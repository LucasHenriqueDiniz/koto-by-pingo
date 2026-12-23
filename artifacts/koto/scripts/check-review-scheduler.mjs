// Checks the spaced-review scheduler (src/services/review/leitner.ts) against a fixed sequence of
// answers and dates. Run: node artifacts/koto/scripts/check-review-scheduler.mjs
// Plain Node runs the .ts file directly (type stripping); leitner.ts imports nothing.
import assert from 'node:assert/strict';

const leitner = await import(new URL('../src/services/review/leitner.ts', import.meta.url).href);
const { addDays, answerCard, dateKey, boxCounts, deckStats, dueCards, newCard, unseenCards, INTERVAL_DAYS, MAX_BOX, LEARNED_BOX } = leitner;

assert.deepEqual([...INTERVAL_DAYS], [0, 1, 3, 7, 16, 35, 90]);
assert.equal(addDays('2026-12-31', 1), '2027-01-01');
assert.equal(addDays('2028-02-28', 1), '2028-02-29');
assert.equal(dateKey(new Date(2026, 0, 5)), '2026-01-05');

// A new card answered right or wrong ends in box 1, due the next day.
const day0 = '2026-12-13';
assert.deepEqual(answerCard(newCard(day0), true, day0), { box: 1, due: '2026-12-14', seen: 1, lapses: 0 });
assert.deepEqual(answerCard(newCard(day0), false, day0), { box: 1, due: '2026-12-14', seen: 1, lapses: 0 });

// Right answers on each due date climb the boxes with the planned intervals.
let card = answerCard(newCard(day0), true, day0);
const expected = [
  [2, '2026-12-17'],
  [3, '2026-12-24'],
  [4, '2027-01-09'],
  [5, '2027-02-13'],
  [6, '2027-05-14'],
  [6, '2027-08-12'],
];
for (const [box, due] of expected) {
  card = answerCard(card, true, card.due);
  assert.equal(card.box, box);
  assert.equal(card.due, due);
}
assert.equal(card.box, MAX_BOX);
assert.equal(card.lapses, 0);

// A wrong answer sends a learned card back to box 1, due the next day, and counts a lapse.
card = answerCard(card, false, '2027-08-12');
assert.deepEqual(card, { box: 1, due: '2027-08-13', seen: 8, lapses: 1 });
// A wrong answer in box 1 is not a lapse.
assert.equal(answerCard(card, false, '2027-08-13').lapses, 1);

// Due and unseen cards, and the deck counts.
const cards = {
  'w:1': { box: 1, due: '2026-12-14', seen: 1, lapses: 0 },
  'w:2': { box: 3, due: '2026-12-13', seen: 3, lapses: 0 },
  'w:3': { box: 4, due: '2026-12-20', seen: 4, lapses: 0 },
};
const ids = ['w:1', 'w:2', 'w:3', 'w:4', 'w:5'];
assert.deepEqual(dueCards(cards, ids, '2026-12-13'), ['w:2']);
assert.deepEqual(dueCards(cards, ids, '2026-12-14'), ['w:2', 'w:1']);
assert.deepEqual(unseenCards(cards, ids, 10), ['w:4', 'w:5']);
assert.deepEqual(deckStats(cards, ids, '2026-12-14'), { total: 5, started: 3, learned: 2, due: 2 });
assert.equal(LEARNED_BOX, 3);

// The boxes count only the cards asked for, and a new card is in none.
assert.deepEqual(
  boxCounts({ a: { ...newCard(day0), box: 1 }, b: { ...newCard(day0), box: 6 }, c: { ...newCard(day0), box: 1 }, d: newCard(day0) }, ['a', 'b', 'd', 'e']),
  [1, 0, 0, 0, 0, 1],
);

console.log('review scheduler: all checks pass');
