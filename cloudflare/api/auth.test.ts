import assert from 'node:assert/strict';
import { afterEach, before, describe, it, mock } from 'node:test';
import { createLocalJWKSet, exportJWK, generateKeyPair, SignJWT, type JSONWebKeySet, type JWTPayload } from 'jose';

import { authorizedPartiesOf, clerkTokenVerifier, isAuthorizedParty, requireUserId, SITE_ORIGINS, verifyJwksToken } from './auth.ts';
import type { Env } from './types.ts';

/**
 * Real RS256 tokens, signed here with keys generated for the run and checked by the same
 * `jwtVerify` path production uses. The key set is local (`createLocalJWKSet`), or a stubbed
 * `fetch` for the one test of the production wiring, so nothing here touches the network.
 */

const ISSUER = 'https://clerk.pingoestudos.com';
const JWKS_URL = `${ISSUER}/.well-known/jwks.json`;
const SITE = 'https://japones.pingoestudos.com';

// Two published keys, as the Pingo instance has today, and one that is not published.
const KID_A = 'ins_test';
const KID_B = 'ins_test:jwk_test';
const KID_UNPUBLISHED = 'ins_other';

type KeyPair = Awaited<ReturnType<typeof generateKeyPair>>;
const keys = new Map<string, KeyPair>();
let jwks: JSONWebKeySet;

before(async () => {
  for (const kid of [KID_A, KID_B, KID_UNPUBLISHED]) {
    keys.set(kid, await generateKeyPair('RS256'));
  }
  jwks = {
    keys: await Promise.all(
      [KID_A, KID_B].map(async (kid) => ({ ...(await exportJWK(keys.get(kid)!.publicKey)), kid, alg: 'RS256', use: 'sig' }))
    ),
  };
});

interface TokenOptions {
  kid?: string;
  /** The key that signs, when it is not the one `kid` names: a forgery. */
  signWith?: string;
  typ?: string | null;
}

/** A session token shaped like Clerk's, valid for a minute unless `claims` says otherwise. */
async function tokenOf(claims: JWTPayload, { kid = KID_A, signWith = kid, typ = 'JWT' }: TokenOptions = {}): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const header = { alg: 'RS256', kid, ...(typ === null ? {} : { typ }) };
  return new SignJWT({ iss: ISSUER, sid: 'sess_test', iat: now - 5, nbf: now - 10, exp: now + 60, ...claims })
    .setProtectedHeader(header)
    .sign(keys.get(signWith)!.privateKey);
}

const verify = (token: string, authorizedParties: readonly string[] = authorizedPartiesOf({})) =>
  verifyJwksToken(token, { getKey: createLocalJWKSet(jwks), issuer: ISSUER, authorizedParties });

const env = (vars: Partial<Env> = {}) => ({ ENVIRONMENT: 'production', ...vars }) as Env;

describe('verifyJwksToken', () => {
  it('takes a good token, with either published key', async () => {
    assert.equal(await verify(await tokenOf({ sub: 'user_site', azp: SITE })), 'user_site');
    assert.equal(await verify(await tokenOf({ sub: 'user_b', azp: SITE }, { kid: KID_B })), 'user_b');
    assert.equal(await verify(await tokenOf({ sub: 'user_pages', azp: 'https://koto-by-pingo.pages.dev' })), 'user_pages');
  });

  it('refuses a token from another issuer', async () => {
    assert.equal(await verify(await tokenOf({ sub: 'user_x', azp: SITE, iss: 'https://clerk.example.com' })), null);
    assert.equal(await verify(await tokenOf({ sub: 'user_x', azp: SITE, iss: 'https://example.clerk.accounts.dev' })), null);
    assert.equal(await verify(await tokenOf({ sub: 'user_x', azp: SITE, iss: undefined })), null);
  });

  it('refuses an expired token, and one not valid yet, beyond the clock skew', async () => {
    const now = Math.floor(Date.now() / 1000);
    assert.equal(await verify(await tokenOf({ sub: 'user_old', azp: SITE, iat: now - 300, nbf: now - 300, exp: now - 60 })), null);
    assert.equal(await verify(await tokenOf({ sub: 'user_early', azp: SITE, iat: now + 60, nbf: now + 60, exp: now + 120 })), null);
    assert.equal(await verify(await tokenOf({ sub: 'user_no_exp', azp: SITE, exp: undefined })), null);
  });

  it('takes a token a few seconds past `exp`, within the clock skew', async () => {
    const now = Math.floor(Date.now() / 1000);
    assert.equal(await verify(await tokenOf({ sub: 'user_skew', azp: SITE, exp: now - 2 })), 'user_skew');
  });

  it('refuses a token minted for another origin, pingoestudos.com included', async () => {
    assert.equal(await verify(await tokenOf({ sub: 'user_x', azp: 'https://pingoestudos.com' })), null);
    assert.equal(await verify(await tokenOf({ sub: 'user_x', azp: 'https://japones.pingoestudos.com.evil.example' })), null);
    assert.equal(await verify(await tokenOf({ sub: 'user_x', azp: 'http://localhost:5173' })), null);
  });

  it('takes a token without `azp`, as a native app may send', async () => {
    assert.equal(await verify(await tokenOf({ sub: 'user_app' })), 'user_app');
  });

  it('refuses a token whose `kid` is not in the key set', async () => {
    assert.equal(await verify(await tokenOf({ sub: 'user_x', azp: SITE }, { kid: KID_UNPUBLISHED })), null);
  });

  it('refuses a token signed by another key under a published `kid`', async () => {
    assert.equal(await verify(await tokenOf({ sub: 'user_x', azp: SITE }, { kid: KID_A, signWith: KID_UNPUBLISHED })), null);
  });

  it('refuses a token that is not a session JWT, and garbage', async () => {
    assert.equal(await verify(await tokenOf({ sub: 'user_x', azp: SITE }, { typ: 'at+jwt' })), null);
    assert.equal(await verify(await tokenOf({ azp: SITE })), null);
    assert.equal(await verify('not.a.token'), null);
    assert.equal(await verify(''), null);
  });

  it('takes a token with no `typ` header, as Clerk does', async () => {
    assert.equal(await verify(await tokenOf({ sub: 'user_site', azp: SITE }, { typ: null })), 'user_site');
  });
});

