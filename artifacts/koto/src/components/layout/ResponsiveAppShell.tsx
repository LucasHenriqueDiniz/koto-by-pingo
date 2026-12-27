import { TopBar } from './TopBar';
import { MobileBottomNav } from './MobileBottomNav';
import { Footer } from './Footer';
import { useActiveSession } from '../../contexts/ActiveSessionContext';
import { useStrings } from '../../contexts/LocaleContext';
import { usePlatform } from '../../contexts/PlatformContext';

/**
 * The frame of every page, the family's (family/shell.css). From 1024px: the top bar with the whole navigation, and the
 * footer. Below it: the brand bar on top and the tab bar at the bottom, like an app. The Android app has no footer:
 * what it leads to is on the home (MoreToStudy) and in the settings.
 */
export function ResponsiveAppShell({ children }: { children: React.ReactNode }) {
  const { isSessionActive, isSessionFocused, isSessionKept } = useActiveSession();
  const { isApp } = usePlatform();
  const t = useStrings();

  /** Leaving a page in the middle of a training session asks first: most sessions would be lost. */
  const guardNav = (e: React.MouseEvent) => {
    if (isSessionActive && !window.confirm(isSessionKept ? t.common.confirmLeaveKeptSession : t.common.confirmLeaveSession)) {
      e.preventDefault();
    }
  };

  return (
    // data-focus: on a phone a focused session's own bars stand in for the brand bar and the tab bar
    // (index.css sets the bars' heights to 0 under it).
    <div className="min-h-screen bg-background" data-focus={isSessionFocused || undefined}>
      <a href="#conteudo" className="pg-skip">{t.common.nav.skip}</a>
      <TopBar guardNav={guardNav} hideOnPhone={isSessionFocused} />

      {/* Below 1024px the tab bar covers the bottom of the page: the padding keeps the end in view. */}
      <div className="flex flex-col min-h-[calc(100vh-var(--app-header-h))] pb-[var(--app-tabbar-h)] lg:pb-0">
        <main id="conteudo" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>

        {/* Hidden while a training or mock-exam session is active. An app has no website's footer. */}
        {!isSessionActive && !isApp && <Footer />}
      </div>

      {!isSessionFocused && <MobileBottomNav guardNav={guardNav} />}
    </div>
  );
}
