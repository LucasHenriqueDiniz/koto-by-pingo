import { TextToSpeech } from '@capacitor-community/text-to-speech';
import type { Speech } from '../../ports/speech';

/**
 * Speech through the device's text-to-speech engine. The Android WebView has no Web Speech API, so
 * the web adapter would stay silent there.
 *
 * The engine starts in the background and says no to every language until it is ready, so asking it
 * up front whether Japanese works would give a false no. The answer comes from trying to speak.
 */
export function createAndroidSpeech(): Speech {
  let available = true;

  return {
    isAvailable: () => available,

    speak({ say }, rate, { onStart, onEnd, onUnavailable } = {}) {
      onStart?.();
      TextToSpeech.speak({ text: say, lang: 'ja-JP', rate })
        .then(
          () => {
            available = true;
          },
          () => {
            available = false;
            onUnavailable?.();
          },
        )
        .finally(() => onEnd?.());
    },

    stop() {
      void TextToSpeech.stop().catch(() => undefined);
    },
  };
}
