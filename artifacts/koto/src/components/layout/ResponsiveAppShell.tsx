import { useEffect, useRef } from 'react';
import { TopBar } from './TopBar';
import { SideNav } from './SideNav';
import { MobileBottomNav } from './MobileBottomNav';
import { Footer } from './Footer';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useActiveSession } from '../../contexts/ActiveSessionContext';
import { useStrings } from '../../contexts/LocaleContext';
import { getSettings } from '../../services/settings/settings.local';

interface ResponsiveAppShellProps {
  children: React.ReactNode;
  sideNav: boolean;
}

/**
 * The frame of every page, as on pingoestudos.com. From 1024px: the top bar, the side navigation
 * and the footer. Below it: the brand bar on top and the tab bar at the bottom, like an app.
 */
export function ResponsiveAppShell({ children, sideNav }: ResponsiveAppShellProps) {
  const [collapsed, setCollapsed] = useLocalStorage('sidebar_collapsed', false);
  const { isSessionActive, isSessionFocused, isSessionKept } = useActiveSession();
  const t = useStrings();
  const autoCollapsedRef = useRef(false);

  const toggleCollapsed = () => {
    autoCollapsedRef.current = false;
    setCollapsed(c => !c);
  };

  useEffect(() => {
    if (!getSettings().autoCollapseSidebarInTraining) return;

    if (isSessionActive) {
      setCollapsed(current => {
        if (!current) {
          autoCollapsedRef.current = true;
          return true;
        }
        return current;
      });
    } else if (autoCollapsedRef.current) {
      autoCollapsedRef.current = false;
      setCollapsed(false);
    }
  }, [isSessionActive, setCollapsed]);

  /** Leaving a page in the middle of a training session asks first: most sessions would be lost. */
  const guardNav = (e: React.MouseEvent) => {
    if (isSessionActive && !window.confirm(isSessionKept ? t.common.confirmLeaveKeptSession : t.common.confirmLeaveSession)) {
      e.preventDefault();
    }
  };

  const offset = !sideNav ? '' : collapsed ? 'lg:pl-[var(--app-sidenav-w-collapsed)]' : 'lg:pl-[var(--app-sidenav-w)]';

  return (
    // data-focus: on a phone a focused session's own bars stand in for the brand bar and the tab bar
    // (index.css sets the bars' heights to 0 under it).
    <div className="min-h-screen bg-background" data-focus={isSessionFocused || undefined}>
      <TopBar guardNav={guardNav} hideOnPhone={isSessionFocused} />

      {sideNav && <SideNav collapsed={collapsed} onToggleCollapse={toggleCollapsed} guardNav={guardNav} />}

      {/* Below 1024px the tab bar covers the bottom of the page: the padding keeps the end in view. */}
      <div className={`flex flex-col min-h-[calc(100vh-var(--app-header-h))] pb-[var(--app-tabbar-h)] lg:pb-0 transition-[padding] duration-200 ${offset}`}>
        <main className="flex-1">
          {children}
        </main>

        {/* Hidden while a training or mock-exam session is active. */}
        {!isSessionActive && <Footer />}
      </div>

      {!isSessionFocused && <MobileBottomNav guardNav={guardNav} />}
    </div>
  );
}
