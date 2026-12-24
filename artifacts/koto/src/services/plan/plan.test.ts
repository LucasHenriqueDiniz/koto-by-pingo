import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { FakeStorage } from '../../test/fakeStorage';

const DAY = 864e5;
const inDays = (days: number) => new Date(Date.now() + days * DAY).toISOString();
const month = () => ({ until: inDays(30), account: 'a' });
const page = () => (window.adsbygoogle as { pauseAdRequests?: number } | undefined)?.pauseAdRequests;

beforeEach(() => {
  vi.resetModules();
  vi.stubGlobal('localStorage', new FakeStorage({}));
  vi.stubGlobal('window', {});
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('the date kept in this browser', () => {
  it('holds the ads until it passes, and only then', async () => {
    const { isAdFree, saveAdFree } = await import('./plan.local');
    expect(isAdFree()).toBe(false);
    saveAdFree(month());
    expect(isAdFree()).toBe(true);
    expect(page()).toBe(1);
    expect(isAdFree(Date.now() + 31 * DAY)).toBe(false);
  });

  it('goes away with the account, signed out or changed for another', async () => {
    const { isAdFree, keepAdFreeOnlyFor, saveAdFree } = await import('./plan.local');
    saveAdFree(month());
    saveAdFree(null);
    expect(isAdFree()).toBe(false);
    expect(page()).toBe(0);
    saveAdFree(month());
    keepAdFreeOnlyFor('a');
    expect(isAdFree()).toBe(true);
    keepAdFreeOnlyFor('b');
    expect(isAdFree()).toBe(false);
    expect(page()).toBe(0);
  });

  it('gives the ads back when it passes with the page open', async () => {
    const { saveAdFree } = await import('./plan.local');
    saveAdFree(month());
    vi.useFakeTimers({ now: Date.now() + 31 * DAY });
    saveAdFree(null);
    expect(page()).toBe(0);
  });

  it('leaves AdSense alone for who never had a plan', async () => {
    const { saveAdFree } = await import('./plan.local');
    saveAdFree(null);
    expect(page()).toBeUndefined();
  });
});

describe('the script of index.html', () => {
  const html = readFileSync(new URL('../../../index.html', import.meta.url), 'utf8');
  const script = html.match(/<script>([^<]*koto:ad_free[^<]*)<\/script>/)![1];
  const run = () => { new Function(script)(); return page(); };

  it('comes before the AdSense tag', () => {
    expect(html.indexOf('koto:ad_free')).toBeLessThan(html.indexOf('adsbygoogle.js'));
  });

  it('asks for no ad only while the date saved by the app has not passed', async () => {
    const { saveAdFree } = await import('./plan.local');
    expect(run()).toBeUndefined();
    saveAdFree({ ...month(), until: inDays(-1) });
    expect(run()).toBeUndefined();
    saveAdFree(month());
    vi.stubGlobal('window', {});
    expect(run()).toBe(1);
  });
});

describe('the question to the account', () => {
  const token = async () => 'token';
  const answer = (body: unknown, status = 200) => vi.stubGlobal('fetch', vi.fn(async () => Response.json(body, { status })));

  it('is off without the address', async () => {
    vi.stubEnv('VITE_PINGO_ACCOUNT_API_URL', '');
    expect((await import('./plan.remote')).AD_FREE_ACCOUNTS).toBe(false);
  });

  it('takes a date or null, and trusts nothing else', async () => {
    vi.stubEnv('VITE_PINGO_ACCOUNT_API_URL', 'https://account.example');
    const { AD_FREE_ACCOUNTS, fetchAdFreeUntil } = await import('./plan.remote');
    expect(AD_FREE_ACCOUNTS).toBe(true);
    const until = inDays(10);
    answer({ adFreeUntil: until });
    expect(await fetchAdFreeUntil(token)).toBe(until);
    expect(fetch).toHaveBeenCalledWith('https://account.example/api/me/plan', { headers: { Authorization: 'Bearer token' } });
    answer({ adFreeUntil: null });
    expect(await fetchAdFreeUntil(token)).toBeNull();
    for (const body of [{}, { adFreeUntil: 'soon' }, { adFreeUntil: true }]) {
      answer(body);
      await expect(fetchAdFreeUntil(token)).rejects.toThrow();
    }
    answer({ error: 'Não autenticado' }, 401);
    await expect(fetchAdFreeUntil(token)).rejects.toThrow('401');
    await expect(fetchAdFreeUntil(async () => null)).rejects.toThrow();
  });
});
