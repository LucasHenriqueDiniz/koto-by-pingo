import type { BannerAdOptions } from '@capacitor-community/admob';
import { beforeEach, describe, expect, it } from 'vitest';
import { RETRY_MS, createBanner } from './banner';

/** The plugin as BannerExecutor.java behaves: an ad that fails takes its view away, and hiding with no view is refused. */
class FakePlugin {
  view: 'none' | 'shown' | 'hidden' = 'none';
  requests = 0;
  getAdaptiveBannerSize = async () => ({ width: 360, height: 50 });
  async showBanner() {
    this.requests += 1;
    if (this.view === 'none') this.view = 'shown';
  }
  async hideBanner() {
    if (this.view === 'none') throw new Error('You tried to hide a banner that was never shown');
    this.view = 'hidden';
  }
  async resumeBanner() {
    if (this.view !== 'none') this.view = 'shown';
  }
}

const options = { adId: 'test' } as BannerAdOptions;
const page = { wanted: true, covered: false, options };
const drill = { wanted: false, covered: false, options };
const underDialog = { wanted: true, covered: true, options };

let plugin: FakePlugin;
let band: number | null;
let clock: number;
let banner: ReturnType<typeof createBanner>;

const fail = () => {
  plugin.view = 'none';
  banner.failed();
};

beforeEach(() => {
  plugin = new FakePlugin();
  band = null;
  clock = 1_000;
  banner = createBanner(plugin, height => (band = height), () => clock);
});

describe('the ad banner', () => {
  it('keeps its space while the ad comes, and gives it back in a drill', async () => {
    await banner.sync(page);
    expect([plugin.view, band]).toEqual(['shown', 60]);
    banner.loaded();
    await banner.sync(drill);
    expect([plugin.view, band]).toEqual(['hidden', null]);
    await banner.sync(page);
    expect([plugin.view, band, plugin.requests]).toEqual(['shown', 60, 1]);
  });

  it('gives its space back when the ad does not come, and leaves none over the drill that follows', async () => {
    await banner.sync(page);
    fail();
    expect(band).toBe(null);
    await banner.sync(drill);
    expect(band).toBe(null);
  });

  it('leaves no space over a drill even when the plugin refuses to hide', async () => {
    await banner.sync(page);
    plugin.view = 'none';
    await banner.sync(drill);
    expect(band).toBe(null);
  });

  it('asks again after a while, and takes space only once that ad is there', async () => {
    await banner.sync(page);
    fail();
    clock += RETRY_MS - 1;
    await banner.sync(page);
    expect([plugin.requests, band]).toEqual([1, null]);
    clock += 1;
    await banner.sync(page);
    expect([plugin.requests, band]).toEqual([2, null]);
    banner.loaded();
    expect([plugin.view, band]).toEqual(['shown', 60]);
  });

  it('takes no space when the ad arrives during a drill', async () => {
    await banner.sync(page);
    await banner.sync(drill);
    banner.loaded();
    banner.resized(60);
    expect([plugin.view, band]).toEqual(['hidden', null]);
  });

  it('does not take for shown an ad that failed while it was being shown', async () => {
    plugin.resumeBanner = async () => fail();
    await banner.sync(page);
    await banner.sync(drill);
    expect(band).toBe(null);
  });

  it('hides over a drill even a banner it was told had failed', async () => {
    await banner.sync(page);
    // The failure of the one before, told after a new one took its place.
    banner.failed();
    await banner.sync(drill);
    expect([plugin.view, band]).toEqual(['hidden', null]);
  });

  it('takes the space for an ad that came, on the second try, before it was shown', async () => {
    await banner.sync(page);
    fail();
    clock += RETRY_MS;
    plugin.resumeBanner = async () => banner.loaded();
    await banner.sync(page);
    expect(band).toBe(60);
  });

  it('keeps the space under a dialog, without the ad', async () => {
    await banner.sync(page);
    banner.loaded();
    await banner.sync(underDialog);
    expect([plugin.view, band]).toEqual(['hidden', 60]);
  });
});
