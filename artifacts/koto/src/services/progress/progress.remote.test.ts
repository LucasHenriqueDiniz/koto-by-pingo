import { beforeEach, describe, expect, it, vi } from 'vitest';
// The Worker itself, on SQLite over the real migrations: what the two sides expect of each other is tested here.
import worker from '../../../../../cloudflare/api/index';
import { testDatabase } from '../../../../../cloudflare/api/testing/database';
import { contentOf, FakeStorage } from '../../test/fakeStorage';
import weekOfPractice from '../../test/progress-2026-12.json';

const NOON = Date.parse('2026-12-27T15:00:00.000Z');
const DAY = 86_400_000;
const PATH = '/api/account/progress';

/** A number is the API refusing with that status; `page` is a web page where the API should be. */
type Answer = 'ok' | 'offline' | 'lost' | 'page' | 401 | 500;

/** One account, its database, and the internet between it and the devices. */
function accountServer() {
  const { db, env } = testDatabase('../../cloudflare/migrations');
  Object.assign(env, { ENVIRONMENT: 'development', TEST_BYPASS_SECRET: 'test' });
  return {
    db,
    now: NOON,
    requests: [] as string[],
    /** What happens to each request. `lost`: the account did it, and the answer never arrived. */
    answer: (() => 'ok') as (request: string) => Answer,
    before: undefined as undefined | ((request: string) => Promise<void>),
    async fetch(path: string, init: RequestInit): Promise<Response> {
      const request = `${init.method ?? 'GET'} ${path}`;
      await this.before?.(request);
      const outcome = this.answer(request);
      if (outcome === 'offline') throw new TypeError('Failed to fetch');
      if (outcome === 'page') return new Response('<!doctype html>', { headers: { 'Content-Type': 'text/html' } });
      if (typeof outcome === 'number') return Response.json({ error: 'refused' }, { status: outcome });
      const headers = new Headers(init.headers);
      headers.set('X-Test-Bypass', 'test');
      const deviceTime = Date.now();
      vi.setSystemTime(this.now);
      const response = await worker.fetch(new Request(`https://api.test${path}`, { method: init.method, body: init.body, headers }), env);
      vi.setSystemTime(deviceTime);
      this.requests.push(`${request} ${response.status}`);
      if (outcome === 'lost') throw new TypeError('Failed to fetch');
      return response;
    },
  };
}
type Server = ReturnType<typeof accountServer>;

/** A browser of its own, with its own clock. */
async function device(server: Server, { content = {}, clock = 0, user = 'u' as string | null, storage = new FakeStorage(content) }: { content?: Record<string, unknown>; clock?: number; user?: string | null; storage?: FakeStorage } = {}) {
  vi.resetModules();
  vi.stubGlobal('localStorage', storage);
  const app = {
    ...(await import('./progress.local')),
    ...(await import('./progress.storage')),
    ...(await import('./progress.remote')),
    ...(await import('../review/review.local')),
  };
  /** The device in the learner's hands. */
  const use = () => {
    vi.stubGlobal('localStorage', storage);
    vi.stubGlobal('fetch', (path: string, init: RequestInit) => server.fetch(path, init));
    vi.setSystemTime(server.now + clock);
    return app;
  };
  const signIn = (as: string | null) => use().setAccount(as ? { userId: as, getToken: async () => as } : null);
  signIn(user);
  return {
    storage,
    use,
    signIn,
    sync: async (options: { check?: boolean; join?: boolean } = { check: true }) => {
      await use().syncProgress(options);
      use();
      return app.getSyncStatus().state;
    },
    /** Without the names a device gives by itself. */
    progress: () => {
      const { exams, sessions, ...rest } = use().readProgress();
      return { ...rest, exams: exams.map(({ id, ...exam }) => exam), sessions: sessions.map(({ id, ...session }) => session) };
    },
  };
}

beforeEach(() => {
  vi.unstubAllGlobals();
  vi.useFakeTimers({ toFake: ['Date'], now: NOON });
  vi.spyOn(console, 'warn').mockImplementation(() => undefined);
});

