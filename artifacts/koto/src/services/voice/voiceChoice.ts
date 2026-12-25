import { useSyncExternalStore } from 'react';
import { VOICE_IDS, VOICES, type VoiceChoice } from '../../data/voices';
import { getSettings, updateSettings } from '../settings/settings.local';

const DEFAULT_VOICE = VOICES[0].id;
const listeners = new Set<() => void>();

/** The voice that reads aloud: the one chosen, or the first, also when a voice chosen before is no longer offered. */
export function getVoice(): VoiceChoice {
  const { voice } = getSettings();
  return voice === 'device' || VOICE_IDS.some(id => id === voice) ? (voice as VoiceChoice) : DEFAULT_VOICE;
}

export function chooseVoice(voice: VoiceChoice): void {
  updateSettings({ voice });
  listeners.forEach(listener => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

/** The voice chosen, the same in every place that shows it. */
export function useVoice(): VoiceChoice {
  return useSyncExternalStore(subscribe, getVoice, () => DEFAULT_VOICE);
}
