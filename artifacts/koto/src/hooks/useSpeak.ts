import { useCallback } from 'react';
import { usePlatform } from '../contexts/PlatformContext';
import { useStrings } from '../contexts/LocaleContext';
import { toast } from './use-toast';
import type { SpeakCallbacks } from '../ports/speech';

/** Once the learner has read the hint, repeating it on every button would only nag. */
let noVoiceHintShown = false;

/**
 * Reads Japanese aloud through the platform's speech. When the device has no Japanese voice, it
 * says so once per session in a toast; otherwise the button would just stay silent. A caller that
 * shows its own hint, like the kana listening mode, passes `onUnavailable` and gets no toast.
 */
export function useSpeak() {
  const { speech } = usePlatform();
  const noVoice = useStrings().common.speech.noVoice;

  return useCallback(
    (text: string, rate: number, callbacks: SpeakCallbacks = {}) => {
      const showHint = () => {
        if (noVoiceHintShown) return;
        noVoiceHintShown = true;
        toast({ description: noVoice, duration: 8000 });
      };
      speech.speak(text, rate, { ...callbacks, onUnavailable: callbacks.onUnavailable ?? showHint });
    },
    [speech, noVoice],
  );
}
