import type { ReactNode } from 'react';

/** A link to another site, in a tab of its own; in the app, in the phone's browser. */
export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
