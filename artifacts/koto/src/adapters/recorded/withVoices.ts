import type { DeviceSpeech } from '../../ports/speech';
import gaps from '../../data/voiceGaps.json';
import { VOICE_BASE, VOICE_IDS } from '../../data/voices';
import { getVoice } from '../../services/voice/voiceChoice';
import { createRecordedSpeech } from './speech';

/** The voices of the site, over the one of the device. */
export const withVoices = (device: DeviceSpeech) => createRecordedSpeech({ device, chosen: getVoice, voices: VOICE_IDS, gaps, base: VOICE_BASE });
