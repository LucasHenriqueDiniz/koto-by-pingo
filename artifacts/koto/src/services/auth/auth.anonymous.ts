import type { AuthSession } from './auth.types';

/** The session of someone who is not signed in. */
export const ANONYMOUS_SESSION: AuthSession = {
  user: { id: 'anonymous', displayName: 'Visitante', isAnonymous: true },
  isAuthenticated: false,
};
