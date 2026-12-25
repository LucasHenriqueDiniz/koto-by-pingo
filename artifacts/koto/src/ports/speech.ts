import type { Spoken } from '../services/voice/voiceFile';

export interface SpeakCallbacks {
  onStart?: () => void;
  /** Fires once when speaking stops, including when it fails or never starts. */
  onEnd?: () => void;
  /** Fires, before `onEnd`, when nothing here can say it in Japanese. */
  onUnavailable?: () => void;
}

/** Japanese read aloud by the voice of the device. */
export interface DeviceSpeech {
  /** Whether Japanese can be heard, as far as it can tell right now. */
  isAvailable(): boolean;
  /** Says the text in Japanese, in the place of whatever is being said. `rate` is 1 for normal speed. */
  speak(line: Spoken, rate: number, callbacks?: SpeakCallbacks): void;
  /** Says nothing more. */
  stop(): void;
}

/** Japanese read aloud by a voice of the site, or by the device's. */
export interface Speech extends DeviceSpeech {
  /** Whether the device has a voice for Japanese, as far as it can tell right now. */
  deviceCanRead(): boolean;
}
