import { beforeEach, expect, it, vi } from 'vitest';
import { FakeStorage } from '../../test/fakeStorage';
import { chooseVoice, getVoice } from './voiceChoice';

const useStored = (content: Record<string, unknown>) => vi.stubGlobal('localStorage', new FakeStorage(content));

beforeEach(() => useStored({}));

it('starts with the first voice, also for settings saved before there was a choice', () => {
  expect(getVoice()).toBe('hana');
  useStored({ 'koto:app_settings': { theme: 'dark', soundEffects: false } });
  expect(getVoice()).toBe('hana');
});

it('keeps the choice beside the other settings', () => {
  useStored({ 'koto:app_settings': { theme: 'dark' } });
  chooseVoice('kenji');
  expect(getVoice()).toBe('kenji');
  expect(JSON.parse(localStorage.getItem('koto:app_settings')!)).toMatchObject({ theme: 'dark', voice: 'kenji' });
  chooseVoice('device');
  expect(getVoice()).toBe('device');
});

it('goes back to the first voice when the one chosen is no longer offered', () => {
  useStored({ 'koto:app_settings': { voice: 'someone' } });
  expect(getVoice()).toBe('hana');
});
