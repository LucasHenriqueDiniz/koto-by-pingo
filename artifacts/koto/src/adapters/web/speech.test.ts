import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createWebSpeech } from './speech';

class FakeUtterance {
  lang = '';
  rate = 1;
  voice: { lang: string } | null = null;
  onstart?: () => void;
  onend?: () => void;
  onerror?: () => void;
  constructor(readonly text: string) {}
}

/** The browser's engine, with a voice list that can change after the page has loaded. */
class FakeSynth {
  spoken: FakeUtterance[] = [];
  speaking = false;
  pending = false;
  cancel = vi.fn();
  constructor(public langs: string[]) {}
  getVoices = () => this.langs.map(lang => ({ lang }));
  speak = (utterance: FakeUtterance) => {
    this.spoken.push(utterance);
    this.speaking = true;
  };
}

const speechWith = (synth: FakeSynth | undefined) => createWebSpeech(synth as unknown as SpeechSynthesis | undefined);

/** Speaks and lists the callbacks that ran, in order. */
function speak(speech: ReturnType<typeof createWebSpeech>, text = 'あ') {
  const events: string[] = [];
  speech.speak({ say: text }, 1, {
    onStart: () => events.push('start'),
    onEnd: () => events.push('end'),
    onUnavailable: () => events.push('unavailable'),
  });
  return events;
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal('SpeechSynthesisUtterance', FakeUtterance);
});

afterEach(() => {
  vi.useRealTimers();
});

