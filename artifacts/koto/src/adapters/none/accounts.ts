import type { Accounts } from '../../ports/accounts';
import { ANONYMOUS_SESSION } from '../../services/auth/auth.anonymous';

/**
 * A platform without accounts: everyone is the anonymous visitor, nothing offers sign-in, and the
 * app works on localStorage alone. The Android app (decision D7) and a site built without a Clerk
 * key both use it.
 */
export function createNoAccounts(): Accounts {
  const Nothing = () => null;
  return {
    available: false,
    useCurrentUser: () => ANONYMOUS_SESSION,
    useSessionState: () => 'out',
    useGetToken: () => async () => null,
    useSignOut: () => () => {},
    useManageAccount: () => () => {},
    SignedIn: Nothing,
    SignedOut: ({ children }) => children,
    SignInForm: Nothing,
  };
}