describe('a second device', () => {
  it('shows the progress of the first, and has nothing to send back', async () => {
    const server = accountServer();
    const phone = await device(server, { content: weekOfPractice });
    expect(await phone.sync()).toBe('saved');
    const laptop = await device(server);
    server.requests = [];
    expect(await laptop.sync()).toBe('saved');
    expect(server.requests).toEqual([`GET ${PATH} 200`]);
    expect(laptop.progress()).toEqual(phone.progress());
    expect(laptop.use().getProgressSummary()).toEqual(phone.use().getProgressSummary());
    expect(laptop.use().getStudyDays()).toEqual(phone.use().getStudyDays());
    expect(laptop.use().getStreak()).toEqual(phone.use().getStreak());
  });

  it('is joined with what each did alone, whoever comes first', async () => {
    const results = [];
    for (const order of [[0, 1, 0], [1, 0, 1]]) {
      const server = accountServer();
      const devices = [await device(server), await device(server)];
      const [a, b] = devices;
      a.use().recordKanaAttempt('h-a', true);
      a.use().recordPathQuiz('particle-wa', 60, 5);
      a.use().saveReviewCards({ 'k:日': { box: 1, due: '2026-12-28', seen: 1, lapses: 0 } });
      server.now += 1_000;
      b.use().recordKanaAttempt('h-a', true);
      b.use().recordWordAttempt({ wordId: 'w', correct: true, mode: 'flashcards' });
      b.use().recordPathQuiz('particle-wa', 90, 5);
      b.use().saveReviewCards({ 'k:日': { box: 2, due: '2026-12-30', seen: 2, lapses: 0 } });
      for (const i of order) expect(await devices[i].sync()).toBe('saved');
      expect(a.progress()).toEqual(b.progress());
      results.push(a.progress());
    }
    expect(results[0]).toEqual(results[1]);
    expect(results[0].kana.attempts).toHaveLength(2);
    expect(results[0].path['particle-wa'].bestScore).toBe(90);
    expect(results[0].cards['k:日'].seen).toBe(2);
  });

  it('writing at the same moment makes the other read again, and nothing is lost', async () => {
    const server = accountServer();
    const a = await device(server);
    const b = await device(server);
    a.use().recordKanaAttempt('h-a', true);
    b.use().recordKanaAttempt('h-i', true);
    server.before = async request => {
      if (!request.startsWith('POST')) return;
      server.before = undefined;
      await b.sync();
      a.use();
    };
    expect(await a.sync()).toBe('saved');
    expect(server.requests.filter(r => r.endsWith('409'))).toHaveLength(1);
    await b.sync();
    expect(b.progress()).toEqual(a.progress());
    expect(a.progress().kana.attempts).toHaveLength(2);
  });
});

describe('after a drill', () => {
  it('only what is new is sent, without reading the account', async () => {
    const server = accountServer();
    const phone = await device(server, { content: weekOfPractice });
    await phone.sync();
    phone.use().recordKanaAttempt('h-a', true);
    server.requests = [];
    const bodies: string[] = [];
    const fetch = server.fetch;
    server.fetch = function (path, init) {
      bodies.push(String(init.body));
      return fetch.call(server, path, init);
    };
    expect(await phone.sync({})).toBe('saved');
    expect(server.requests).toEqual([`POST ${PATH} 200`]);
    expect(Object.keys(JSON.parse(bodies[0]))).toEqual(['baseRevision', 'kana']);
  });

  it('opening again with nothing new asks only whether the account changed', async () => {
    const server = accountServer();
    const phone = await device(server, { content: weekOfPractice });
    await phone.sync();
    const reopened = await device(server, { content: contentOf(phone.storage) });
    server.requests = [];
    expect(await reopened.sync()).toBe('saved');
    expect(server.requests).toEqual([expect.stringMatching(/^GET .*\?since=\d+ 200$/)]);
  });

  it('a page that stored an older card over a newer one does not take it from the account', async () => {
    const server = accountServer();
    const phone = await device(server);
    phone.use().saveReviewCards({ c: { box: 3, due: '2027-01-02', seen: 5, lapses: 0 } });
    await phone.sync();
    phone.use().saveReviewCards({ c: { box: 2, due: '2026-12-30', seen: 3, lapses: 0 } });
    await phone.sync({});
    expect(phone.progress().cards.c.seen).toBe(5);
  });
});

