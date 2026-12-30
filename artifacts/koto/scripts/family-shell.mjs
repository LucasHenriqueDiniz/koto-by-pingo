/**
 * The Pingo family's shell: the bar on top, the area's tag and its menu, the tab bar, and the list of the areas. It is
 * written in the `concursos-app` repo (public/site/family/) and published with pingoestudos.com; this site keeps a
 * copy, so that the header never waits for another address.
 *
 *   node scripts/family-shell.mjs                  brings the copy up to date
 *   node scripts/family-shell.mjs --check          fails when the copy is not what the family publishes
 *   ... --from <folder>                            the same with a checkout of the family, before it is on the air
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const FAMILY = 'https://pingoestudos.com/site/family';
const FILES = {
  'areas.json': 'src/family/areas.json',
  'shell.css': 'src/family/shell.css',
  'head-96.webp': 'public/pingo-head-96.webp',
};

const args = process.argv.slice(2);
const check = args.includes('--check');
const from = args.includes('--from') ? args[args.indexOf('--from') + 1] : FAMILY;
if (!from) throw new Error('--from needs a folder');

/**
 * What the family has now, or null when its site is down: that is no reason to fail a check. A file that is not at its
 * address is one, or a move would leave the copy behind with nobody told. The query is new each time, because
 * Cloudflare keeps the file for a day and would answer with the one from before the last publication.
 */
async function published(name) {
  if (!from.startsWith('https://')) return readFile(path.join(from, name));
  const url = `${from}/${name}`;
  const response = await fetch(`${url}?at=${Date.now()}`, { signal: AbortSignal.timeout(20_000) }).catch(error => ({ ok: false, status: 503, statusText: error.message }));
  if (response.ok && !response.headers.get('content-type')?.startsWith('text/html')) return Buffer.from(await response.arrayBuffer());
  if (response.status < 500) throw new Error(`${url} is not there: it answered ${response.status}`);
  console.warn(`${url} answered ${response.status} ${response.statusText}`);
  return null;
}

const stale = [];
let missing = 0;
for (const [name, copy] of Object.entries(FILES)) {
  const at = new URL(`../${copy}`, import.meta.url);
  const now = await published(name);
  if (!now) {
    missing += 1;
    continue;
  }
  if (now.equals(await readFile(at).catch(() => Buffer.alloc(0)))) continue;
  stale.push(copy);
  if (!check) await writeFile(at, now);
}

if (missing > 0) console.warn(`${missing} of ${Object.keys(FILES).length} files could not be compared.`);
if (!check) {
  console.log(stale.length > 0 ? `Updated: ${stale.join(', ')}. Look at the header before you commit.` : 'Nothing to update.');
  if (missing > 0) process.exitCode = 1;
} else if (stale.length > 0) {
  console.error(`The family's shell changed: ${stale.join(', ')}. Run: pnpm --filter @workspace/koto run family:update`);
  process.exitCode = 1;
} else if (missing === 0) {
  console.log('The copy is what the family publishes.');
}
