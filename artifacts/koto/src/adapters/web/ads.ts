import type { Ads } from '../../ports/ads';
import { AdPlaceholder } from './AdPlaceholder';

/**
 * The web shows no ad until AdSense approves the site and its ad units exist.
 *
 * An empty dashed "Publicidade" box on every page reads as a site under construction, which is
 * a reason AdSense gives for rejecting one (audit of 2026-12-09, ADS-CONTENT-04). In development
 * the box still shows, so a slot's position can be checked against CLAUDE.md §4.
 */
export function createWebAds({ showPlaceholders }: { showPlaceholders: boolean }): Ads {
  return { Slot: showPlaceholders ? AdPlaceholder : () => null };
}
