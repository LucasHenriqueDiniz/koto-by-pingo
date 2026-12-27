import type { DeviceSpeech } from '../../ports/speech';

/** `ja-JP`, or `ja_JP` as Chrome on Android writes it, or the three-letter `jpn` of some engines. */
const isJapanese = (voice: SpeechSynthesisVoice) => /^(ja|jpn)([-_]|$)/i.test(voice.lang);

/**
 * How long an audio plays before it may be cancelled. Cancelling one that has not started, or is just
 * starting, now and then left Chrome's engine stuck on macOS: no sound until the browser was closed.
 */
const SETTLE_MS = 250;
/** An audio that has not started by now may never do: the next one stops waiting for it. */
const GIVE_UP_MS = 5000;

/**
 * Speech through the Web Speech API.
 *
 * There is deliberately no fallback to Google Translate's text-to-speech URL: it is an
 * undocumented endpoint, and the app must not depend on it (pitch play-app).
 */
export function createWebSpeech(synth: SpeechSynthesis | undefined): DeviceSpeech {
  const isAvailable = () => {
    if (!synth) return false;
    // An empty list means "not known": the browser may still be loading it, and some never fill it
    // and speak all the same.
    const voices = synth.getVoices();
    return voices.length === 0 || voices.some(isJapanese);
  };

  /** The audio the browser has and has not said is over. */
  let playing: { settled: boolean } | null = null;
  /** Plays the newest audio asked for while `playing` could not be cancelled yet. */
  let playWaiting: (() => void) | null = null;
  /** Tells whoever asked for the last audio that it is over. */
  let endLast = () => {};

  return {
    isAvailable,

    // A new audio takes the place of the one before it.
    speak({ say }, rate, { onStart, onEnd, onUnavailable } = {}) {
      if (!synth || !isAvailable()) {
        onUnavailable?.();
        onEnd?.();
        return;
      }
      let ended = false;
      const end = () => {
        if (ended) return;
        ended = true;
        onEnd?.();
      };

      const play = () => {
        const utterance = new SpeechSynthesisUtterance(say);
        utterance.lang = 'ja-JP';
        utterance.rate = rate;
        // With no Japanese voice listed yet, the browser picks one from `lang`.
        const voice = synth.getVoices().find(isJapanese);
        if (voice) utterance.voice = voice;

        const mine = { settled: false };
        playing = mine;
        const playNext = () => {
          const next = playWaiting;
          playWaiting = null;
          next?.();
        };
        const settle = () => {
          if (mine.settled) return;
          mine.settled = true;
          if (playing !== mine || !playWaiting) return;
          synth.cancel();
          playNext();
        };
        utterance.onstart = () => setTimeout(settle, SETTLE_MS);
        setTimeout(settle, GIVE_UP_MS);
        // The browser reports a cancelled audio a moment later, when the new one is already playing.
        utterance.onend = utterance.onerror = () => {
          end();
          if (playing !== mine) return;
          playing = null;
          playNext();
        };
        synth.speak(utterance);
      };

      endLast();
      endLast = end;
      onStart?.();
      const busy = playing !== null && (synth.speaking || synth.pending);
      if (busy && !playing?.settled) {
        playWaiting = play;
        return;
      }
      if (busy) synth.cancel();
      playWaiting = null;
      play();
    },

    stop() {
      endLast();
      if (!synth || playing === null) return;
      if (playing.settled) synth.cancel();
      // Too early to cancel it: the silence waits for its turn, like any other audio.
      else playWaiting = () => {};
    },
  };
}
