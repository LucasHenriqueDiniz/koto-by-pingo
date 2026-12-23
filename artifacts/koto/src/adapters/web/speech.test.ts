import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createWebSpeech } from './speech';

class FakeUtterance {
  lang = '';
  rate = 1;
  voice: { lang: string } | null = null;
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
  speech.speak(text, 1, {
    onStart: () => events.push('start'),
    onEnd: () => events.push('end'),
    onUnavailable: () => events.push('unavailable'),
  });
  return events;
}

beforeEach(() => {
  vi.stubGlobal('SpeechSynthesisUtterance', FakeUtterance);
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

  it('turns the old indicator off before the new one goes on', () => {
    const synth = new FakeSynth(['ja-JP']);
    const speech = speechWith(synth);
    let speaking = false;
    const callbacks = { onStart: () => { speaking = true; }, onEnd: () => { speaking = false; } };
    speech.speak('あ', 1, callbacks);
    speech.speak('い', 1, callbacks);
    synth.spoken[0].onerror!();
    expect(speaking).toBe(true);
    synth.spoken[1].onend!();
    expect(speaking).toBe(false);
  });
});
