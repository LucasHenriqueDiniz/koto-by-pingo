import type { Env } from './types';
import { corsHeaders, jsonResponse } from './cors';
import { requireUserId, ensureUser } from './auth';
import { kanaAttemptSchema, wordAttemptSchema, examAttemptSchema, syncPayloadSchema, preferencesSchema, accountChangesSchema, resetQuerySchema } from './schemas';
import { parseBody } from './validation';
import { getProgress, syncProgress } from './handlers/progress';
import { readAccount, resetProgress, writeAccount } from './handlers/account';
import { recordKanaAttempt } from './handlers/kana';
import { recordVocabAttempt } from './handlers/vocab';
import { recordExamAttempt } from './handlers/exam';
import { getPreferences, putPreferences } from './handlers/preferences';

/**
 * Every route that carries a body parses it here, before `ensureUser` and before any
 * handler runs — so a rejected request creates no row, not even the user's. Two routes read
 * a query: `GET /api/account/progress` and `DELETE /api/progress/reset`.
 */
async function route(request: Request, env: Env, origin: string | null): Promise<Response> {
  if (request.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders(origin) });
  }

  const { pathname, searchParams } = new URL(request.url);

  const userId = await requireUserId(request, env);
  if (!userId) {
    return jsonResponse({ error: 'Não autenticado' }, { status: 401 }, origin);
  }

  let body: unknown;
  if (request.method === 'POST' || request.method === 'PUT') {
    try {
      body = await request.json();
    } catch {
      return jsonResponse({ error: 'JSON inválido' }, { status: 400 }, origin);
    }
  }

  if (pathname === '/api/progress/sync' && request.method === 'POST') {
    const parsed = parseBody(syncPayloadSchema, body, origin);
    if (!parsed.ok) return parsed.response;

    await ensureUser(env.DB, userId, parsed.data.displayName, parsed.data.email);
    return syncProgress(env, userId, origin, parsed.data);
  }

  if (pathname === '/api/progress' && request.method === 'GET') {
    await ensureUser(env.DB, userId);
    return getProgress(env, userId, origin);
  }

  if (pathname === '/api/progress/reset' && request.method === 'DELETE') {
    const parsed = parseBody(resetQuerySchema, Object.fromEntries(searchParams), origin);
    if (!parsed.ok) return parsed.response;

    await ensureUser(env.DB, userId);
    return resetProgress(env, userId, origin, parsed.data.scope, parsed.data.age);
  }

  if (pathname === '/api/account/progress' && request.method === 'GET') {
    const since = searchParams.get('since');
    return readAccount(env, userId, origin, since === null ? null : Number(since));
  }

  if (pathname === '/api/account/progress' && request.method === 'POST') {
    const parsed = parseBody(accountChangesSchema, body, origin);
    if (!parsed.ok) return parsed.response;

    await ensureUser(env.DB, userId);
    return writeAccount(env, userId, origin, parsed.data);
  }

  if (pathname === '/api/kana/attempt' && request.method === 'POST') {
    const parsed = parseBody(kanaAttemptSchema, body, origin);
    if (!parsed.ok) return parsed.response;

    await ensureUser(env.DB, userId);
    return recordKanaAttempt(env, userId, origin, parsed.data);
  }

  if (pathname === '/api/vocab/attempt' && request.method === 'POST') {
    const parsed = parseBody(wordAttemptSchema, body, origin);
    if (!parsed.ok) return parsed.response;

    await ensureUser(env.DB, userId);
    return recordVocabAttempt(env, userId, origin, parsed.data);
  }

  if (pathname === '/api/exam/attempt' && request.method === 'POST') {
    const parsed = parseBody(examAttemptSchema, body, origin);
    if (!parsed.ok) return parsed.response;

    await ensureUser(env.DB, userId);
    return recordExamAttempt(env, userId, origin, parsed.data);
  }

  if (pathname === '/api/user/preferences' && request.method === 'GET') {
    await ensureUser(env.DB, userId);
    return getPreferences(env, userId, origin);
  }

  if (pathname === '/api/user/preferences' && request.method === 'PUT') {
    const parsed = parseBody(preferencesSchema, body, origin);
    if (!parsed.ok) return parsed.response;

    await ensureUser(env.DB, userId);
    return putPreferences(env, userId, origin, parsed.data);
  }

  return jsonResponse({ error: 'Não encontrado' }, { status: 404 }, origin);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get('Origin');

    try {
      return await route(request, env, origin);
    } catch (error) {
      // Cloudflare's own 500 has no CORS headers, so the browser reports a CORS failure to the app
      // and hides that the Worker broke.
      console.error(error);
      return jsonResponse({ error: 'Erro interno' }, { status: 500 }, origin);
    }
  },
} satisfies ExportedHandler<Env>;
