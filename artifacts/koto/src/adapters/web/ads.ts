import type { Ads } from '../../ports/ads';
import { AdPlaceholder } from './AdPlaceholder';

/** The web fills every slot with the placeholder until AdSense approves the site. */
export function createWebAds(): Ads {
  return { Slot: AdPlaceholder };
}
