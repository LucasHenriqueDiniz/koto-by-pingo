/**
 * The Worker's bindings. The request shapes used to live here too, as interfaces that
 * `index.ts` asserted with `as` and nothing ever checked; they are now schemas in
 * `schemas.ts`, and their types are inferred from those.
 */
export interface Env {
  DB: D1Database;
  /**
   * The Clerk instance whose session tokens the Worker takes, as its `iss` claim. Production sets
   * `https://clerk.pingoestudos.com` in `[vars]`, and the tokens are verified against that
   * instance's public JWKS, with no secret. Absent or empty, `auth.ts` falls back to
   * `CLERK_SECRET_KEY`: that is the local `.dev.vars` setup on the Koto development instance.
   */
  CLERK_ISSUER?: string;
  /** The JWKS of `CLERK_ISSUER`. Defaults to `<issuer>/.well-known/jwks.json`, which is Clerk's. */
  CLERK_JWKS_URL?: string;
  /** Only read when `CLERK_ISSUER` is absent: the local fallback above. Production has no use for it. */
  CLERK_SECRET_KEY?: string;
  /**
   * Comma-separated origins whose tokens are taken besides the site's own (`SITE_ORIGINS` in
   * `auth.ts`), such as `http://localhost:5173` in `.dev.vars`.
   */
  EXTRA_AUTHORIZED_PARTIES?: string;
  /**
   * `production` on the deployed Worker, set in `[vars]` in wrangler.toml. The test
   * bypass in `auth.ts` requires this to be exactly `development`, so the deployed
   * Worker cannot enable it and neither can a Worker whose vars are missing.
   */
  ENVIRONMENT: string;
  /**
   * Only ever set in `.dev.vars` for a local `wrangler dev` session, and never with
   * `wrangler secret put`. If this is set on a deployed Worker, someone made a
   * mistake — see the comment on `testBypassUserId`.
   */
  TEST_BYPASS_SECRET?: string;
}
