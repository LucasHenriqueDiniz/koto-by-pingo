/**
 * Whether the signed-in account has "Amigo do Pingo", the one plan of every Pingo. It is sold and kept by
 * pingoestudos.com (the `concursos-app` repo); this site only asks, to say "Grátis" or the star in the account's menu.
 * Asked once per visit and account, as soon as the account is known, and kept in memory.
 */

export const PLAN_URL = 'https://api.pingoestudos.com/api/me/plan';

/** Whether the plan can be bought: `AD_FREE_ON_SALE` in `concursos-app`, changed together with it. */
export const PLAN_ON_SALE = false as boolean;

/** `unknown` while nobody answered, or the answer was not one: the menu then says nothing of the plan. */
export type PlanMark = 'friend' | 'free' | 'unknown';

/** What `/api/me/plan` answers: `{ "adFreeUntil": "<date>" | null, ... }`. */
export function planMarkOf(body: unknown): PlanMark {
  if (typeof body !== 'object' || body === null || !('adFreeUntil' in body)) return 'unknown';
  const until = body.adFreeUntil;
  if (until === null) return 'free';
  return typeof until === 'string' && !Number.isNaN(Date.parse(until)) ? 'friend' : 'unknown';
}

type GetToken = () => Promise<string | null>;
type Fetch = (url: string, init: RequestInit) => Promise<Pick<Response, 'ok' | 'json'>>;

export function createPlanReader(request: Fetch = (url, init) => fetch(url, init)) {
  const asked = new Map<string, Promise<PlanMark>>();
  const answered = new Map<string, PlanMark>();

  async function ask(userId: string, getToken: GetToken): Promise<PlanMark> {
    try {
      const token = await getToken();
      // No session yet: nothing was asked, so the next opening may ask.
      if (!token) {
        asked.delete(userId);
        return 'unknown';
      }
      const response = await request(PLAN_URL, { headers: { Authorization: `Bearer ${token}` }, credentials: 'omit' });
      return response.ok ? planMarkOf(await response.json()) : 'unknown';
    } catch {
      return 'unknown';
    }
  }

  return {
    /** What was already answered for this account, to draw with at once. */
    known: (userId: string): PlanMark => answered.get(userId) ?? 'unknown',
    read(userId: string, getToken: GetToken): Promise<PlanMark> {
      let answer = asked.get(userId);
      if (!answer) {
        answer = ask(userId, getToken).then(mark => {
          answered.set(userId, mark);
          return mark;
        });
        asked.set(userId, answer);
      }
      return answer;
    },
  };
}

export const plan = createPlanReader();
