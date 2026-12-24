import type { ReactNode } from 'react';
import { Art } from '@/components/scene/Art';
import { Crumbs, type Crumb } from '@/components/ui/Crumbs';
import { Pose, type PoseName } from '@/components/ui/Pose';
import { PlaceBadge } from './Things';

interface PageTopProps {
  crumbs: Crumb[];
  title: string;
  lead?: string;
  /** Pingo standing on the edge of the desk, in the pose of what the page is for; none when the page below shows him. */
  pose?: PoseName;
  /** What he shows on his board (the `showing` pose). */
  board?: string;
  /** The buttons or labels under the title. */
  children?: ReactNode;
}

/** The top of a tool's page: its name on the wall, and Pingo at the desk where the page begins. */
export function PageTop({ crumbs, title, lead, pose, board, children }: PageTopProps) {
  return (
    <header className="k-top">
      <div className="k-top-in">
        <div className="k-top-text">
          <Crumbs crumbs={crumbs} />
          <h1 className="pn">{title}</h1>
          {lead && <p>{lead}</p>}
          {children && <div className="k-top-actions">{children}</div>}
        </div>
        {pose && (
          <span className="k-top-pingo" aria-hidden="true" data-pose={pose}>
            <Pose pose={pose} className="w-full" />
            {board && <b lang="ja">{board}</b>}
          </span>
        )}
      </div>
    </header>
  );
}

interface PlaceTopProps {
  crumbs: Crumb[];
  /** The name of the place in scripts/art. */
  place: string;
  badge: string;
  title: ReactNode;
  lead?: ReactNode;
  /** What else is known of it, in a line under the lead. */
  children?: ReactNode;
  /** Pingo on the edge of the sign, when he is not happy. */
  pingo?: ReactNode;
}

/** The top of a page of the path: where in the journey it happens, and its name on the sign. */
export function PlaceTop({ crumbs, place, badge, title, lead, children, pingo = <Pose pose="happy" className="w-full" /> }: PlaceTopProps) {
  return (
    <header className="k-place" data-place={place}>
      <Art name={`place-${place}`} className="k-place-view" />
      <Crumbs crumbs={crumbs} className="k-place-crumbs" />
      <div className="jr-sign k-place-sign">
        <span className="k-place-pingo" aria-hidden="true">{pingo}</span>
        <PlaceBadge place={place}>{badge}</PlaceBadge>
        <div>
          <h1 className="pn">{title}</h1>
          {lead}
          {children && <p className="k-place-notes">{children}</p>}
        </div>
      </div>
    </header>
  );
}
