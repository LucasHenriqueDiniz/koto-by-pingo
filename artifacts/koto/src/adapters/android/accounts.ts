import type { Accounts } from '../../ports/accounts';
import { createNoAccounts } from '../none/accounts';

/** The Android app ships without accounts (decision D7): everyone is the anonymous visitor. */
export function createAndroidAccounts(): Accounts {
  return createNoAccounts();
}
