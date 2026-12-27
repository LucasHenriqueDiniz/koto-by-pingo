import { ResponsiveAppShell } from './ResponsiveAppShell';

export function AppLayout({ children }: { children: React.ReactNode }) {
  return <ResponsiveAppShell>{children}</ResponsiveAppShell>;
}
