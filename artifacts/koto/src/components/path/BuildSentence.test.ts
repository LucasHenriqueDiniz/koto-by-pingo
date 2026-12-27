import { expect, it } from 'vitest';
import { build } from '../../data/path/write';
import { isBuilt } from './BuildSentence';

const question = build('q', ['', ''], ['へやに', 'テレビが', 'あります。'], ['テレビを'], '', { also: [['テレビが', 'へやに', 'あります。']] });

it('takes the sentence, and any other order that is right', () => {
  expect(isBuilt(question, ['へやに', 'テレビが', 'あります。'])).toBe(true);
  expect(isBuilt(question, ['テレビが', 'へやに', 'あります。'])).toBe(true);
});

it('refuses a wrong piece, a missing one and one too many', () => {
  expect(isBuilt(question, ['へやに', 'テレビを', 'あります。'])).toBe(false);
  expect(isBuilt(question, ['へやに', 'テレビが'])).toBe(false);
  expect(isBuilt(question, ['へやに', 'テレビが', 'テレビを', 'あります。'])).toBe(false);
});
