export interface SpeakCallbacks {
  onStart?: () => void;
  /** Fires once when speaking stops, including when it fails or never starts. */
  onEnd?: () => void;
  /** Fires, before `onEnd`, when the platform reports that it could not speak Japanese. */
  onUnavailable?: () => void;
}

/** Speaking Japanese text aloud. */
export interface Speech {
  /** Whether this device can speak Japanese, as far as it can tell right now. */
  isAvailable(): boolean;
  /** Speaks the text in Japanese. `rate` is 1 for normal speed. */
  speak(text: string, rate: number, callbacks?: SpeakCallbacks): void;
}