describe('a bad internet', () => {
  it('delays the progress, and an answer that got lost is not counted twice', async () => {
    for (const fails of ['GET', 'POST'] as const) {
      for (const how of ['offline', 'lost'] as const) {
        const server = accountServer();
        const phone = await device(server, { content: weekOfPractice });
        const before = phone.progress();
        server.answer = request => (request.startsWith(fails) ? how : 'ok');
        expect(await phone.sync()).toBe('error');
        expect(phone.progress()).toEqual(before);
        server.answer = () => 'ok';
        expect(await phone.sync()).toBe('saved');
        const laptop = await device(server);
        await laptop.sync();
        expect(laptop.progress()).toEqual(before);
      }
    }
  });

  it('cut in the middle of a long history goes on from there', async () => {
    const attempts = Array.from({ length: 6_500 }, (_, i) => ({ kanaId: i % 3 ? 'h-a' : 'h-i', correct: i % 4 > 0, timestamp: new Date(NOON - 90 * DAY + i * 60_000).toISOString() }));
    const server = accountServer();
    const phone = await device(server, { content: { 'koto:kana_progress': { attempts, lastUpdated: '' } } });
    const summary = phone.use().getProgressSummary();
    let posts = 0;
    server.answer = request => (request.startsWith('POST') && ++posts > 3 ? 'offline' : 'ok');
    expect(await phone.sync()).toBe('error');
    const early = await device(server);
    await early.sync();
    expect(early.use().getProgressSummary().kanaTotal).toBeLessThan(6_500);
    server.answer = () => 'ok';
    expect(await phone.sync()).toBe('saved');
    await early.sync();
    expect(early.use().getProgressSummary()).toEqual(summary);
    expect(phone.use().getProgressSummary()).toEqual(summary);
  });

  it('any mix of devices, failures and practice ends with everything, once, on all of them', async () => {
    for (let seed = 1; seed <= 6; seed++) {
      let state = seed * 7919;
      const random = (n: number) => (state = (state * 48271) % 2147483647) % n;
      const server = accountServer();
      server.answer = () => (['ok', 'ok', 'ok', 'offline', 'lost'] as const)[random(5)];
      const devices = [await device(server), await device(server, { clock: 3 * DAY }), await device(server, { clock: -400 * DAY })];
      let answers = 0;
      let best = 0;
      for (let step = 0; step < 60; step++) {
        server.now += 61_000;
        const { use, sync } = devices[random(3)];
        const what = random(4);
        if (what === 0) await sync({ check: random(2) === 0 });
        else if (what === 1) {
          best = Math.max(best, step);
          use().recordPathQuiz('s', step, 5);
        } else {
          answers += 1;
          use().recordKanaAttempt(`h-${random(5)}`, random(2) === 0);
        }
      }
      server.answer = () => 'ok';
      for (const { sync } of [...devices, ...devices]) expect(await sync()).toBe('saved');
      const [first, ...others] = devices.map(d => d.progress());
      for (const other of others) expect(other).toEqual(first);
      expect(first.kana.attempts).toHaveLength(answers);
      expect(first.path.s?.bestScore ?? 0).toBe(best);
    }
  }, 20_000);
});

describe('an API that refuses', () => {
  it.each([401, 500, 'page'] as const)('leaves everything here, and takes it all once when it is well again (%s)', async how => {
    for (const fails of ['GET', 'POST'] as const) {
      const server = accountServer();
      const phone = await device(server, { content: weekOfPractice });
      const before = phone.progress();
      server.answer = request => (request.startsWith(fails) ? how : 'ok');
      expect(await phone.sync()).toBe('error');
      expect(phone.progress()).toEqual(before);
      server.answer = () => 'ok';
      expect(await phone.sync()).toBe('saved');
      const laptop = await device(server);
      await laptop.sync();
      expect(laptop.progress()).toEqual(before);
    }
  });
});

