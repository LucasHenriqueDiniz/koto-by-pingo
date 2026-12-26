import { useUser, useClerk } from '@clerk/react';
import { hasSessionCookie } from './auth.cookie';
import { ANONYMOUS_SESSION } from './auth.anonymous';
import type { AuthUser, AuthSession } from './auth.types';

/**
 * Accounts on the site are optional. A build made with a Clerk publishable key mounts Clerk and
 * offers "Entrar"; a build without one (a local checkout, a Pages preview, CI) is the site with no
 * account at all: no Clerk script, no sign-in offer, every drill working on localStorage.
 * pingoestudos.com builds the same way. adapters/web/accounts.tsx reads the switch; the Android app
 * never has accounts (adapters/android/accounts.tsx).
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

/** The site's switch for accounts: on when the build carries a valid key. */
export const ACCOUNTS_ENABLED: boolean = isClerkPublishableKey(CLERK_PUBLISHABLE_KEY);

/** Current user session, backed by Clerk. While the session loads, returns the anonymous visitor. */
export function useCurrentUser(): AuthSession {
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

/** Before Clerk answers, its cookie tells whether there is a session to wait for. */
export function useSessionState(): 'out' | 'checking' | 'in' {
  const { isSignedIn, isLoaded } = useUser();
  if (isLoaded) return isSignedIn ? 'in' : 'out';
  return typeof document !== 'undefined' && hasSessionCookie(document.cookie) ? 'checking' : 'out';
}

export function useSignOut() {
  const { signOut } = useClerk();
  return signOut;
}
