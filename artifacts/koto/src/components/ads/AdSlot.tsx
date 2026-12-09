import type { AdSlotProps } from '../../ports/ads';
import { usePlatform } from '../../contexts/PlatformContext';

/** An ad slot. Placement rules: CLAUDE.md §4. */
export function AdSlot(props: AdSlotProps) {
  const { ads } = usePlatform();
  return <ads.Slot {...props} />;
}