describe('speech on the site', () => {
  it('says so, and does not speak, when no voice is Japanese', () => {
    const synth = new FakeSynth(['pt-BR', 'en-US', 'jv-ID']);
    expect(speak(speechWith(synth))).toEqual(['unavailable', 'end']);
    expect(synth.spoken).toEqual([]);
  });

  it('says so in a browser that cannot speak at all', () => {
    expect(speak(speechWith(undefined))).toEqual(['unavailable', 'end']);
  });

  it.each(['ja-JP', 'ja_JP', 'ja', 'jpn_JPN'])('speaks with a voice in %s', lang => {
    const synth = new FakeSynth(['pt-BR', lang]);
    const events = speak(speechWith(synth));
    expect(events).toEqual(['start']);
    expect(synth.spoken.map(u => [u.text, u.lang, u.voice?.lang])).toEqual([['あ', 'ja-JP', lang]]);
    synth.spoken[0].onend!();
    expect(events).toEqual(['start', 'end']);
  });

  it('speaks while the list is empty, and warns once it has come without Japanese', () => {
    const synth = new FakeSynth([]);
    const speech = speechWith(synth);
    expect(speak(speech)).toEqual(['start']);
    synth.langs = ['pt-BR'];
    expect(speak(speech)).toEqual(['unavailable', 'end']);
    expect(synth.spoken).toHaveLength(1);
  });

  it('stops the audio that is playing to play a new one', () => {
    const synth = new FakeSynth(['ja-JP']);
    const speech = speechWith(synth);
    const first = speak(speech, 'あ');
    synth.spoken[0].onstart!();
    vi.advanceTimersByTime(300);
    expect(synth.cancel).not.toHaveBeenCalled();
    const second = speak(speech, 'い');
    expect(synth.cancel).toHaveBeenCalledTimes(1);
    expect(synth.spoken.map(u => u.text)).toEqual(['あ', 'い']);
    expect(first).toEqual(['start', 'end']);

    // Chrome tells the cancelled one of its error, and others of its end, after the new one has started.
    synth.spoken[0].onerror!();
    synth.spoken[0].onend!();
    expect(first).toEqual(['start', 'end']);
    expect(second).toEqual(['start']);

    synth.spoken[1].onend!();
    expect(second).toEqual(['start', 'end']);
  });

  it('never cancels an audio that has not started or is just starting, which can jam Chrome, and skips to the newest', () => {
    const synth = new FakeSynth(['ja-JP']);
    const speech = speechWith(synth);
    const events = ['あ', 'い', 'う'].map(text => speak(speech, text));
    expect(synth.cancel).not.toHaveBeenCalled();
    expect(synth.spoken.map(u => u.text)).toEqual(['あ']);
    expect(events).toEqual([['start', 'end'], ['start', 'end'], ['start']]);

    synth.spoken[0].onstart!();
    expect(synth.cancel).not.toHaveBeenCalled();
    vi.advanceTimersByTime(300);
    expect(synth.cancel).toHaveBeenCalledTimes(1);
    expect(synth.spoken.map(u => u.text)).toEqual(['あ', 'う']);
    synth.spoken[0].onerror!();
    synth.spoken[1].onstart!();
    synth.spoken[1].onend!();
    vi.advanceTimersByTime(300);
    expect(events[2]).toEqual(['start', 'end']);
    expect(synth.cancel).toHaveBeenCalledTimes(1);
    expect(synth.spoken).toHaveLength(2);
  });

  it.each(['onend', 'onerror'] as const)('plays the one that waits as soon as the first is over (%s)', over => {
    const synth = new FakeSynth(['ja-JP']);
    const speech = speechWith(synth);
    speak(speech, 'あ');
    speak(speech, 'い');
    synth.spoken[0].onstart!();
    synth.spoken[0][over]!();
    expect(synth.spoken.map(u => u.text)).toEqual(['あ', 'い']);
    vi.advanceTimersByTime(300);
    expect(synth.cancel).not.toHaveBeenCalled();
    expect(synth.spoken).toHaveLength(2);
  });

  it('does not wait for an audio the browser has dropped without a word', () => {
    const synth = new FakeSynth(['ja-JP']);
    const speech = speechWith(synth);
    speak(speech, 'あ');
    synth.speaking = false;
    speak(speech, 'い');
    expect(synth.spoken.map(u => u.text)).toEqual(['あ', 'い']);
  });

  it('does not go back to an audio that waited once a newer one is playing', () => {
    const synth = new FakeSynth(['ja-JP']);
    const speech = speechWith(synth);
    speak(speech, 'あ');
    speak(speech, 'い');
    synth.speaking = false;
    speak(speech, 'う');
    synth.spoken[1].onstart!();
    vi.advanceTimersByTime(300);
    synth.spoken[0].onend!();
    synth.spoken[1].onend!();
    expect(synth.spoken.map(u => u.text)).toEqual(['あ', 'う']);
    expect(synth.cancel).not.toHaveBeenCalled();
  });

  it('stops waiting for an audio that never starts', () => {
    const synth = new FakeSynth(['ja-JP']);
    const speech = speechWith(synth);
    speak(speech, 'あ');
    speak(speech, 'い');
    vi.advanceTimersByTime(5000);
    expect(synth.cancel).toHaveBeenCalledTimes(1);
    expect(synth.spoken.map(u => u.text)).toEqual(['あ', 'い']);
  });

  it('turns the old indicator off before the new one goes on', () => {
    const synth = new FakeSynth(['ja-JP']);
    const speech = speechWith(synth);
    let speaking = false;
    const callbacks = { onStart: () => { speaking = true; }, onEnd: () => { speaking = false; } };
    speech.speak({ say: 'あ' }, 1, callbacks);
    synth.spoken[0].onstart!();
    vi.advanceTimersByTime(300);
    speech.speak({ say: 'い' }, 1, callbacks);
    synth.spoken[0].onerror!();
    expect(speaking).toBe(true);
    synth.spoken[1].onend!();
    expect(speaking).toBe(false);
  });

  it('is quiet when told to stop, and still never cancels an audio that is just starting', () => {
    const synth = new FakeSynth(['ja-JP']);
    const speech = speechWith(synth);
    const first = speak(speech, 'あ');
    speech.stop();
    expect(first).toEqual(['start', 'end']);
    expect(synth.cancel).not.toHaveBeenCalled();
    synth.spoken[0].onstart!();
    vi.advanceTimersByTime(300);
    expect(synth.cancel).toHaveBeenCalledTimes(1);
    synth.spoken[0].onerror!();

    speak(speech, 'い');
    synth.spoken[1].onstart!();
    vi.advanceTimersByTime(300);
    speech.stop();
    expect(synth.cancel).toHaveBeenCalledTimes(2);
    expect(synth.spoken).toHaveLength(2);
  });
});
