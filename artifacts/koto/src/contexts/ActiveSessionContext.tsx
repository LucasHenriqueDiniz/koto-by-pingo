import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';

interface SessionOptions {
  focus?: boolean;
  kept?: boolean;
}

interface ActiveSessionContextValue {
  isSessionActive: boolean;
  /**
   * A session that takes the whole page (a trainer, a test): on a phone the app's frame hides the
   * brand bar and the tab bar, and the page shows its own bar with the way out, as pingoestudos.com
   * does on a question.
   */
  isSessionFocused: boolean;
  /** The session is stored as it goes, so leaving it loses nothing. */
  isSessionKept: boolean;
  setSessionActive: (active: boolean, options?: SessionOptions) => void;
}

const ActiveSessionContext = createContext<ActiveSessionContextValue | null>(null);

export function ActiveSessionProvider({ children }: { children: ReactNode }) {
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [isSessionFocused, setIsSessionFocused] = useState(false);
  const [isSessionKept, setIsSessionKept] = useState(false);

  const setSessionActive = useCallback((active: boolean, { focus = false, kept = false }: SessionOptions = {}) => {
    setIsSessionActive(active);
    setIsSessionFocused(active && focus);
    setIsSessionKept(active && kept);
  }, []);

  // The browser's own question says that changes may be lost.
  useEffect(() => {
    if (!isSessionActive || isSessionKept) return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [isSessionActive, isSessionKept]);

  return (
    <ActiveSessionContext.Provider value={{ isSessionActive, isSessionFocused, isSessionKept, setSessionActive }}>
      {children}
    </ActiveSessionContext.Provider>
  );
}

export function useActiveSession() {
  const ctx = useContext(ActiveSessionContext);
  if (!ctx) throw new Error('useActiveSession must be used within ActiveSessionProvider');
  return ctx;
}

/**
 * Marks a training session as running while `active`: leaving the page asks first. With `focus`, the
 * session takes the page on a phone (see `isSessionFocused`); the page then renders a `<SessionBar>`.
 * With `kept`, the question says that what was done is stored, and closing the tab does not ask.
 */
export function useRegisterActiveSession(active: boolean, options: SessionOptions = {}) {
  const { setSessionActive } = useActiveSession();
  const { focus = false, kept = false } = options;
  useEffect(() => {
    setSessionActive(active, { focus, kept });
    return () => setSessionActive(false);
  }, [active, focus, kept, setSessionActive]);
}
