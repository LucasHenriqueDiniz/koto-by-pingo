import type { CSSProperties } from 'react';
import type { Locale } from '../strings/locale';
import list from './areas.json';

/**
 * The areas of the Pingo family, from the list every Pingo site shares. `areas.json` and `shell.css` are copies of what
 * the `concursos-app` repo publishes (scripts/family-shell.mjs): change them there, never here. A new area is one line
 * of that list, and it shows up in the header's menu and in the footer. While its `status` is "soon" the menu only says
 * its name, with no link.
 */
export interface FamilyPlace {
  name: string;
  /** Where the name is not a proper noun. */
  nameEn?: string;
  about: string;
  aboutEn: string;
  url: string;
  /** The tag's colour, the darker edge under it and what is written on it. */
  color: string;
  edge: string;
  on: string;
}

export interface FamilyArea extends FamilyPlace {
  key: string;
  group: string;
  status: 'open' | 'soon';
}

export interface FamilyGroup {
  key: string;
  name: string;
  nameEn: string;
  /** Also the ones that are not open yet, for the menu to announce. */
  areas: readonly FamilyArea[];
}

/** Pingo's head, cut out: the colour under it is the area's. */
export const FAMILY_MARK = '/pingo-head-96.webp';

/** pingoestudos.com, which leads to every area. */
export const FAMILY_FRONT: FamilyPlace = list.front;

/** What the menu writes next to an area that is not open yet. */
export const FAMILY_SOON: { name: string; nameEn: string } = list.soon;

const AREAS = list.areas as readonly FamilyArea[];

export const FAMILY_GROUPS: readonly FamilyGroup[] = list.groups.map(group => ({
  ...group,
  areas: AREAS.filter(area => area.group === group.key),
}));

/** The area this site is. */
export const THIS_AREA: FamilyArea = AREAS.find(area => area.key === 'japones')!;

/** The other areas a page may link to, for a list of the family that leaves this site out. */
export const OTHER_AREAS: readonly FamilyArea[] = AREAS.filter(area => area !== THIS_AREA && area.status === 'open');

export function nameOf(place: { name: string; nameEn?: string }, locale: Locale): string {
  return (locale === 'en' && place.nameEn) || place.name;
}

export function aboutOf(place: FamilyPlace, locale: Locale): string {
  return locale === 'en' ? place.aboutEn : place.about;
}

/** What `shell.css` paints a place with. */
export function colourOf({ color, edge, on }: FamilyPlace): CSSProperties {
  return { '--area': color, '--area-edge': edge, '--area-on': on } as CSSProperties;
}
