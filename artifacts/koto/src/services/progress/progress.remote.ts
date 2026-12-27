import { changesSince, eraseBefore, isEmpty, progressOf, type AccountAnswer, type Changes, type Progress, type ResetScope } from './progress.merge';
import {
  fingerprint,
  getAccountLink,
  getPendingResets,
  isSomeoneElses,
  joinWith,
  progressOwner,
  readProgress,
  removePendingReset,
  setAccountLink,
  setSignedInUser,
  storeProgress,
} from './progress.storage';

/**
 * Keeps this device's progress and the account's the same: reads the account, joins the two
 * (`progress.merge.ts`), stores the result here and sends what the account is missing.
 *
 * Any step may fail or be repeated. A write names the revision of the account it was made on, and the
 * Worker refuses it when another device wrote in between; then this starts over from reading. What was
 * practised is in the browser before any of this, so the internet going away only delays it.
 */

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? '';

export type GetToken = () => Promise<string | null>;

export interface SyncStatus {
  state: 'idle' | 'syncing' | 'saved' | 'error' | 'someone-elses';
  /** The last time this device and the account were equal, as an ISO date. */
  savedAt?: string;
}

/**
 * Rows per request. The free Workers plan stops a request at 10 ms of CPU, and a first sync can have
 * thousands of rows.
 */
const ROWS_PER_REQUEST = 1_000;
/** Times to start over when other devices keep writing in between. */
const ATTEMPTS = 5;
const TIMEOUT_MS = 30_000;
/** The browser takes a request that outlives the page only up to 64 KB. */
const KEEPALIVE_CHARS = 20_000;

let account: { userId: string; getToken: GetToken } | null = null;
/** What the account has at `revision`, as this tab last saw it: later practice is sent without reading it all again. */
let known: { userId: string; revision: number; progress: Progress } | null = null;
let running: Promise<void> | null = null;
let queued: { check: boolean; join: boolean } | null = null;

let status: SyncStatus = { state: 'idle' };
const listeners = new Set<() => void>();

export function getSyncStatus(): SyncStatus {
  return status;
}

export function onSyncStatus(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function setStatus(state: SyncStatus['state']): void {
  const link = getAccountLink();
  status = { state, ...(account && link?.userId === account.userId && link.savedAt ? { savedAt: link.savedAt } : {}) };
  for (const listener of listeners) listener();
}

/**
 * Says who is signed in. Null signs out: nothing is sent any more, and the progress stays on the device. While
 * the session is `checking`, which with no internet is for ever, something erased here still has to reach the
 * account this device is linked to.
 */
export function setAccount(next: { userId: string; getToken: GetToken } | null, checking = false): void {
  if (next?.userId !== account?.userId) {
    known = null;
    // What the last person asked for, `join` above all, is not the next one's wish.
    queued = null;
  }
  account = next && { userId: next.userId, getToken: () => tokenOf(next) };
  setSignedInUser(next?.userId ?? (checking ? getAccountLink()?.userId ?? null : null));
  if (!next) setStatus('idle');
}

/** The session's token, or null when it is already somebody else's: Clerk may change the session before the page hears of it. */
async function tokenOf({ userId, getToken }: { userId: string; getToken: GetToken }): Promise<string | null> {
  const token = await getToken();
  const payload = token?.split('.')[1];
  if (!payload) return token;
  const { sub } = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/'))) as { sub?: string };
  return sub === userId ? token : null;
}

/**
 * Joins this device and the account. With `check`, it also looks for what other devices sent; without it,
 * an account this tab already knows is only written to. With `join`, the learner said that the progress
 * here, last sent to another account, is theirs too. It never throws: `getSyncStatus` tells how it went.
 */
export function syncProgress({ check = false, join = false }: { check?: boolean; join?: boolean } = {}): Promise<void> {
  if (running) {
    queued = { check: check || (queued?.check ?? false), join: join || (queued?.join ?? false) };
    return running;
  }
  running = (async () => {
    let next: typeof queued = { check, join };
    while (next && account) {
      queued = null;
      await syncOnce(account, next);
      next = queued;
    }
  })().finally(() => {
    running = null;
  });
  return running;
}

async function syncOnce(who: NonNullable<typeof account>, { check, join }: { check: boolean; join: boolean }): Promise<void> {
  if (!join && isSomeoneElses(who.userId) && !isEmpty(readProgress())) {
    setStatus('someone-elses');
    return;
  }
  setStatus('syncing');
  if (check) known = null;
  try {
    for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
      if (account?.userId !== who.userId) return;
      if (await joinOnce(who)) {
        if (account?.userId === who.userId) setStatus('saved');
        return;
      }
      known = null;
    }
    throw new Error('Other devices kept changing the account.');
  } catch (error) {
    known = null;
    console.warn('The progress was not synced:', error);
    if (account?.userId === who.userId) setStatus('error');
  }
}

