/**
 * The API of the Pingo account, which every Pingo asks about the ads. It is not this site's own Worker
 * (VITE_API_BASE_URL). Without the variable nobody asks anything, and the site is as if no such plan existed.
 */
const ACCOUNT_API_URL: string = import.meta.env.VITE_PINGO_ACCOUNT_API_URL ?? '';

export const AD_FREE_ACCOUNTS: boolean = ACCOUNT_API_URL !== '';

/** Until when the signed-in account has no ads (ISO 8601), or null. Throws when there is no answer to trust. */
export async function fetchAdFreeUntil(getToken: () => Promise<string | null>): Promise<string | null> {
  const token = await getToken();
  if (!token) throw new Error('User is not authenticated.');
  const response = await fetch(`${ACCOUNT_API_URL}/api/me/plan`, { headers: { Authorization: `Bearer ${token}` } });
  if (!response.ok) throw new Error(`Failed to read the plan (HTTP ${response.status})`);
  const { adFreeUntil } = (await response.json()) as { adFreeUntil?: unknown };
  if (adFreeUntil === null) return null;
  if (typeof adFreeUntil !== 'string' || Number.isNaN(Date.parse(adFreeUntil))) throw new Error('The plan came in a shape this version does not know.');
  return adFreeUntil;
}
