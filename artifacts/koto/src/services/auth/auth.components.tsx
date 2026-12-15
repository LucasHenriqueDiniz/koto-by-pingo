import type { ReactNode } from 'react';
import { ClerkProvider, Show, UserButton } from '@clerk/react';
import { ACCOUNTS_ENABLED, CLERK_PUBLISHABLE_KEY } from './auth.clerk';

/**
 * The account pieces of the UI, each a no-op in a build without accounts (auth.clerk.ts explains the
 * switch). Pages use these instead of Clerk's components, so a build with no key never touches Clerk.
 */

/** Mounts Clerk around the app when accounts are on; otherwise renders the app as it is. */
export function AuthProvider({ children }: { children: ReactNode }) {
  if (!ACCOUNTS_ENABLED) return <>{children}</>;
  return (
    <ClerkProvider publishableKey={CLERK_PUBLISHABLE_KEY} afterSignOutUrl="/">
      {children}
    </ClerkProvider>
  );
}

/** Shown to a signed-in user. Never shown without accounts. */
export function SignedIn({ children }: { children: ReactNode }) {
  if (!ACCOUNTS_ENABLED) return null;
  return <Show when="signed-in">{children}</Show>;
}

/** Shown to a visitor who is not signed in, which without accounts is everyone. */
export function SignedOut({ children }: { children: ReactNode }) {
  if (!ACCOUNTS_ENABLED) return <>{children}</>;
  return <Show when="signed-out">{children}</Show>;
}

/** An offer to sign in ("Entrar"): shown to a signed-out visitor, and only when accounts exist. */
export function SignInOffer({ children }: { children: ReactNode }) {
  if (!ACCOUNTS_ENABLED) return null;
  return <Show when="signed-out">{children}</Show>;
}

/** Clerk's account menu. Place it inside <SignedIn>. */
export function AccountButton() {
  if (!ACCOUNTS_ENABLED) return null;
  return <UserButton />;
}
