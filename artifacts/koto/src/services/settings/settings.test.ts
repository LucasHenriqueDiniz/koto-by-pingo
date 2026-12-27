import { beforeEach, expect, test, vi } from 'vitest';
import { FakeStorage } from '../../test/fakeStorage';

/** The default is set once per start of the app: each test starts it again. */
async function start(content: Record<string, unknown> = {}) {
  vi.resetModules();
  vi.stubGlobal('localStorage', new FakeStorage(content));
  return import('./settings.local');
}
beforeEach(() => vi.unstubAllGlobals());

test('the site starts in Portuguese', async () => {
  const { getSettings } = await start();
  expect(getSettings().language).toBe('pt-BR');
});

test("the Android app follows the phone's language, also after another setting is saved", async () => {
  const { followDeviceLanguage, getSettings, updateSettings } = await start();
  followDeviceLanguage();
  expect(getSettings().language).toBe('auto');
  updateSettings({ adsAgeAsked: true });
  expect(getSettings().language).toBe('auto');
});

test('a language someone chose stays', async () => {
  const { followDeviceLanguage, getSettings } = await start({ 'koto:app_settings': { language: 'pt-BR' } });
  followDeviceLanguage();
  expect(getSettings().language).toBe('pt-BR');
});
