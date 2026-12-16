import type { ComponentType } from 'react';

/** The shape of an ad slot: a short banner, or a taller rectangle. */
export type AdSlotKind = 'banner' | 'rectangle';

export interface AdSlotProps {
  slot?: AdSlotKind;
  className?: string;
}

/**
 * What a page needs from the platform to show an ad.
 *
 * Where a slot may go is decided by the page, under the rules in CLAUDE.md §4: never inside an
 * exercise card, never next to an answer button. The adapter decides only what fills the slot.
 */
export interface Ads {
  /** Renders the ad for one slot, or nothing when this platform or this user shows no ads. */
  Slot: ComponentType<AdSlotProps>;
  /**
   * The rows the settings show for this platform's ads (the age question, the consent's privacy
   * choices), or undefined where the ads need none. The settings page puts them in a section.
   */
  Settings?: ComponentType;
}
