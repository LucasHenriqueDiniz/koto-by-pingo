import type { ReactNode } from 'react';
import { ClerkProvider, Show, SignIn, UserButton, useAuth } from '@clerk/react';
import { ptBR } from '@clerk/localizations';
import type { Accounts } from '../../ports/accounts';
import type { Locale } from '../../strings/locale';
import { ACCOUNTS_ENABLED, CLERK_PUBLISHABLE_KEY, useCurrentUser } from '../../services/auth/auth.clerk';
import { createNoAccounts } from '../none/accounts';

/**
 * Accounts on the site: Clerk when the build carries a publishable key, none otherwise
 * (services/auth/auth.clerk.ts explains the switch). Pair it with <WebAccountsProvider>.
 */
export function createWebAccounts(): Accounts {
  if (!ACCOUNTS_ENABLED) return createNoAccounts();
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
            colorPrimary: '#e11d2a',
            fontFamily: "'Nunito', ui-rounded, system-ui, sans-serif",
            borderRadius: '1rem',
          },
          elements: {
            rootBox: 'w-full',
            cardBox: 'w-full shadow-none',
            card: 'shadow-none border-2 border-pg-line-2 rounded-[24px] bg-card',
            headerTitle: 'font-black',
            formButtonPrimary: 'font-black uppercase tracking-wide',
          },
        }}
      />
    ),
  };
}

/**
 * Mounts Clerk around the app when the site has accounts; otherwise renders the app as it is.
 * Clerk's own screens (the sign-in form, the account menu) follow the interface language the page
 * opened in: Portuguese from `@clerk/localizations`, English being Clerk's default. The provider sits
 * outside LocaleProvider, so a language changed in Configurações reaches Clerk on the next load.
 */
export function WebAccountsProvider({ children, locale }: { children: ReactNode; locale: Locale }) {
  if (!ACCOUNTS_ENABLED) return <>{children}</>;
  return (
    <ClerkProvider publishableKey={CLERK_PUBLISHABLE_KEY} afterSignOutUrl="/" localization={locale === 'pt-BR' ? ptBR : undefined}>
      {children}
    </ClerkProvider>
  );
}
