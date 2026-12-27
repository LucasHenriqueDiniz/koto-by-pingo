import type { ReactNode } from 'react';
import { Link } from 'wouter';
import { Art } from '@/components/scene/Art';

interface SewnBookProps {
  href: string;
  cover?: 'blue' | 'gold' | 'green' | 'red';
  /** The title is a heading of the page: a shelf of things to read, not of areas. */
  heading?: boolean;
  title: string;
  text?: string;
  /** A small line under the text: when it was written. */
  note?: string;
  slip: string[];
  testId?: string;
}

/** A book sewn the old way, for an area of the site: its name on the cover, and what is inside on the slip. */
export function SewnBook({ href, cover = 'blue', heading, title, text, note, slip, testId }: SewnBookProps) {
  const Title = heading ? 'h2' : 'strong';
  return (
    <Link href={href} className="k-book" data-cover={cover} data-testid={testId}>
      <span>
        <Title className="pn">{title}</Title>
        {text && <span>{text}</span>}
        {note && <small>{note}</small>}
      </span>
      <span className="k-book-slip" aria-hidden="true" lang="ja">{slip.map(glyph => <b key={glyph} className="font-semibold">{glyph}</b>)}</span>
    </Link>
  );
}

/** The mark of a level, in the colour of its place (styles/trip.css). */
export function PlaceBadge({ place, children }: { place: string; children: ReactNode }) {
  return <span className="jr-badge pn" data-place={place}>{children}</span>;
}

/** A postcard of a place, hanging by a peg. The list around it is the string (`k-string`). */
export function Postcard({ href, place, badge, title, text, testId }: { href: string; /** The name of the place in scripts/art. */ place: string; badge: string; title: string; text?: string; testId?: string }) {
  return (
    <Link href={href} className="k-postcard" data-testid={testId}>
      <Art name="kit-peg" className="k-peg" />
      <Art name={`place-${place}`} className="k-postcard-view" />
      <span className="k-postcard-name">
        <PlaceBadge place={place}>{badge}</PlaceBadge>
        <span>
          <strong>{title}</strong>
          {text && <span>{text}</span>}
        </span>
      </span>
    </Link>
  );
}

/** A step's number, in the red of the stamp. */
export const Seal = ({ children }: { children: ReactNode }) => <span className="k-seal pn" aria-hidden="true">{children}</span>;

/** A short label: a count, a state. */
export const Tag = ({ tone, children }: { tone?: 'paper' | 'red'; children: ReactNode }) => <span className="k-tag" data-tone={tone}>{children}</span>;

/** How far something is, from 0 to 1. The number itself is written beside it, so a reader skips the bar. */
export function Meter({ value }: { value: number }) {
  return <span className="k-meter" aria-hidden="true" data-full={value >= 1 || undefined}><span style={{ width: `${Math.round(value * 100)}%` }} /></span>;
}
