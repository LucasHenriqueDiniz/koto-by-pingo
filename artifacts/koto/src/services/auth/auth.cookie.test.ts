import { expect, it } from 'vitest';
import { hasSessionCookie } from './auth.cookie';

it('knows a browser with a session before Clerk answers', () => {
  expect(hasSessionCookie('')).toBe(false);
  expect(hasSessionCookie('__client_uat=0; __client_uat_Zmxvd2lu=0')).toBe(false);
  expect(hasSessionCookie('x__client_uat=1')).toBe(false);
  expect(hasSessionCookie('a=1; __client_uat=1734100000; b=2')).toBe(true);
  expect(hasSessionCookie('__client_uat_Zmxvd2lu=1734100000')).toBe(true);
});
