import { beforeEach, describe, expect, it, vi } from 'vitest';
// The Worker's own rules, so a limit that changes there fails here.
import { syncPayloadSchema } from '../../../../../cloudflare/api/schemas';
import { FakeStorage } from '../../test/fakeStorage';
import weekOfPractice from '../../test/progress-2026-12.json';

type Payload = { kana?: { timestamp: string }[]; sessions?: { module: string; startedAt: string }[]; wordProgress?: unknown[]; exams?: unknown[] };

/** Opens the app on `content` and answers its requests as the Worker does. */
async function open(content: Record<string, unknown>) {
  vi.resetModules();
  vi.stubGlobal('localStorage', new FakeStorage(content));
  const sent: Payload[] = [];
  vi.stubGlobal('fetch', async (_url: string, init: { body: string }) => {
    const parsed = syncPayloadSchema.safeParse(JSON.parse(init.body));
    if (!parsed.success) return Response.json({ error: 'invalid' }, { status: 400 });
    const body = parsed.data as Payload;
    sent.push(body);
    const synced = {
      kana: body.kana?.length ?? 0,
      words: body.wordProgress?.length ?? 0,
      exams: body.exams?.length ?? 0,
      sessions: body.sessions?.length ?? 0,
    };
    return Response.json({ ok: true, synced });
  });
  return { ...(await import('./progress.remote')), sent };
}

const token = async () => 'token';

beforeEach(() => vi.unstubAllGlobals());

describe('syncProgressToRemote', () => {
  it('sends more than 10,000 sessions, in parts the Worker takes', async () => {
    const sessions = Array.from({ length: 10_001 }, (_, i) => {
      const startedAt = new Date(Date.UTC(2026, 0, 1, 12, i)).toISOString();
      return { id: `s${i}`, module: 'kana', startedAt, endedAt: startedAt, itemsCount: 3, correctCount: 2 };
    });
    // Two sessions that began together stay in one request, on the edge of a part.
    sessions[500] = { ...sessions[500], module: 'kanji', startedAt: sessions[499].startedAt };
    const { syncProgressToRemote, sent } = await open({ 'koto:sessions': sessions });

    const result = await syncProgressToRemote(token);
    expect(result.synced.sessions).toBe(10_001);
    expect(sent.flatMap(body => body.sessions ?? []).map(s => s.startedAt)).toEqual(sessions.map(s => s.startedAt));
    expect(sent[0].sessions).toHaveLength(501);
    expect(Math.max(...sent.map(body => body.sessions?.length ?? 0))).toBe(501);
  });

  it('sends a session stored once per answer as one, and the rest of the week as it is', async () => {
    const { syncProgressToRemote } = await open(weekOfPractice);
    expect((await syncProgressToRemote(token)).synced).toEqual({ kana: 35, words: 12, exams: 1, sessions: 6 });
  });
});

describe('hasProgressToSync', () => {
  it.each<[boolean, (keyof typeof weekOfPractice)[]]>([
    [true, ['koto:kana_progress']],
    [true, ['koto:word_progress']],
    [true, ['koto:exam_attempts']],
    [true, ['koto:sessions']],
    [false, ['koto:kanji_progress', 'koto:path_progress', 'koto:review_cards']],
    [false, []],
  ])('is %s when all there is is %j', async (expected, keys) => {
    const content = Object.fromEntries(keys.map(key => [key, weekOfPractice[key]]));
    expect((await open(content)).hasProgressToSync()).toBe(expected);
  });
});
