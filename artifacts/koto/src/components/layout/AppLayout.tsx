import { ResponsiveAppShell } from './ResponsiveAppShell';

interface AppLayoutProps {
  children: React.ReactNode;
  /**
   * Without the side navigation on a wide screen: the landing page, which is the site's front
   * door rather than a page of the app. The top bar, the tab bar and the footer stay.
   */
  sideNav?: boolean;
}

export function AppLayout({ children, sideNav = true }: AppLayoutProps) {
  return (
    <ResponsiveAppShell sideNav={sideNav}>
      {children}
    </ResponsiveAppShell>
  );
}
