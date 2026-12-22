import { getKanaProgress, getWordProgress, getExamAttempts, getSessions } from './progress.local';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? '';

export type GetToken = () => Promise<string | null>;

export interface SyncResult {
  ok: true;
  synced: { kana: number; words: number; exams: number; sessions: number };
}

export interface RemoteProgress {
  summary: Record<string, unknown> | null;
  wordProgress: unknown[];
  kanaAttempts: unknown[];
  exams: unknown[];
  sessions: unknown[];
}

async function authedFetch(path: string, getToken: GetToken, init: RequestInit = {}): Promise<Response> {
  const token = await getToken();
  if (!token) {
    throw new Error('User is not authenticated.');
  }

  const headers = new Headers(init.headers);
  headers.set('Authorization', `Bearer ${token}`);
  if (init.body) headers.set('Content-Type', 'application/json');

  const response = await fetch(`${API_BASE_URL}${path}`, { ...init, headers });

  // A wrong API_BASE_URL does not fail the way a broken request does, and that is the whole reason
  // this check exists. When the value is empty the request goes to this app's own origin, where the
  // SPA catch-all answers `200 text/html` for any unmatched path — so `response.ok` is true, every
  // status check downstream passes, and the failure only surfaces as `Unexpected token '<'` out of
  // `response.json()`. Naming the cause here costs one header read and saves that hunt.
  const contentType = response.headers.get('Content-Type') ?? '';
  if (!contentType.includes('application/json')) {
    throw new Error(
      `Expected JSON from ${API_BASE_URL || 'this origin'}${path} but got "${contentType || 'no content type'}" ` +
        `(HTTP ${response.status}). The API is a separate Worker: set VITE_API_BASE_URL to its URL at build time.`,
    );
  }

  return response;
}

/**
 * Kana attempts, or sessions, per request. The local history has thousands of each, the Worker refuses
 * more than 10,000 in one request, and the free Workers plan stops a request after 10 ms of CPU: 500
 * kana attempts take about 3 ms, 2,000 about 10.
 */
const ROWS_PER_REQUEST = 500;

function splitRows<T>(rows: T[], timeOf: (row: T) => string): T[][] {
  const parts: T[][] = [];
  let start = 0;
  while (start < rows.length) {
    let end = Math.min(start + ROWS_PER_REQUEST, rows.length);
    // Rows of the same millisecond stay together: the Worker tells two rows with the same key apart by
    // their order within one request.
    while (end < rows.length && timeOf(rows[end]) === timeOf(rows[end - 1])) end += 1;
    parts.push(rows.slice(start, end));
    start = end;
  }
  return parts;
}

/** Whether this device has anything `syncProgressToRemote` sends. Kanji, the path and the JLPT lists are not part of it. */
export function hasProgressToSync(): boolean {
  return (
    getKanaProgress().attempts.length > 0 ||
    getWordProgress().length > 0 ||
    getExamAttempts().length > 0 ||
    getSessions().length > 0
  );
}

/**
 * Pushes the local progress (kana, vocabulary, mock exams, sessions) to the user's Clerk account.
 * If it fails halfway, calling it again is safe: the Worker skips what it already has.
 *
 * Only what is still listed one by one goes. The device keeps the latest 5,000 kana attempts and 2,000
 * sessions (`KEEP` in progress.storage.ts), so an answer older than that which was never sent stays on
 * this device, as part of its totals.
 */
export async function syncProgressToRemote(getToken: GetToken, profile?: { displayName?: string; email?: string }): Promise<SyncResult> {
  const [firstKana = [], ...moreKana] = splitRows(getKanaProgress().attempts, attempt => attempt.timestamp);
  const [firstSessions = [], ...moreSessions] = splitRows(getSessions(), session => session.startedAt);

  const result = await postSync(getToken, {
    displayName: profile?.displayName,
    email: profile?.email,
    kana: firstKana,
    wordProgress: getWordProgress(),
    exams: getExamAttempts(),
    sessions: firstSessions,
  });

  for (const kana of moreKana) {
    const part = await postSync(getToken, { kana });
    result.synced.kana += part.synced.kana;
  }
  for (const sessions of moreSessions) {
    const part = await postSync(getToken, { sessions });
    result.synced.sessions += part.synced.sessions;
  }

  return result;
}

async function postSync(getToken: GetToken, payload: Record<string, unknown>): Promise<SyncResult> {
  const res = await authedFetch('/api/progress/sync', getToken, {
    method: 'POST',
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(`Failed to sync progress (HTTP ${res.status})`);
  }

  return res.json();
}

/** Fetches the progress stored in the user's Clerk account on D1. */
export async function fetchProgressFromRemote(getToken: GetToken): Promise<RemoteProgress | null> {
  const res = await authedFetch('/api/progress', getToken, { method: 'GET' });

  if (!res.ok) {
    throw new Error(`Failed to fetch remote progress (HTTP ${res.status})`);
  }

  return res.json();
}
