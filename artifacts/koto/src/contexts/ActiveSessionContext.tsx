import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';

interface ActiveSessionContextValue {
  isSessionActive: boolean;
  /**
   * A session that takes the whole page (a trainer, a test): on a phone the app's frame hides the
   * brand bar and the tab bar, and the page shows its own bar with the way out, as pingoestudos.com
   * does on a question.
   */
  isSessionFocused: boolean;
  setSessionActive: (active: boolean, focused?: boolean) => void;
}

const ActiveSessionContext = createContext<ActiveSessionContextValue | null>(null);

export function ActiveSessionProvider({ children }: { children: ReactNode }) {
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [isSessionFocused, setIsSessionFocused] = useState(false);

  const setSessionActive = useCallback((active: boolean, focused = false) => {
    setIsSessionActive(active);
    setIsSessionFocused(active && focused);
  }, []);

  useEffect(() => {
    if (!isSessionActive) return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [isSessionActive]);

  return (
    <ActiveSessionContext.Provider value={{ isSessionActive, isSessionFocused, setSessionActive }}>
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
 */
export function useRegisterActiveSession(active: boolean, options: { focus?: boolean } = {}) {
  const { setSessionActive } = useActiveSession();
  const focus = options.focus ?? false;
  useEffect(() => {
    setSessionActive(active, focus);
    return () => setSessionActive(false);
  }, [active, focus, setSessionActive]);
}
