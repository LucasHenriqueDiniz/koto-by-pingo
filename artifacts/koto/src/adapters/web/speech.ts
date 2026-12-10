import type { Speech } from '../../ports/speech';

/**
 * Speech through the Web Speech API.
 *
 * There is deliberately no fallback to Google Translate's text-to-speech URL: it is an
 * undocumented endpoint, and the app must not depend on it (pitch play-app).
 */
export function createWebSpeech(synth: SpeechSynthesis | undefined): Speech {
  const japaneseVoice = () => synth?.getVoices().find(voice => voice.lang.startsWith('ja'));

  return {
    isAvailable() {
      if (!synth) return false;
      // Browsers load the voice list asynchronously; an empty list means "not known yet".
      const voices = synth.getVoices();
      return voices.length === 0 || voices.some(voice => voice.lang.startsWith('ja'));
    },

    speak(text, rate, { onStart, onEnd } = {}) {
      if (!synth) {
        onEnd?.();
        return;
      }
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ja-JP';
      utterance.rate = rate;
      // With no Japanese voice listed yet, the browser picks one from `lang`.
      const voice = japaneseVoice();
      if (voice) utterance.voice = voice;
      utterance.onend = () => onEnd?.();
      utterance.onerror = () => onEnd?.();
      onStart?.();
      synth.speak(utterance);
    },
  };
}