describe('leaving the account while the progress is on its way', () => {
  /** The first person's account, and the second's behind the same address. */
  function twoAccounts() {
    const first = accountServer();
    const second = accountServer();
    const fetch = first.fetch;
    first.fetch = (path, init) => (new Headers(init.headers).get('Authorization') === 'Bearer second' ? second.fetch(path, init) : fetch.call(first, path, init));
    return { first, second };
  }
  const attemptsIn = (server: Server) => server.db.prepare('SELECT COUNT(*) AS n FROM kana_attempts').get()!.n;

  it.each([
    ['GET', null],
    ['POST', null],
    ['GET', 'second'],
    ['POST', 'second'],
  ] as const)('keeps it here and out of other accounts (during the %s, then %s)', async (during, next) => {
    const { first, second } = twoAccounts();
    const phone = await device(first, { content: weekOfPractice, user: 'first' });
    await phone.sync();
    phone.use().recordKanaAttempt('h-new', true);
    const before = phone.progress();
    first.before = async request => {
      if (!request.startsWith(during)) return;
      first.before = undefined;
      phone.signIn(next);
      // As the app does for whoever signs in.
      if (next) void phone.use().syncProgress({ check: true });
    };
    expect(await phone.sync()).toBe(next ? 'someone-elses' : 'idle');
    expect(first.before).toBeUndefined();
    expect(phone.progress()).toEqual(before);
    expect(second.requests).toEqual([]);

    phone.signIn('first');
    expect(await phone.sync()).toBe('saved');
    expect(phone.progress()).toEqual(before);
    expect(attemptsIn(first)).toBe(before.kana.attempts.length);
    expect(attemptsIn(second)).toBe(0);
  });
});

describe('erased progress', () => {
  it('goes from the account and does not come back from a device that was away', async () => {
    const server = accountServer();
    const phone = await device(server, { content: weekOfPractice });
    const laptop = await device(server);
    await phone.sync();
    await laptop.sync();
    server.now += DAY;
    phone.use().resetAllProgress();
    expect(await phone.sync({})).toBe('saved');
    server.now += DAY;
    laptop.use().recordKanaAttempt('h-new', true);
    await laptop.sync({});
    await phone.sync();
    for (const d of [phone, laptop]) {
      expect(d.progress().kana.attempts.map(a => a.kanaId)).toEqual(['h-new']);
      expect([d.progress().words, d.progress().exams, d.progress().path, d.progress().cards]).toEqual([{}, [], {}, {}]);
    }
  });

  it('with no internet waits for it, counts from when it was asked, and survives closing the page', async () => {
    const server = accountServer();
    // The clock of the phone is an hour behind.
    const phone = await device(server, { content: weekOfPractice, clock: -3_600_000 });
    const laptop = await device(server);
    await phone.sync();
    await laptop.sync();
    server.answer = () => 'offline';
    server.now += DAY;
    phone.use().resetAllProgress();
    expect(await phone.sync({})).toBe('error');
    server.now += DAY;
    laptop.use().recordKanaAttempt('h-new', true);
    phone.use().recordKanaAttempt('h-mine', true);
    server.now += DAY;
    server.answer = () => 'ok';
    const reopened = await device(server, { content: contentOf(phone.storage), clock: -3_600_000 });
    expect(await reopened.sync()).toBe('saved');
    expect(await laptop.sync()).toBe('saved');
    await reopened.sync();
    for (const d of [reopened, laptop]) expect(d.progress().kana.attempts.map(a => a.kanaId).sort()).toEqual(['h-mine', 'h-new']);
  });

  it('only of kana takes only kana, on every device', async () => {
    const server = accountServer();
    const phone = await device(server, { content: weekOfPractice });
    const laptop = await device(server);
    await phone.sync();
    await laptop.sync();
    const { kana, ...rest } = laptop.progress();
    server.now += DAY;
    phone.use().resetKanaProgress();
    await phone.sync({});
    await laptop.sync();
    const { kana: left, ...others } = laptop.progress();
    expect(kana.attempts.length).toBeGreaterThan(0);
    expect(left.attempts).toEqual([]);
    expect(others).toEqual(rest);
  });

  it('while the progress is on its way does not come back with it', async () => {
    const server = accountServer();
    const phone = await device(server, { content: weekOfPractice });
    server.before = async request => {
      if (!request.startsWith('POST')) return;
      server.before = undefined;
      server.now += 1_000;
      phone.use().resetAllProgress();
    };
    expect(await phone.sync()).toBe('saved');
    expect(phone.progress().kana.attempts).toEqual([]);
    expect(server.db.prepare('SELECT COUNT(*) AS n FROM kana_attempts').get()!.n).toBe(0);
  });

  it('in one tab is not undone by another that was open', async () => {
    const server = accountServer();
    const tab = await device(server, { content: weekOfPractice });
    await tab.sync();
    const other = await device(server, { storage: tab.storage });
    server.now += DAY;
    other.use().resetAllProgress();
    // The account erases it, and the internet goes before the tab reads it again.
    server.answer = request => (request.startsWith('GET') ? 'offline' : 'ok');
    expect(await other.sync({})).toBe('error');
    server.answer = () => 'ok';
    tab.use().recordKanaAttempt('h-new', true);
    expect(await tab.sync({})).toBe('saved');
    expect(tab.progress().kana.attempts.map(a => a.kanaId)).toEqual(['h-new']);
    expect(server.db.prepare('SELECT COUNT(*) AS n FROM kana_attempts').get()!.n).toBe(1);
  });

  it('signed out is only of this device', async () => {
    const server = accountServer();
    const phone = await device(server, { content: weekOfPractice });
    await phone.sync();
    const before = phone.progress();
    phone.signIn(null);
    phone.use().resetAllProgress();
    expect(contentOf(phone.storage)).toEqual({});
    phone.signIn('u');
    await phone.sync();
    expect(phone.progress()).toEqual(before);
  });
});

