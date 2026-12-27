import type { AdSlotProps } from '../../ports/ads';
import { usePlatform } from '../../contexts/PlatformContext';

/** An ad slot. Placement rules: CLAUDE.md §4. */
export function AdSlot(props: AdSlotProps) {
  const { ads } = usePlatform();
  return <ads.Slot {...props} />;
}

/**
 * The slot at the end of a page, a hand (150px) away from the last thing to tap. Takes no room when there is no ad.
 */
export function EndOfPageAd() {
  return (
    <div className="mt-[150px] empty:hidden">
      <AdSlot slot="banner" />
    </div>
  );
}
