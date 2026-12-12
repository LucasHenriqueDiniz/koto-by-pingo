/**
 * The Worker's bindings. The request shapes used to live here too, as interfaces that
 * `index.ts` asserted with `as` and nothing ever checked; they are now schemas in
 * `schemas.ts`, and their types are inferred from those.
 */
export interface Env {
  DB: D1Database;
  CLERK_SECRET_KEY: string;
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