describe('whose progress it is', () => {
  it('practice from before the account goes to it, even when the account was erased once', async () => {
    const server = accountServer();
    const phone = await device(server);
    phone.use().resetAllProgress();
    await phone.sync();
    const guest = await device(server, { content: weekOfPractice });
    const before = guest.progress();
    await guest.sync();
    expect(guest.progress()).toEqual(before);
  });

  it("another person's is not sent until they say it is theirs", async () => {
    const server = accountServer();
    const shared = await device(server, { content: weekOfPractice, user: 'first' });
    await shared.sync();
    server.requests = [];
    shared.signIn('second');
    expect(await shared.sync()).toBe('someone-elses');
    expect(server.requests).toEqual([]);
    expect(await shared.sync({ check: true, join: true })).toBe('saved');
    expect(await shared.sync()).toBe('saved');
  });

  it("one person's yes is not the next one's", async () => {
    const server = accountServer();
    const shared = await device(server, { content: weekOfPractice, user: 'first' });
    await shared.sync();
    server.db.exec('DELETE FROM kana_attempts');
    server.before = async () => {
      server.before = undefined;
      // The first presses the button and signs out while a request is still out.
      void shared.use().syncProgress({ check: true, join: true });
      shared.signIn('second');
      void shared.use().syncProgress({ check: true });
    };
    expect(await shared.sync()).toBe('someone-elses');
    expect(server.db.prepare('SELECT COUNT(*) AS n FROM kana_attempts').get()!.n).toBe(0);
  });

  it("is never sent with another person's session", async () => {
    const server = accountServer();
    const phone = await device(server, { content: weekOfPractice });
    const token = (sub: string) => `h.${btoa(JSON.stringify({ sub }))}.s`;
    phone.use().setAccount({ userId: 'u', getToken: async () => token('other') });
    expect(await phone.sync()).toBe('error');
    expect(server.requests).toEqual([]);
    phone.use().setAccount({ userId: 'u', getToken: async () => token('u') });
    expect(await phone.sync()).toBe('saved');
  });

  it('sent by the button of before counts as of that account', async () => {
    const server = accountServer();
    const mine = await device(server, { content: { ...weekOfPractice, 'koto:remote_sync': 'u' } });
    expect(await mine.sync()).toBe('saved');
    const theirs = await device(server, { content: { ...weekOfPractice, 'koto:remote_sync': 'other' } });
    expect(await theirs.sync()).toBe('someone-elses');
    const nobodyKnows = await device(server, { content: { ...weekOfPractice, 'koto:remote_sync': true } });
    expect(await nobodyKnows.sync()).toBe('saved');
  });
});

describe('a full browser', () => {
  it('still sends what it has, and loses none of it', async () => {
    const server = accountServer();
    const laptop = await device(server);
    laptop.use().recordKanaAttempt('h-u', true);
    await laptop.sync();
    const phone = await device(server, { content: weekOfPractice });
    const before = phone.progress();
    phone.storage.fill();
    await phone.sync();
    expect(phone.progress().words).toEqual(before.words);
    await laptop.sync();
    expect(laptop.progress().kana.attempts).toHaveLength(before.kana.attempts.length + 1);
    expect(laptop.progress().words).toEqual(before.words);
  });
});
