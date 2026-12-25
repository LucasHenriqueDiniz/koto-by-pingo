import type { DeviceSpeech, SpeakCallbacks, Speech } from '../../ports/speech';
import type { VoiceId } from '../../data/voices';
import { voiceFile, type Spoken } from '../../services/voice/voiceFile';

/** How slowly the voices read (SPEED in scripts/voices/speakers.py). A file plays as it is at this rate. */
const RECORDED_RATE = 0.85;
/** A sound that takes longer than this comes too late to be the answer to a tap. */
const PATIENCE_MS = 4000;

/** What this needs of an <audio> element, so that a test can play the part of one. */
export type Player = Pick<HTMLAudioElement, 'src' | 'playbackRate' | 'play' | 'pause' | 'onended' | 'onerror' | 'onplaying'>;

interface RecordedSpeechOptions {
  /** The voice of the device: it reads what was not recorded, and everything when a file does not come. */
  device: DeviceSpeech;
  /** The voice the learner chose, or the device's. Asked for at every sound. */
  chosen: () => VoiceId | 'device';
  /** Every voice, in the order they are offered. */
  voices: readonly VoiceId[];
  /** What each voice said wrong when it was recorded, so there is no file of it. */
  gaps: Partial<Record<VoiceId, readonly string[]>>;
  /** Where the files are. */
  base: string;
  createPlayer?: () => Player;
  isOnline?: () => boolean;
}

/**
 * Speech from recordings: a small file for each text and voice, fetched when it is asked for and never before.
 *
 * With no file the device reads the text. Where the device has no Japanese voice either, which is the common Windows
 * in Brazil, another voice that has the text does.
 */
export function createRecordedSpeech({
  device, chosen, voices, gaps, base,
  createPlayer = () => new Audio(),
  isOnline = () => navigator.onLine !== false,
}: RecordedSpeechOptions): Speech {
  const missing = Object.fromEntries(voices.map(voice => [voice, new Set(gaps[voice])])) as Record<VoiceId, Set<string>>;
  /** One element for every sound: iOS lets only the one a tap has started play again by itself. */
  let player: Player | null = null;
  /** Lets go of the recording being played, and tells who asked for it. */
  let endLast = () => {};
  /** Stands for what the device is reading, if it is. */
  let onDevice: symbol | null = null;

  function hush() {
    endLast();
    if (onDevice) device.stop();
    onDevice = null;
  }

  function play(voice: VoiceId, file: string, rate: number, onEnd: () => void, onFail: () => void) {
    hush();
    player ??= createPlayer();
    const mine = player;
    const release = () => {
      clearTimeout(patience);
      mine.onended = mine.onerror = mine.onplaying = null;
      endLast = () => {};
    };
    const fail = () => {
      if (mine.onended !== finish) return;
      release();
      mine.pause();
      onFail();
    };
    const finish = () => {
      release();
      onEnd();
    };
    const patience = setTimeout(fail, PATIENCE_MS);
    mine.onended = finish;
    mine.onerror = fail;
    mine.onplaying = () => clearTimeout(patience);
    mine.src = `${base}/${voice}/${file}.mp3`;
    mine.playbackRate = rate / RECORDED_RATE;
    endLast = () => {
      release();
      mine.pause();
      onEnd();
    };
    // Refused with no tap before it, or when the file is not there: `onerror` may say it too, and only the first counts.
    mine.play()?.catch(fail);
  }

  function speak(line: Spoken, rate: number, callbacks: SpeakCallbacks = {}) {
    endLast();
    const file = voiceFile(line);
    const voice = chosen();
    const canPlay = line.recorded !== false && isOnline();
    /** The other voices that have it, for a device that cannot read Japanese. */
    const others = canPlay ? voices.filter(other => other !== voice && !missing[other].has(file)) : [];
    let started = false;
    const start = () => {
      if (!started) callbacks.onStart?.();
      started = true;
    };

    const askOthers = () => {
      const next = others.shift();
      if (next === undefined) {
        callbacks.onUnavailable?.();
        callbacks.onEnd?.();
        return;
      }
      start();
      play(next, file, rate, () => callbacks.onEnd?.(), askOthers);
    };
    const askDevice = () => {
      if (!device.isAvailable()) return askOthers();
      let failed = false;
      const mine = Symbol(line.say);
      onDevice = mine;
      device.speak(line, rate, {
        onStart: start,
        onUnavailable: () => {
          failed = true;
        },
        onEnd: () => {
          if (onDevice === mine) onDevice = null;
          if (failed) askOthers();
          else callbacks.onEnd?.();
        },
      });
    };

    if (voice === 'device' || !canPlay || missing[voice].has(file)) return askDevice();
    start();
    play(voice, file, rate, () => callbacks.onEnd?.(), askDevice);
  }

  return {
    isAvailable: () => device.isAvailable() || isOnline(),
    deviceCanRead: () => device.isAvailable(),
    speak,
    stop: hush,
  };
}
