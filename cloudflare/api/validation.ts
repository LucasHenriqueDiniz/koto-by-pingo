import type { z } from 'zod';
import { jsonResponse } from './cors';

/** Either the parsed body, or the 400 to return instead of touching the database. */
export type ParseResult<T> = { ok: true; data: T } | { ok: false; response: Response };

/**
 * Runs a request body through a schema and turns a failure into the response.
 *
 * The two halves of the error body are aimed at different readers. `error` is pt-BR
 * because it can surface in the app's own interface, like every other error string here.
 * `issues` is Zod's own text, which names the failing field — `sessions.3.module` — and is
 * for whoever is holding the request that failed; translating it would cost the one thing
 * it is for.
 */
export function parseBody<S extends z.ZodTypeAny>(schema: S, body: unknown, origin: string | null): ParseResult<z.infer<S>> {
  const result = schema.safeParse(body);

  if (result.success) {
    return { ok: true, data: result.data };
  }

  return {
    ok: false,
    response: jsonResponse(
      {
        error: 'Corpo da requisição inválido',
        issues: result.error.issues.map(issue => ({
          path: issue.path.join('.'),
          message: issue.message,
        })),
      },
      { status: 400 },
      origin,
    ),
  };
}
