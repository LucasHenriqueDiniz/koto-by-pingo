import type { Accounts } from '../../ports/accounts';
import { ANONYMOUS_SESSION } from '../../services/auth/auth.anonymous';

/** The Android app ships without accounts (decision D7): everyone is the anonymous visitor. */
export function createAndroidAccounts(): Accounts {
  const Nothing = () => null;
  return {
    available: false,
    useCurrentUser: () => ANONYMOUS_SESSION,
    useGetToken: () => async () => null,
    SignedIn: Nothing,
    SignedOut: ({ children }) => <>{children}</>,
    UserButton: Nothing,
    SignInForm: Nothing,
  };
}