describe('authorizedPartiesOf', () => {
  it('adds the origins of EXTRA_AUTHORIZED_PARTIES to the site', () => {
    assert.deepEqual(authorizedPartiesOf({}), [...SITE_ORIGINS]);
    assert.deepEqual(authorizedPartiesOf({ EXTRA_AUTHORIZED_PARTIES: ' http://localhost:5173 ,, ' }), [...SITE_ORIGINS, 'http://localhost:5173']);
  });

  it('decides on azp', () => {
    assert.equal(isAuthorizedParty(undefined, SITE_ORIGINS), true);
    assert.equal(isAuthorizedParty(SITE, SITE_ORIGINS), true);
    assert.equal(isAuthorizedParty('https://pingoestudos.com', SITE_ORIGINS), false);
    assert.equal(isAuthorizedParty(42, SITE_ORIGINS), false);
  });

  it('lets an extra origin through verification', async () => {
    const token = await tokenOf({ sub: 'user_local', azp: 'http://localhost:5173' });
    assert.equal(await verify(token, authorizedPartiesOf({ EXTRA_AUTHORIZED_PARTIES: 'http://localhost:5173' })), 'user_local');
  });
});

describe('requireUserId', () => {
  const fake = async (token: string) => (token === 'good' ? 'user_1' : null);
  const request = (headers: Record<string, string> = {}) => new Request('https://api.example/api/progress', { headers });

  it('gives null when there is no Authorization header, without verifying anything', async () => {
    let calls = 0;
    const counting = async (token: string) => {
      calls++;
      return fake(token);
    };
    assert.equal(await requireUserId(request(), env(), counting), null);
    assert.equal(calls, 0);
  });

  it('reads only a Bearer header', async () => {
    assert.equal(await requireUserId(request({ Authorization: 'Bearer good' }), env(), fake), 'user_1');
    assert.equal(await requireUserId(request({ Authorization: 'Basic good' }), env(), fake), null);
    assert.equal(await requireUserId(request({ Authorization: 'Bearer ' }), env(), fake), null);
  });
});

describe('clerkTokenVerifier with CLERK_ISSUER set', () => {
  afterEach(() => mock.restoreAll());

  it('fetches the configured JWKS, needs no secret and verifies against it', async () => {
    const fetched: string[] = [];
    mock.method(globalThis, 'fetch', async (input: RequestInfo | URL) => {
      fetched.push(String(input));
      return new Response(JSON.stringify(jwks), { status: 200, headers: { 'content-type': 'application/json' } });
    });
    const production = env({ CLERK_ISSUER: ISSUER, CLERK_JWKS_URL: JWKS_URL });

    const good = await tokenOf({ sub: 'user_site', azp: SITE });
    assert.equal(await requireUserId(request({ Authorization: `Bearer ${good}` }), production), 'user_site');
    assert.equal(await clerkTokenVerifier(await tokenOf({ sub: 'user_x', azp: 'https://pingoestudos.com' }), production), null);
    assert.equal(await clerkTokenVerifier(await tokenOf({ sub: 'user_x', azp: SITE, iss: 'https://other.example' }), production), null);
    assert.deepEqual(fetched, [JWKS_URL]);
  });

  function request(headers: Record<string, string> = {}) {
    return new Request('https://api.example/api/progress', { headers });
  }
});
