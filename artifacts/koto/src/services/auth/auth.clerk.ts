import { useAuth, useClerk, useUser } from '@clerk/react';
import type { GetToken } from '../progress/progress.remote';
import type { AuthUser, AuthSession } from './auth.types';

/**
 * Accounts are optional. A build made with a Clerk publishable key mounts Clerk and offers "Entrar";
 * a build without one (a local checkout, a Pages preview, CI) is the site with no account at all:
 * no Clerk script, no sign-in offer, every drill working on localStorage. pingoestudos.com builds
 * the same way.
 *
 * Every piece of account UI reads ACCOUNTS_ENABLED, through this service or the components in
 * auth.components.tsx, so nothing else needs to know which kind of build it is.
 */
export const CLERK_PUBLISHABLE_KEY: string = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY ?? '';

/**
 * True for a Clerk publishable key: `pk_test_` or `pk_live_` and the base64 of the instance's
 * Frontend API host followed by `$`. Anything else would only make Clerk fail at load.
 */
export function isClerkPublishableKey(key: string): boolean {
  const match = /^pk_(test|live)_([A-Za-z0-9+/=_-]+)$/.exec(key.trim());
  if (!match) return false;
  try {
    const decoded = atob(match[2].replace(/-/g, '+').replace(/_/g, '/'));
    return /^[a-z0-9]([a-z0-9.-]*[a-z0-9])?\$$/i.test(decoded);
  } catch {
    return false;
  }
}

/** The one switch for accounts: on when the build carries a valid key. */
export const ACCOUNTS_ENABLED: boolean = isClerkPublishableKey(CLERK_PUBLISHABLE_KEY);

const ANONYMOUS_USER: AuthUser = {
  id: 'anonymous',
  displayName: 'Visitante',
  isAnonymous: true,
};

const ANONYMOUS_SESSION: AuthSession = { user: ANONYMOUS_USER, isAuthenticated: false };

// Each hook below has a Clerk version and a no-account version, picked once when the module loads.
// A build never switches between them, so every render calls the same hooks in the same order.

/** Current user session, backed by Clerk. While the session loads, returns the anonymous visitor. */
function useClerkCurrentUser(): AuthSession {
  const { user, isSignedIn, isLoaded } = useUser();

  if (!isLoaded || !isSignedIn || !user) {
    return ANONYMOUS_SESSION;
  }

  const authUser: AuthUser = {
    id: user.id,
    displayName: user.fullName ?? user.username ?? user.primaryEmailAddress?.emailAddress ?? 'Usuário',
    email: user.primaryEmailAddress?.emailAddress,
    isAnonymous: false,
  };

  return { user: authUser, isAuthenticated: true };
}

export const useCurrentUser: () => AuthSession = ACCOUNTS_ENABLED ? useClerkCurrentUser : () => ANONYMOUS_SESSION;

const NO_TOKEN: GetToken = () => Promise.resolve(null);

/** The session token for the Workers API (services/progress/progress.remote.ts). */
export const useGetToken: () => GetToken = ACCOUNTS_ENABLED ? () => useAuth().getToken : () => NO_TOKEN;

const NO_SIGN_OUT = (): Promise<void> => Promise.resolve();

export const useSignOut: () => () => Promise<void> = ACCOUNTS_ENABLED ? () => useClerk().signOut : () => NO_SIGN_OUT;
