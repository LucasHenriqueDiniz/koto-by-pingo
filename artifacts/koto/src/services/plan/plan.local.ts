import { storageGet, storageRemove, storageSet } from '../../utils/storage';

/** The script before the AdSense tag in index.html reads this key too, with its `koto:` prefix. */
const AD_FREE_KEY = 'ad_free_until';

declare global {
  interface Window {
    adsbygoogle?: unknown[] & { pauseAdRequests?: 0 | 1 };
  }
}

/** Whether the account of this browser has no ads now. A date that passed counts for nothing, even offline. */
export function isAdFree(now = Date.now()): boolean {
  const until = storageGet<unknown>(AD_FREE_KEY);
  return typeof until === 'string' && Date.parse(until) > now;
}

/** Keeps until when the account has no ads, or forgets it (null), and holds or releases AdSense on this page. */
export function saveAdFreeUntil(until: string | null): void {
  const before = isAdFree();
  if (until) storageSet(AD_FREE_KEY, until);
  else storageRemove(AD_FREE_KEY);
  const now = isAdFree();
  if (now !== before) (window.adsbygoogle ??= []).pauseAdRequests = now ? 1 : 0;
}
