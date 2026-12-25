import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { VoiceId } from '../../data/voices';
import type { SpeakCallbacks } from '../../ports/speech';
import { voiceFile, type Spoken } from '../../services/voice/voiceFile';
import { createRecordedSpeech, type Player } from './speech';

const RAIN: Spoken = { say: 'あめ', written: '雨' };

/** An <audio> element that plays, or refuses to, when the test says so. */
class FakePlayer {
  src = '';
  playbackRate = 1;
  onended: (() => void) | null = null;
  onerror: (() => void) | null = null;
  onplaying: (() => void) | null = null;
  refuse: ((reason: Error) => void) | null = null;
  asked: string[] = [];
  pause = vi.fn();
  play = () => {
    this.asked.push(this.src);
    return new Promise<void>((_, reject) => {
      this.refuse = reject;
    });
  };
}

/** The voice of the device, that ends when the test says so. */
class FakeDevice {
  said: string[] = [];
  last: SpeakCallbacks = {};
  constructor(public canRead: boolean, private readonly fails = false) {}
  isAvailable = () => this.canRead;
  speak = ({ say }: Spoken, _rate: number, callbacks: SpeakCallbacks = {}) => {
    this.said.push(say);
    this.last = callbacks;
    callbacks.onStart?.();
    if (!this.fails) return;
    callbacks.onUnavailable?.();
    callbacks.onEnd?.();
  };
  stop = vi.fn(() => this.last.onEnd?.());
}

function setUp({ chosen = 'hana', device = new FakeDevice(true), gaps = {}, online = true }: {
  chosen?: VoiceId | 'device'; device?: FakeDevice; gaps?: Partial<Record<VoiceId, string[]>>; online?: boolean;
} = {}) {
  const player = new FakePlayer();
  const createPlayer = vi.fn(() => player as unknown as Player);
  const speech = createRecordedSpeech({
    device, chosen: () => chosen, voices: ['hana', 'aiko', 'kenji'], gaps, base: 'https://voices', createPlayer, isOnline: () => online,
  });
  const say = (line: Spoken, rate = 0.85) => {
    const events: string[] = [];
    speech.speak(line, rate, { onStart: () => events.push('start'), onEnd: () => events.push('end'), onUnavailable: () => events.push('unavailable') });
    return events;
  };
  return { speech, say, player, createPlayer, device };
}

const url = (voice: string, line: Spoken) => `https://voices/${voice}/${voiceFile(line)}.mp3`;
const settle = () => vi.advanceTimersByTimeAsync(0);

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe('the voices of the site', () => {
  it('fetches nothing until something is said', () => {
    const { createPlayer } = setUp();
    expect(createPlayer).not.toHaveBeenCalled();
  });

  it('plays the file of the voice chosen, at the speed asked for, with one element for all', () => {
    const { say, player, createPlayer, device } = setUp({ chosen: 'kenji' });
    const events = say(RAIN);
    expect(player.asked).toEqual([url('kenji', RAIN)]);
    expect(player.playbackRate).toBe(1);
    player.onplaying!();
    vi.advanceTimersByTime(60_000);
    expect(events).toEqual(['start']);
    player.onended!();
    expect(events).toEqual(['start', 'end']);

    say({ say: 'あ' }, 0.425);
    expect(player.playbackRate).toBe(0.5);
    expect(createPlayer).toHaveBeenCalledTimes(1);
    expect(device.said).toEqual([]);
  });

  it('lets the device read when that is the choice, when there is no network and what was never recorded', () => {
    for (const { say, player, device } of [setUp({ chosen: 'device' }), setUp({ online: false }), setUp({ gaps: { hana: [voiceFile(RAIN)] } })]) {
      say(RAIN);
      expect(device.said).toEqual(['あめ']);
      expect(player.asked).toEqual([]);
    }
    const { say, player, device } = setUp();
    say({ ...RAIN, recorded: false });
    expect(device.said).toEqual(['あめ']);
    expect(player.asked).toEqual([]);
  });

  it('lets the device read when the file does not come, and says it started and ended only once', async () => {
    const { say, player, device } = setUp();
    const events = say(RAIN);
    player.onerror!();
    player.refuse!(new Error('not found'));
    await settle();
    expect(device.said).toEqual(['あめ']);
    expect(events).toEqual(['start']);
    device.last.onEnd!();
    expect(events).toEqual(['start', 'end']);
  });

  it('does not wait for a slow file for ever', async () => {
    const { say, player, device } = setUp();
    say(RAIN);
    await vi.advanceTimersByTimeAsync(3900);
    expect(device.said).toEqual([]);
    await vi.advanceTimersByTimeAsync(200);
    expect(player.pause).toHaveBeenCalled();
    expect(device.said).toEqual(['あめ']);
  });

  it('asks another voice of the site when the device cannot read Japanese', async () => {
    const gaps = { hana: [voiceFile(RAIN)], aiko: [voiceFile(RAIN)] };
    const { say, player } = setUp({ device: new FakeDevice(false), gaps });
    const events = say(RAIN);
    expect(player.asked).toEqual([url('kenji', RAIN)]);
    player.onended!();
    expect(events).toEqual(['start', 'end']);

    // Android only knows that it cannot after trying.
    const android = setUp({ device: new FakeDevice(true, true), gaps });
    const heard = android.say(RAIN);
    expect(android.player.asked).toEqual([url('kenji', RAIN)]);
    expect(heard).toEqual(['start']);
    android.player.onended!();
    expect(heard).toEqual(['start', 'end']);
  });

  it('says so when nobody can read it', async () => {
    const offline = setUp({ device: new FakeDevice(false), online: false });
    expect(offline.speech.isAvailable()).toBe(false);
    expect(offline.say(RAIN)).toEqual(['unavailable', 'end']);

    const { say, player } = setUp({ device: new FakeDevice(false) });
    const events = say(RAIN);
    for (let voice = 0; voice < 3; voice += 1) player.onerror!();
    await settle();
    expect(player.asked).toEqual(['hana', 'aiko', 'kenji'].map(voice => url(voice, RAIN)));
    expect(events).toEqual(['start', 'unavailable', 'end']);
  });

  it('says one thing at a time, also between a recording and the device', async () => {
    const { say, player, device } = setUp({ gaps: { hana: [voiceFile({ say: 'い' })] } });
    const first = say(RAIN);
    const late = player.refuse!;
    const second = say({ say: 'い' });
    expect(first).toEqual(['start', 'end']);
    expect(player.pause).toHaveBeenCalled();
    expect(device.said).toEqual(['い']);
    // The browser refuses the first a moment after it was dropped: nobody asks for it any more.
    late(new Error('interrupted'));
    await settle();
    expect(device.said).toEqual(['い']);

    const third = say(RAIN);
    expect(device.stop).toHaveBeenCalled();
    expect(second).toEqual(['start', 'end']);
    expect(third).toEqual(['start']);
  });

  it('stops the device for a recording also after the same text was asked for twice', () => {
    const chosen = { voice: 'device' as VoiceId | 'device' };
    const device = new FakeDevice(true);
    const player = new FakePlayer();
    const speech = createRecordedSpeech({ device, chosen: () => chosen.voice, voices: ['hana'], gaps: {}, base: '', createPlayer: () => player as unknown as Player, isOnline: () => true });
    speech.speak(RAIN, 1);
    const old = device.last;
    speech.speak(RAIN, 1);
    old.onEnd!();
    chosen.voice = 'hana';
    speech.speak(RAIN, 1);
    expect(device.stop).toHaveBeenCalledTimes(1);
  });
});