/** One round: false when the account, or what is stored here, changed on the way and it has to start over. */
async function joinOnce({ userId, getToken }: NonNullable<typeof account>): Promise<boolean> {
  /** Something here was erased, or somebody else signed in, while a request was out. */
  const interrupted = () => account?.userId !== userId || getPendingResets().some(r => r.userId === userId);

  await sendResets(userId, getToken);

  let link = getAccountLink();
  if (link?.userId !== userId) link = null;
  if (known && (known.userId !== userId || known.revision !== link?.revision)) known = null;

  if (!known) {
    const before = readProgress();
    const upToDate = link?.print && link.print === fingerprint(before) ? link.revision : null;
    const answer = await readAccount(getToken, upToDate);
    if (interrupted()) return false;
    if ('unchanged' in answer) {
      known = { userId, revision: answer.revision, progress: before };
    } else {
      eraseWhatWasErased(userId, answer);
      known = { userId, revision: answer.revision, progress: progressOf(answer) };
      link = { userId, revision: answer.revision, resets: answer.resets, print: null, ...(link?.savedAt ? { savedAt: link.savedAt } : {}) };
      setAccountLink(link);
    }
  }

  // Joined even when only writing: a page may have stored over a record that came from the account.
  const theirs = known;
  const joined = joinWith(readProgress(), theirs.progress);
  // A browser with no room for all of it still sends what it has.
  const stored = storeProgress(joined);
  const print = stored ? fingerprint(readProgress()) : null;

  let { revision } = theirs;
  for (const changes of changesSince(joined, theirs.progress, ROWS_PER_REQUEST)) {
    const next = await writeAccount(getToken, revision, changes);
    if (next === null || interrupted()) return false;
    revision = next;
  }
  known = stored ? { userId, revision, progress: joined } : null;
  setAccountLink({ userId, revision, resets: getAccountLink()?.resets ?? {}, print, savedAt: new Date().toISOString() });
  return true;
}

/** Tells the account what was erased here, with how long ago: this device's clock may be wrong. */
async function sendResets(userId: string, getToken: GetToken): Promise<void> {
  for (const reset of getPendingResets().filter(r => r.userId === userId)) {
    known = null;
    const age = Math.max(0, Date.now() - Date.parse(reset.at)) || 0;
    const response = await authedFetch(`/api/progress/reset?scope=${reset.scope}&age=${age}`, getToken, { method: 'DELETE' });
    const { resetAt } = (await response.json()) as { resetAt: string };
    // This device already did it: what it has now is from after.
    const link = getAccountLink();
    const mine = link?.userId === userId ? link : null;
    // No revision: another tab must not go on from what it saw before the reset.
    setAccountLink({ userId, revision: -1, resets: { ...mine?.resets, [reset.scope]: resetAt }, print: null });
    removePendingReset(reset);
  }
}

/** Erases here what the learner erased on another device since this one last looked. */
function eraseWhatWasErased(userId: string, { resets, now }: AccountAnswer): void {
  // Progress that was never sent to an account is not what they erased.
  const owner = progressOwner();
  if (owner !== userId && owner !== 'unknown') return;
  const seen = getAccountLink()?.resets ?? {};
  // The account dates the reset by its clock, and this device its practice by its own.
  const ahead = Date.now() - Date.parse(now);
  for (const scope of ['all', 'kana', 'kanji'] satisfies ResetScope[]) {
    const at = resets[scope];
    if (!at || at === seen[scope]) continue;
    const here = new Date(Date.parse(at) + (Math.abs(ahead) > 120_000 ? ahead : 0));
    if (!storeProgress(eraseBefore(readProgress(), scope, here, new Date()))) throw new Error('The browser refused to store the progress.');
  }
}

// ---------- REQUESTS ----------
async function readAccount(getToken: GetToken, since: number | null): Promise<AccountAnswer | { revision: number; unchanged: true }> {
  const response = await authedFetch(`/api/account/progress${since === null ? '' : `?since=${since}`}`, getToken, { cache: 'no-store' });
  return response.json();
}

/** The account's new revision, or null when it is no longer at `baseRevision`. */
async function writeAccount(getToken: GetToken, baseRevision: number, changes: Changes): Promise<number | null> {
  const body = JSON.stringify({ baseRevision, ...changes });
  const response = await authedFetch('/api/account/progress', getToken, { method: 'POST', body, keepalive: body.length < KEEPALIVE_CHARS }, [409]);
  if (response.status === 409) return null;
  return ((await response.json()) as { revision: number }).revision;
}

/** Throws on any answer that is neither a success nor in `expected`. */
async function authedFetch(path: string, getToken: GetToken, init: RequestInit, expected: number[] = []): Promise<Response> {
  const token = await getToken();
  if (!token) throw new Error('User is not authenticated.');

  const headers = new Headers(init.headers);
  headers.set('Authorization', `Bearer ${token}`);
  if (init.body) headers.set('Content-Type', 'application/json');

  const response = await fetch(`${API_BASE_URL}${path}`, { ...init, headers, signal: AbortSignal.timeout?.(TIMEOUT_MS) });

  // A wrong API_BASE_URL can answer like a good one: when the value is empty the request goes to this
  // app's own origin, which on a local server gives `200 text/html` for any path. `response.ok` is true
  // then, and the failure only surfaces as `Unexpected token '<'` out of `response.json()`. Naming the
  // cause here costs one header read and saves that hunt.
  const contentType = response.headers.get('Content-Type') ?? '';
  if (!contentType.includes('application/json')) {
    throw new Error(
      `Expected JSON from ${API_BASE_URL || 'this origin'}${path} but got "${contentType || 'no content type'}" ` +
        `(HTTP ${response.status}). The API is a separate Worker: set VITE_API_BASE_URL to its URL at build time.`,
    );
  }
  if (!response.ok && !expected.includes(response.status)) throw new Error(`${path} answered HTTP ${response.status}.`);
  return response;
}
