import { verifyToken } from '@clerk/backend';
import { createRemoteJWKSet, jwtVerify, type JWTVerifyGetKey } from 'jose';
import type { Env } from './types';

/**
 * The identity a bypassed request runs as. A fixed, obviously-fake id rather than a
 * real user's: the row it creates in `users` is meant to be recognisable as a test
 * artefact and deletable with one statement.
 */
export const TEST_BYPASS_USER_ID = 'test-bypass-user';

/**
 * A development-only identity, so the sync round trip can be proven without a
 * browser session. It exists because the alternative was signing in as the owner,
 * and nothing here should ever require that.
 *
 * Three conditions, all independent, all required:
 *
 * 1. `ENVIRONMENT` is exactly `development`. This is an allowlist and not a
 *    denylist on purpose — `!== 'production'` would open the bypass on any Worker
 *    whose vars failed to load, which is the one moment you least want it open.
 *    The deployed Worker sets `production` in `[vars]`, in the repo, in git.
 * 2. `TEST_BYPASS_SECRET` is present. It is only ever set in `.dev.vars`, which is
 *    gitignored. It is never a `wrangler secret`, so a deploy cannot carry it.
 * 3. The request presents that exact secret in `X-Test-Bypass`, compared in
 *    constant time.
 *
 * Any one of the three failing falls through to real Clerk verification, so a
 * bypass attempt against production is indistinguishable from a request with no
 * credentials at all: 401.
 */
function testBypassUserId(request: Request, env: Env): string | null {
  if (env.ENVIRONMENT !== 'development') return null;

  const expected = env.TEST_BYPASS_SECRET;
  if (!expected) return null;

  const offered = request.headers.get('X-Test-Bypass');
  if (!offered || !constantTimeEquals(offered, expected)) return null;

  return TEST_BYPASS_USER_ID;
}

/**
 * Length is compared first and returns early, which does leak the secret's length.
 * That is deliberate: the secret lives in a gitignored file on one laptop and gates
 * a local dev session, so a padded comparison would buy nothing and read as though
 * this were protecting something remote.
 */
