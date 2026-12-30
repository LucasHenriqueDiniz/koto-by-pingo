import { useEffect } from 'react';
import { usePlatform } from '../../contexts/PlatformContext';
import { keepAdFreeOnlyFor, saveAdFree } from '../../services/plan/plan.local';
import { AD_FREE_ACCOUNTS, fetchAdFreeUntil } from '../../services/plan/plan.remote';

/** Asks, once per visit, whether the signed-in account has no ads. Shows nothing, and locks nothing. */
export function AdFreeAccount() {
  const { accounts } = usePlatform();
  if (!AD_FREE_ACCOUNTS || !accounts.available) return null;
  return (
    <>
      <accounts.SignedIn><Ask /></accounts.SignedIn>
      <accounts.SignedOut><Forget /></accounts.SignedOut>
    </>
  );
}

function Ask() {
  const { accounts } = usePlatform();
  const getToken = accounts.useGetToken();
  const account = accounts.useCurrentUser().user?.id;
  useEffect(() => {
    if (!account) return;
    let gone = false;
    keepAdFreeOnlyFor(account);
    // With no answer, what the last visit learned of this account still holds until its date.
    fetchAdFreeUntil(getToken).then(until => { if (!gone) saveAdFree(until ? { until, account } : null); }, () => {});
    return () => { gone = true; };
    // The token function is a new one on every render of Clerk's hook; the account is what matters.
  }, [account]);
  return null;
}

/** Signing out takes the account's date with it. */
function Forget() {
  useEffect(() => saveAdFree(null), []);
  return null;
}
