import { expect, it, vi } from 'vitest';
import { createAndroidSpeech } from './speech';

const { calls, stop } = vi.hoisted(() => ({
  calls: [] as { text: string; resolve: () => void; reject: (reason: Error) => void }[],
  stop: vi.fn(() => Promise.resolve()),
}));

vi.mock('@capacitor-community/text-to-speech', () => ({
  TextToSpeech: {
    speak: ({ text }: { text: string }) => new Promise<void>((resolve, reject) => calls.push({ text, resolve, reject })),
    stop,
  },
}));

const settle = () => new Promise(resolve => setTimeout(resolve));

function speak(speech: ReturnType<typeof createAndroidSpeech>, say: string) {
  const events: string[] = [];
  speech.speak({ say }, 1, { onStart: () => events.push('start'), onEnd: () => events.push('end'), onUnavailable: () => events.push('unavailable') });
  return events;
}

it('ends a text that another replaced or that was stopped, for the plugin never answers for it', async () => {
  const speech = createAndroidSpeech();
  const first = speak(speech, 'あ');
  const second = speak(speech, 'い');
  expect(first).toEqual(['start', 'end']);
  speech.stop();
  expect(stop).toHaveBeenCalledTimes(1);
  expect(second).toEqual(['start', 'end']);
  calls[1].reject(new Error('stopped'));
  await settle();
  expect(second).toEqual(['start', 'end']);
  expect(speech.isAvailable()).toBe(true);
});

it('knows it has no Japanese after trying', async () => {
  const speech = createAndroidSpeech();
  const events = speak(speech, 'う');
  calls.at(-1)!.reject(new Error('This language is not supported.'));
  await settle();
  expect(events).toEqual(['start', 'unavailable', 'end']);
  expect(speech.isAvailable()).toBe(false);
});
