import { Show, SignIn, UserButton, useAuth } from '@clerk/react';
import type { Accounts } from '../../ports/accounts';
import { useCurrentUser } from '../../services/auth/auth.clerk';

/** Accounts through Clerk. Needs `<ClerkProvider>` above the app. */
export function createWebAccounts(): Accounts {
  return {
    available: true,
    useCurrentUser,
    useGetToken: () => useAuth().getToken,
    SignedIn: ({ children }) => <Show when="signed-in">{children}</Show>,
    SignedOut: ({ children }) => <Show when="signed-out">{children}</Show>,
    UserButton: () => <UserButton />,
    SignInForm: () => (
      <SignIn
        routing="hash"
        appearance={{
          variables: {
            colorPrimary: '#ac2b2f',
            fontFamily: 'Inter, system-ui, sans-serif',
            borderRadius: '0.625rem',
          },
          elements: {
            rootBox: 'w-full',
            card: 'shadow-none border border-border bg-card',
            headerTitle: 'font-heading',
          },
        }}
      />
    ),
  };
}
