import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { LocaleProvider } from '../../contexts/LocaleContext';
import { ChoiceList } from './ChoiceList';

const choices = ['a', 'i', 'u', 'e'].map(id => ({ id, label: id, 'data-testid': id }));

/** The options as one server render draws them, which needs no DOM. */
function options(selectedId: string | null, correctId?: string) {
  const list = createElement(ChoiceList, { legend: '?', choices, selectedId, correctId, onPick: () => {} });
  const html = renderToString(createElement(LocaleProvider, { initialLocale: 'pt-BR', deviceLanguages: [], children: list }));
  return [...html.matchAll(/<button[^>]*>/g)].map(([button]) => ({
    disabled: button.includes(' disabled=""'),
    mark: /data-mark="(\w+)"/.exec(button)?.[1],
  }));
}

describe('the options of a question', () => {
  it('can all be picked before the answer, and give nothing away', () => {
    expect(options(null, 'a')).toEqual(Array(4).fill({ disabled: false, mark: undefined }));
  });

  it('lock at the first answer, and say which was right and which was picked', () => {
    expect(options('i', 'a')).toEqual(['correct', 'wrong', 'faded', 'faded'].map(mark => ({ disabled: true, mark })));
  });

  it('lock with no mark where the right one is not shown', () => {
    expect(options('i')).toEqual(Array(4).fill({ disabled: true, mark: undefined }));
  });
});
