import type { ReactNode } from 'react';

/**
 * The icons of the family's bars, drawn with the round strokes of pingoestudos.com (`site-icons.web.tsx` in the
 * `concursos-app` repo), so the header and the tab bar are the same on every Pingo site. Inside the pages the icons are
 * `<MaterialIcon>`.
 */
const PATHS = {
  home: (
    <>
      <path d="M4 11.5 12 5l8 6.5" />
      <path d="M6.5 10v8.5a1 1 0 0 0 1 1H10v-5h4v5h2.5a1 1 0 0 0 1-1V10" />
    </>
  ),
  book: (
    <>
      <path d="M5 5.5A1.5 1.5 0 0 1 6.5 4H19v13H6.5A1.5 1.5 0 0 0 5 18.5z" />
      <path d="M5 18.5A1.5 1.5 0 0 0 6.5 20H19" />
      <path d="M9 8.5h6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  chart: <path d="M5 19.5V11M10 19.5V5.5M15 19.5v-6M20 19.5V9" />,
  user: (
    <>
      <circle cx="12" cy="8.5" r="3.75" />
      <path d="M4.75 19.75a7.25 7.25 0 0 1 14.5 0" />
    </>
  ),
  chevronRight: <path d="m10 6 6 6-6 6" />,
  flame: (
    <path d="M12 20.5c-3.6 0-6-2.4-6-5.7 0-3.3 2.5-5.2 3.4-8.3.2-.7 1-.9 1.5-.4 1 1.1 1.4 2.4 1.4 3.6 1-.6 1.6-1.6 1.8-2.6.1-.6.9-.8 1.3-.3C17 8.6 18 11 18 14.8c0 3.3-2.4 5.7-6 5.7z" />
  ),
  logout: (
    <>
      <path d="M13.5 4.75h4a1.5 1.5 0 0 1 1.5 1.5v11.5a1.5 1.5 0 0 1-1.5 1.5h-4" />
      <path d="m9.5 8-4 4 4 4M5.75 12h9" />
    </>
  ),
  /** These two are this site's own: the path, and the settings. */
  path: (
    <>
      <circle cx="6" cy="18" r="2.25" />
      <circle cx="18" cy="6" r="2.25" />
      <path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5" />
    </>
  ),
  gear: (
    <>
      <circle cx="12" cy="12" r="2.6" />
      <path d="M9.6 5.7 9.8 3h4.4l.2 2.7 1.9 1.1 2.4-1.2 2.1 3.8-2.2 1.5v2.2l2.2 1.5-2.1 3.8-2.4-1.2-1.9 1.1-.2 2.7H9.8l-.2-2.7-1.9-1.1-2.4 1.2-2.1-3.8 2.2-1.5v-2.2L3.2 9.4l2.1-3.8 2.4 1.2z" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type ShellIconName = keyof typeof PATHS;

export function ShellIcon({ name, size }: { name: ShellIconName; size: number }) {
  return (
    <svg
      aria-hidden="true"
      className="pg-icon"
      fill="none"
      focusable="false"
      height={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2.4}
      viewBox="0 0 24 24"
      width={size}
    >
      {PATHS[name]}
    </svg>
  );
}
