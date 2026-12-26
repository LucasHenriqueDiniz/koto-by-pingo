/**
 * Whether Clerk's cookie says that this browser has a session: `__client_uat`, with or without the suffix of an
 * instance, is the time of the last sign-in, and 0 when there is none. pingoestudos.com reads it the same way.
 */
export function hasSessionCookie(cookie: string): boolean {
  return [...cookie.matchAll(/(?:^|;)\s*__client_uat(?:_[A-Za-z0-9_-]+)?=([^;]*)/g)].some(([, value]) => !['', '0'].includes(value.trim()));
}
