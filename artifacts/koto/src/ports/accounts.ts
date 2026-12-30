import type { ComponentType, ReactNode } from 'react';
import type { AuthSession } from '../services/auth/auth.types';

/**
 * Signing in, on the platforms that offer it. The app works without an account; one only adds
 * the sync. The hooks follow React's rules: a platform is built once, so they never change.
 */
export interface Accounts {
  /** False where there is no sign-in. Then nothing may link to `/entrar`, and the route is gone. */
  available: boolean;
  /** The current session. The anonymous visitor while it loads, and where there is no sign-in. */
  useCurrentUser(): AuthSession;
  /**
   * Where the session is, for the header: `checking` while this browser has a session that is still being read. A
   * visitor with none is `out` from the first frame.
   */
  useSessionState(): 'out' | 'checking' | 'in';
  /** Returns the function that reads the session token, which is null when nobody is signed in. */
  useGetToken(): () => Promise<string | null>;
  /** Renders its children only for a signed-in user. */
  SignedIn: ComponentType<{ children: ReactNode }>;
  /** Renders its children only once it is known that nobody is signed in. */
  SignedOut: ComponentType<{ children: ReactNode }>;
  /** Returns the function that ends the session. */
  useSignOut(): () => void;
  /** Returns the function that opens the screen where the account itself is changed. */
  useManageAccount(): () => void;
  /** The sign-in form, for `/entrar`. */
  SignInForm: ComponentType;
}
