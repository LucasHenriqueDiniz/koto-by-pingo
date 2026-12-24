import { expect, it } from 'vitest';
import { stepGlyph, stepGlyphLines } from './glyph';
import { outlineSteps } from './outline';

it('draws every step of the path with a piece of Japanese', () => {
  for (const { step } of outlineSteps()) expect(stepGlyph(step), step.id).not.toBe('');
});

it('draws a kana step with its first kana, and a lesson with what it teaches', () => {
  const glyph = (id: string) => stepGlyph(outlineSteps().find(({ step }) => step.id === id)!.step);
  expect([glyph('hiragana-1'), glyph('hiragana-sinais'), glyph('perguntas-e-negacao'), glyph('forma-ta')]).toEqual(['あ', 'が', 'か', 'た']);
});

it('knows where to cut every piece too long for one line of the square', () => {
  for (const { step } of outlineSteps()) {
    const lines = stepGlyphLines(step);
    expect(lines.join(''), step.id).toBe(stepGlyph(step));
    expect(Math.max(...lines.map(line => [...line].length)), step.id).toBeLessThanOrEqual(3);
  }
});