function constantTimeEquals(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

/**
 * The browser origins whose session tokens the Worker takes: the site and its `pages.dev` address.
 * `EXTRA_AUTHORIZED_PARTIES` (comma-separated, optional) adds others, such as
 * `http://localhost:5173` in a local `.dev.vars`. The Pingo Clerk instance is shared with
 * pingoestudos.com, so without this list a token minted there would be taken here too.
 */
export const SITE_ORIGINS: readonly string[] = ['https://japones.pingoestudos.com', 'https://koto-by-pingo.pages.dev'];

export function authorizedPartiesOf(env: Pick<Env, 'EXTRA_AUTHORIZED_PARTIES'>): string[] {
  const extra = (env.EXTRA_AUTHORIZED_PARTIES ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
  return [...SITE_ORIGINS, ...extra];
}

/**
 * A token minted in a browser names the page's origin in `azp`, and one from another origin is
 * refused. A token without `azp` passes: a native app's token may come without it. Clerk's own
 * `authorizedParties` option is not used for this because the JWKS path below does not go through
 * Clerk, and one rule in one place keeps both paths the same.
 */
export function isAuthorizedParty(azp: unknown, authorizedParties: readonly string[]): boolean {
  if (azp === undefined || azp === null || azp === '') return true;
  return typeof azp === 'string' && authorizedParties.includes(azp);
}

/** The leeway on `exp`, `nbf` and `iat`. Five seconds is Clerk's own default. */
export const CLOCK_SKEW_SECONDS = 5;

export interface JwksVerifyOptions {
  /** Picks the public key by the token's `kid`: the remote JWKS in production, a local set in tests. */
  getKey: JWTVerifyGetKey;
  issuer: string;
  authorizedParties: readonly string[];
}

/**
 * Verifies a Clerk session token against the instance's public keys, with no secret. It checks
 * what Clerk's `verifyToken` checks, plus the issuer: RS256 only, `iss`, a `sub`, `exp` (required),
 * `nbf` and `iat` within the clock skew, a `typ` header of `JWT` when there is one (which keeps out
 * the OAuth access tokens, `at+jwt`, that the same keys sign), and `azp` as above.
 */
export async function verifyJwksToken(token: string, options: JwksVerifyOptions): Promise<string | null> {
  try {
    const { payload, protectedHeader } = await jwtVerify(token, options.getKey, {
      algorithms: ['RS256'],
      issuer: options.issuer,
      clockTolerance: CLOCK_SKEW_SECONDS,
      requiredClaims: ['exp', 'sub'],
    });
    if (protectedHeader.typ !== undefined && protectedHeader.typ !== 'JWT') return null;
    // jose checks `iat` only when given a maximum age; Clerk refuses one from the future.
    if (typeof payload.iat === 'number' && payload.iat > Date.now() / 1000 + CLOCK_SKEW_SECONDS) return null;
    if (!isAuthorizedParty(payload.azp, options.authorizedParties)) return null;
    return typeof payload.sub === 'string' && payload.sub !== '' ? payload.sub : null;
  } catch {
    return null;
  }
}

/**
 * One key set per URL for the life of the isolate, so the JWKS is fetched once and not on every
 * request. jose keeps the keys for ten minutes, and a token with a `kid` it does not hold makes it
 * fetch again (at most every 30 seconds), which is how a rotated key gets picked up.
 */
const remoteKeySets = new Map<string, JWTVerifyGetKey>();

function remoteKeySet(url: string): JWTVerifyGetKey {
  let keySet = remoteKeySets.get(url);
  if (!keySet) {
    keySet = createRemoteJWKSet(new URL(url));
    remoteKeySets.set(url, keySet);
  }
  return keySet;
}

/** Turns a bearer token into the Clerk user id (`sub`), or null when it is not valid. */
export type TokenVerifier = (token: string, env: Env) => Promise<string | null>;

/**
 * Production sets `CLERK_ISSUER` (and `CLERK_JWKS_URL`) in `[vars]`, so it verifies against the
 * public JWKS of the Pingo Clerk instance and needs no secret. With no issuer (an empty string in
 * `.dev.vars` counts as none) it falls back to `CLERK_SECRET_KEY`, which is how a local session on
 * the Koto development instance is checked. The `azp` rule applies to both.
 */
export const clerkTokenVerifier: TokenVerifier = async (token, env) => {
  const authorizedParties = authorizedPartiesOf(env);
  const issuer = env.CLERK_ISSUER?.trim();

  if (issuer) {
    const jwksUrl = env.CLERK_JWKS_URL?.trim() || `${issuer}/.well-known/jwks.json`;
    return verifyJwksToken(token, { getKey: remoteKeySet(jwksUrl), issuer, authorizedParties });
  }

  try {
    const payload = await verifyToken(token, { secretKey: env.CLERK_SECRET_KEY });
    if (!isAuthorizedParty(payload.azp, authorizedParties)) return null;
    return payload.sub ?? null;
  } catch {
    return null;
  }
};

/** Returns the clerk_id (sub) from the session token, or null when absent/invalid. */
export async function requireUserId(request: Request, env: Env, verify: TokenVerifier = clerkTokenVerifier): Promise<string | null> {
  const bypassed = testBypassUserId(request, env);
  if (bypassed) return bypassed;

  const authHeader = request.headers.get('Authorization');
  if (!authHeader?.startsWith('Bearer ')) return null;

  const token = authHeader.slice('Bearer '.length);
  if (!token) return null;
  return verify(token, env);
}

/** Ensures a row exists in `users` and `user_progress_summary` for this clerk_id. */
export async function ensureUser(db: D1Database, userId: string, displayName?: string, email?: string): Promise<void> {
  const now = new Date().toISOString();
  const existing = await db.prepare('SELECT id FROM users WHERE id = ?').bind(userId).first();

  if (existing) {
    if (displayName || email) {
      await db
        .prepare('UPDATE users SET display_name = COALESCE(?, display_name), email = COALESCE(?, email), updated_at = ? WHERE id = ?')
        .bind(displayName ?? null, email ?? null, now, userId)
        .run();
    }
    return;
  }

  // Both rows or neither, and no error when another first request got here before this one.
  await db.batch([
    db
      .prepare('INSERT INTO users (id, clerk_id, display_name, email, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT DO NOTHING')
      .bind(userId, userId, displayName ?? 'Usuário', email ?? null, now, now),
    db.prepare('INSERT INTO user_progress_summary (user_id, updated_at) VALUES (?, ?) ON CONFLICT DO NOTHING').bind(userId, now),
  ]);
}
