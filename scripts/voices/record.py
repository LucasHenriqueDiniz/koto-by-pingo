"""Records one voice: says each text, listens to it, and says it again while it is not right. Third step (README.md).

    record.py <voice> <plan.json> [--minutes 9] [--kind kana|word|sentence] [--limit N] [--part 1/4]

Stops at the minute it was given and goes on from there the next time. What it did is in .voices/<voice>.jsonl, a line for each
text, and the sound of what passed, or of the best that did not, in .voices/<voice>/<id>.flac.
"""
import argparse
import json
import time
from pathlib import Path

import numpy as np
import soundfile

from ear import Ear, as_kana
from speakers import RATE, Kokoro, Piper

HOME = Path(__file__).resolve().parents[2] / '.voices'
#: How sure the first ear must be to stop trying: below it, the surest take of all is kept.
ENOUGH = {'kana': 6, 'word': 3, 'kanji': 3, 'sentence': 0}


def verdict(item, notes):
    """Why a take cannot teach; empty when it can."""
    out = []
    sure = 0.0
    if item['kind'] != 'kana':
        said = as_kana(notes['words'])
        wanted = ''.join(mora['kana'] for mora in item['morae'])
        notes['whole'] = said == wanted
        # On a long text the first ear stumbles now and then; when the second one wrote it down whole, a tie is enough.
        sure = -3.0 if notes['whole'] else 0.0
        if notes['pitch']:
            out.append('pitch')
    if notes['margin'] <= sure:
        out.append('sound')
    if notes['same'] < (.8 if item['kind'] == 'sentence' else .6) and item['kind'] != 'kana':
        out.append('garbled')
    if not .07 < notes['pace'] < .45 and item['kind'] != 'kana':
        out.append('pace')
    return out


def trim(sound):
    """Cuts the silence around it and brings every file to the same loudness."""
    window = int(RATE * .01)
    level = np.sqrt(np.convolve(sound ** 2, np.ones(window) / window, 'same'))
    loud = np.flatnonzero(level > level.max() * .02)
    start, end = max(0, loud[0] - int(.03 * RATE)), min(len(sound), loud[-1] + int(.08 * RATE))
    sound = sound[start:end].astype(np.float64)
    fade = int(.008 * RATE)
    sound[:fade] *= np.linspace(0, 1, fade)
    sound[-fade:] *= np.linspace(1, 0, fade)
    voiced = level[start:end] > level.max() * .1
    sound *= .1 / np.sqrt(np.mean(sound[voiced] ** 2))
    return np.concatenate([np.zeros(int(.03 * RATE)), np.tanh(sound * 1.0) if abs(sound).max() > .95 else sound, np.zeros(int(.06 * RATE))])


def main():
    options = argparse.ArgumentParser()
    options.add_argument('voice')
    options.add_argument('plan')
    options.add_argument('--minutes', type=float, default=9)
    options.add_argument('--kind')
    options.add_argument('--limit', type=int)
    options.add_argument('--part', default='1/1', help='one text in every so many, for machines that share the work')
    options = options.parse_args()
    until = time.time() + options.minutes * 60
    log, folder = HOME / f'{options.voice}.jsonl', HOME / options.voice
    folder.mkdir(exist_ok=True)
    done = {json.loads(line)['id'] for line in log.open()} if log.exists() else set()
    todo = [item for item in json.load(open(options.plan)) if item['id'] not in done and options.kind in (None, item['kind'])]
    part, parts = map(int, options.part.split('/'))
    todo = todo[part - 1::parts][:options.limit]
    speaker, ear = (Piper if options.voice == 'piper' else Kokoro)(options.voice), Ear()
    print(f'{len(done)} done, {len(todo)} to go; ready after {time.time() - until + options.minutes * 60:.0f}s', flush=True)
    passed = count = 0
    with log.open('a') as out:
        for item in todo:
            if time.time() > until:
                break
            best = None
            for number, take in enumerate(speaker.takes(item)):
                sound, spans, extra = speaker.say(item, **take)
                if len(sound) < RATE * .05 or not np.isfinite(sound).all():
                    continue
                notes = {**ear.judge(item, sound, spans), **extra, 'take': number}
                notes['wrong'] = verdict(item, notes)
                rank = (-len(notes['wrong']), notes['margin'])
                if best is None or rank > best[0]:
                    best = rank, sound, notes
                if not notes['wrong'] and notes['margin'] > ENOUGH[item['kind']]:
                    break
            if best is None:
                continue
            _, sound, notes = best
            sound = trim(sound)
            soundfile.write(folder / f"{item['id']}.flac", sound, RATE)
            out.write(json.dumps({'id': item['id'], 'kind': item['kind'], 'say': item['say'], 'written': item['written'], 'seconds': round(len(sound) / RATE, 2), **notes}, ensure_ascii=False) + '\n')
            out.flush()
            count += 1
            passed += not notes['wrong']
    left = len(todo) - count
    print(f'{options.voice}: {passed} of {count} passed now, {left} left')


if __name__ == '__main__':
    main()
