import { TextToSpeech } from '@capacitor-community/text-to-speech';
import type { DeviceSpeech } from '../../ports/speech';

/**
 * Speech through the device's text-to-speech engine. The Android WebView has no Web Speech API, so
 * the web adapter would stay silent there.
 *
 * The engine starts in the background and says no to every language until it is ready, so asking it
 * up front whether Japanese works would give a false no. The answer comes from trying to speak.
 */
export function createAndroidSpeech(): DeviceSpeech {
  let available = true;
  /** Tells whoever asked for the last text that it is over: the plugin never answers for one it stopped. */
  let endLast = () => {};

  return {
    isAvailable: () => available,

    speak({ say }, rate, { onStart, onEnd, onUnavailable } = {}) {
      endLast();
      let ended = false;
      const end = () => {
        if (ended) return;
        ended = true;
        onEnd?.();
      };
      endLast = end;
      onStart?.();
      TextToSpeech.speak({ text: say, lang: 'ja-JP', rate })
        .then(
          () => {
            available = true;
          },
          () => {
            if (ended) return;
            available = false;
            onUnavailable?.();
          },
        )
        .finally(end);
    },

    stop() {
      endLast();
      void TextToSpeech.stop().catch(() => undefined);
    },
  };
}
