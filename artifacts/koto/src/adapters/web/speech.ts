import type { Speech } from '../../ports/speech';

/** `ja-JP`, or `ja_JP` as Chrome on Android writes it, or the three-letter `jpn` of some engines. */
const isJapanese = (voice: SpeechSynthesisVoice) => /^(ja|jpn)([-_]|$)/i.test(voice.lang);

/**
 * Speech through the Web Speech API.
 *
 * There is deliberately no fallback to Google Translate's text-to-speech URL: it is an
 * undocumented endpoint, and the app must not depend on it (pitch play-app).
 */
export function createWebSpeech(synth: SpeechSynthesis | undefined): Speech {
  const isAvailable = () => {
    if (!synth) return false;
    // An empty list means "not known": the browser may still be loading it, and some never fill it
    // and speak all the same.
    const voices = synth.getVoices();
    return voices.length === 0 || voices.some(isJapanese);
  };

  /** Ends the audio of the last `speak`, for whoever asked for it. Does nothing once that audio is over. */
  let endLast = () => {};

  return {
    isAvailable,

    speak(text, rate, { onStart, onEnd, onUnavailable } = {}) {
      if (!synth || !isAvailable()) {
        onUnavailable?.();
        onEnd?.();
        return;
      }
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ja-JP';
      utterance.rate = rate;
      // With no Japanese voice listed yet, the browser picks one from `lang`.
      const voice = synth.getVoices().find(isJapanese);
      if (voice) utterance.voice = voice;
      let ended = false;
      const end = () => {
        if (ended) return;
        ended = true;
        onEnd?.();
      };
      utterance.onend = end;
      utterance.onerror = end;

      // A new audio takes the place of the one playing. The browser reports the cancelled one a moment
      // later, when the new one has already started, so the old one ends here and that report is ignored.
      endLast();
      endLast = end;
      if (synth.speaking || synth.pending) synth.cancel();
      onStart?.();
      synth.speak(utterance);
    },
  };
}
