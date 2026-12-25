import type { Spoken } from '../services/voice/voiceFile';

export interface SpeakCallbacks {
  onStart?: () => void;
  /** Fires once when speaking stops, including when it fails or never starts. */
  onEnd?: () => void;
  /** Fires, before `onEnd`, when nothing here can say it in Japanese. */
  onUnavailable?: () => void;
}

/** Speaking Japanese text aloud. */
export interface Speech {
  /** Whether Japanese can be heard on this device, as far as it can tell right now. */
  isAvailable(): boolean;
  /** Says the text in Japanese, in the place of whatever is being said. `rate` is 1 for normal speed. */
  speak(line: Spoken, rate: number, callbacks?: SpeakCallbacks): void;
  /** Says nothing more. */
  stop(): void;
}
