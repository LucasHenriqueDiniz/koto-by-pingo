import { storageGet, storageRemove, storageSet } from '../../utils/storage';

/** The script before the AdSense tag in index.html reads this key too, with its `koto:` prefix. */
const AD_FREE_KEY = 'ad_free';

interface AdFree {
  /** ISO 8601. */
  until: string;
  /** The account it belongs to: a browser can go from one to another without signing out. */
  account: string;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[] & { pauseAdRequests?: 0 | 1 };
  }
}

/** Whether the account of this browser has no ads now. A date that passed counts for nothing, even offline. */
export function isAdFree(now = Date.now()): boolean {
  return Date.parse(storageGet<AdFree>(AD_FREE_KEY)?.until ?? '') > now;
}

/** Keeps until when an account has no ads, or forgets it, and holds or releases AdSense on this page. */
export function saveAdFree(adFree: AdFree | null): void {
  if (adFree) storageSet(AD_FREE_KEY, adFree);
  else storageRemove(AD_FREE_KEY);
  if (isAdFree()) (window.adsbygoogle ??= []).pauseAdRequests = 1;
  else if (window.adsbygoogle?.pauseAdRequests) window.adsbygoogle.pauseAdRequests = 0;
}

/** Forgets the date of any account but this one. */
export function keepAdFreeOnlyFor(account: string): void {
  const kept = storageGet<AdFree>(AD_FREE_KEY);
  if (kept && kept.account !== account) saveAdFree(null);
}
