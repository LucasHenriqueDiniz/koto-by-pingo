import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { expect, it } from 'vitest';

/**
 * A class of ours that a screen uses and no stylesheet has: nothing else notices, and the thing loses its card, its
 * border or its place on the page. It happened to the links at the end of every lesson (#86).
 */
const SRC = path.resolve(import.meta.dirname, '..');
/** The prefixes of our own classes (docs/claude/brand.md); Tailwind's utilities have none of these. */
const OURS = /(?<![\w./-])(?:pl|k|pg|nb|jr|pe)-[a-z][\w-]*/g;

const files = readdirSync(SRC, { recursive: true, encoding: 'utf8' });
const read = (file: string) => readFileSync(path.join(SRC, file), 'utf8').replace(/\/\*[\s\S]*?\*\/|(?<!:)\/\/.*$/gm, '');

const css = files.filter(file => file.endsWith('.css')).map(read).join('\n');
const styled = new Set([...css.matchAll(/(?:\.|@utility |@keyframes )([a-z][\w-]*)/g)].map(match => match[1]));

it('styles every class of ours that a screen uses', () => {
  const missing = files
    .filter(file => file.endsWith('.tsx'))
    .flatMap(file => [...read(file).matchAll(OURS)]
      .map(match => match[0])
      // `jr-go-${kind}`: the end of the name is not in the text.
      .filter(name => !name.endsWith('-') && !styled.has(name))
      .map(name => `${name} (${file})`));
  expect([...new Set(missing)]).toEqual([]);
});
