import { useCallback } from 'react';
import { usePlatform } from '../contexts/PlatformContext';
import { useStrings } from '../contexts/LocaleContext';
import { toast } from './use-toast';
import type { SpeakCallbacks } from '../ports/speech';
import type { Spoken } from '../services/voice/voiceFile';

/** Once the learner has read the hint, repeating it on every button would only nag. */
let noVoiceHintShown = false;

/**
 * Reads Japanese aloud: the voice the learner chose, or the device's. When neither can, it
 * says so once per session in a toast; otherwise the button would just stay silent. A caller that
 * shows its own hint, like the kana listening mode, passes `onUnavailable` and gets no toast.
 */
export function useSpeak() {
  const { speech } = usePlatform();
  const noVoice = useStrings().common.speech.noVoice;

  return useCallback(
    (line: string | Spoken, rate: number, callbacks: SpeakCallbacks = {}) => {
      const showHint = () => {
        if (noVoiceHintShown) return;
        noVoiceHintShown = true;
        toast({ description: noVoice, duration: 8000 });
      };
      speech.speak(typeof line === 'string' ? { say: line } : line, rate, { ...callbacks, onUnavailable: callbacks.onUnavailable ?? showHint });
    },
    [speech, noVoice],
  );
}
