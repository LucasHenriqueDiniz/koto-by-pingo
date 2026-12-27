import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useLocation } from 'wouter';
import { usePlatform } from '../contexts/PlatformContext';
import { useActiveSession } from '../contexts/ActiveSessionContext';
import { getSyncStatus, onSyncStatus, setAccount, syncProgress, type SyncStatus } from '../services/progress/progress.remote';
import { onProgressChange } from '../services/progress/progress.storage';

/** Practice is sent once the answers stop for this long; leaving the page of the drill, or the tab, sends it at once. */
const QUIET_MS = 10_000;
/** Coming back to the tab after this long looks for what other devices sent. */
const CHECK_AGAIN_MS = 5 * 60_000;

/**
 * Keeps the account up to date while somebody is signed in: reads it when the app opens, and sends what is
 * practised at the end of each drill. Mounted once, inside the router. Without an account it does nothing.
 */
export function useAccountSync(): void {
  const { accounts } = usePlatform();
  const { user, isAuthenticated } = accounts.useCurrentUser();
  const session = accounts.useSessionState();
  const getToken = accounts.useGetToken();
  const [location] = useLocation();
  const token = useRef(getToken);
  token.current = getToken;
  /** Something was practised and not sent yet. */
  const waiting = useRef(false);
  // A visitor is a user too, with an id of its own.
  const userId = isAuthenticated ? user?.id : undefined;

  useEffect(() => {
    if (!userId) {
      setAccount(null, session === 'checking');
      return;
    }
    setAccount({ userId, getToken: () => token.current() });
    let checkedAt = Date.now();
    let timer: ReturnType<typeof setTimeout> | undefined;
    const check = () => {
      checkedAt = Date.now();
      waiting.current = false;
      void syncProgress({ check: true });
    };
    const send = () => {
      clearTimeout(timer);
      if (!waiting.current) return;
      waiting.current = false;
      void syncProgress();
    };
    check();

    const stop = onProgressChange(change => {
      if (change === 'joined') return;
      waiting.current = true;
      clearTimeout(timer);
      timer = setTimeout(send, change === 'erased' ? 0 : QUIET_MS);
    });
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') send();
      else if (getSyncStatus().state === 'error' || Date.now() - checkedAt > CHECK_AGAIN_MS) check();
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('online', check);
    return () => {
      clearTimeout(timer);
      stop();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('online', check);
    };
  }, [userId, session]);

  useEffect(() => {
    if (!waiting.current) return;
    waiting.current = false;
    void syncProgress();
  }, [location]);
}

export function useSyncStatus(): SyncStatus {
  return useSyncExternalStore(onSyncStatus, getSyncStatus, getSyncStatus);
}

/** Pages where something is being answered or read step by step: new numbers wait for the next page. */
const BUSY = /\/(treinar|estudar|revisar|aprender|cartinha|nivelamento|entrar)$|^\/simulados\/.|^\/trilha\/[^/]+\/./;

/**
 * Goes up when progress of another device arrived and the page on screen can be drawn again with it. Used as a
 * `key`: the pages read the progress when they open.
 */
export function useJoinedProgress(): number {
  const [location] = useLocation();
  const { isSessionActive } = useActiveSession();
  const [count, setCount] = useState(0);
  const busy = useRef(false);
  busy.current = isSessionActive || BUSY.test(location);

  useEffect(
    () =>
      onProgressChange(change => {
        if (change === 'joined' && !busy.current) queueMicrotask(() => setCount(n => n + 1));
      }),
    [],
  );
  return count;
}
