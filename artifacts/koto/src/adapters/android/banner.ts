import type { AdMobPlugin, BannerAdOptions } from '@capacitor-community/admob';

/** The anchored adaptive banner is 50 to 90 dp tall depending on the width; 60 on a common phone. */
const MIN_BANNER_DP = 60;
/** How long after an ad that did not come the next one may be asked for. */
export const RETRY_MS = 60_000;

type BannerPlugin = Pick<AdMobPlugin, 'getAdaptiveBannerSize' | 'showBanner' | 'hideBanner' | 'resumeBanner'>;

/** What the screen wants of the banner now. */
export interface BannerWish {
  /** The screen has an ad. */
  wanted: boolean;
  /** Something is open over the page: the banner leaves and its space stays, so that the page does not move. */
  covered: boolean;
  options: BannerAdOptions;
}

/**
 * The one native banner and the space the page keeps for it. The space is only there while an ad is, or may be, on its
 * way: with no ad (no network, a blocker, nothing to serve) it goes, and it never stays on a screen that did not ask for
 * it, where it would cover the buttons.
 *
 * When an ad does not come, the plugin removes its view, and from then on refuses to hide it: `failed` has to be told.
 */
export function createBanner(plugin: BannerPlugin, setBand: (heightDp: number | null) => void, now: () => number = Date.now) {
  /** The options of the banner the plugin holds, shown or hidden; null with none. */
  let held: string | null = null;
  let visible = false;
  /** Whether one was ever asked for. */
  let used = false;
  let height = MIN_BANNER_DP;
  let failedAt: number | null = null;

  async function hide() {
    if (!used) return;
    visible = false;
    try {
      // Even when none should be there: a failure told late may be about a banner already replaced.
      await plugin.hideBanner();
    } catch {
      // There is none to hide.
      held = null;
    }
  }

  return {
    /** Makes the screen agree with the wish. One call at a time. */
    async sync({ wanted, covered, options }: BannerWish) {
      if (!wanted) {
        await hide();
        setBand(null);
        return;
      }
      if (covered) return hide();
      if (failedAt !== null && now() - failedAt < RETRY_MS) return;

      const size = await plugin.getAdaptiveBannerSize();
      height = Math.max(height, size.height);
      // The space first, at the height the ad will have, so the page does not jump when it arrives. After one that did
      // not come, the space waits for the ad.
      if (failedAt === null) setBand(height);
      const key = JSON.stringify(options);
      if (key !== held) {
        held = key;
        used = true;
        try {
          await plugin.showBanner(options);
        } catch (error) {
          this.failed();
          throw error;
        }
      }
      // showBanner on a hidden banner changes it but leaves it hidden.
      if (!visible && held !== null) await plugin.resumeBanner();
      // It may have failed meanwhile.
      visible = held !== null;
      // The ad may have come before this line, on a second try that waited for it to take its space.
      if (visible && failedAt === null) setBand(height);
    },
    resized(next: number) {
      if (!visible || next <= 0) return;
      height = Math.max(height, next);
      if (failedAt === null) setBand(height);
    },
    loaded() {
      failedAt = null;
      if (visible) setBand(height);
    },
    /** The ad did not come, or its next one did not: the plugin has removed the view. */
    failed() {
      failedAt = now();
      held = null;
      visible = false;
      setBand(null);
    },
  };
}
