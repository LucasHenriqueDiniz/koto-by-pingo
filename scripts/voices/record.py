"""Records one voice: says each text, listens to it, and says it again while it is not right. Third step (README.md).

    record.py <voice> <plan.json> [--minutes 9] [--kind kana|word|sentence] [--limit N] [--part 1/4] [--again]

Stops at the minute it was given and goes on from there the next time. What it did is in .voices/<voice>.jsonl, a line for each
text, and the sound of what passed, or of the best that did not, in .voices/<voice>/<id>.flac. With --again it says only what
is in failed.json, which pack.py wrote, and pack.py keeps the new recording if it passed.
"""
import argparse
import json
import time
from pathlib import Path

import numpy as np
import soundfile

from ear import Ear, as_kana
from pack import VOICES, label
from speakers import RATE, Kokoro, Piper

HOME = Path(__file__).resolve().parents[2] / '.voices'
#: Which vowel each kana ends in.
ROWS = {
    'あ': 'あかがさざただなはばぱまやらわぁゃゎ', 'い': 'いきぎしじちぢにひびぴみりぃ', 'う': 'うくぐすずつづぬふぶぷむゆるゔぅゅ',
    'え': 'えけげせぜてでねへべぺめれぇ', 'お': 'おこごそぞとどのほぼぽもよろをぉょ',
}
#: How sure the first ear must be to stop trying: below it, the surest take of all is kept.
ENOUGH = {'kana': 6, 'word': 3, 'kanji': 3, 'sentence': 0}


def verdict(item, notes):
    """Why a take cannot teach; empty when it can."""
    out = []
    sure = 0.0
    if item['kind'] != 'kana':
        said = as_kana(notes['words'])
        wanted = ''.join(mora['kana'] for mora in item['morae'])
        notes['whole'] = loosely(said) == loosely(wanted)
        # On a long text the first ear stumbles now and then; when the second one wrote it down whole, a tie is enough.
        # A word it wrote down otherwise needs the first ear to be surer than that.
        sure = -3.0 if notes['whole'] else 0.0 if item['kind'] == 'sentence' else 1.5
        if notes['pitch']:
            out.append('pitch')
    if notes['margin'] <= sure:
        out.append('sound')
    if notes['same'] < (.8 if item['kind'] == 'sentence' else .6) and item['kind'] != 'kana':
        out.append('garbled')
    size = len(item['morae'])
    if item['kind'] == 'sentence' and not .09 < notes['pace'] < .45 or item['kind'] != 'sentence' and not .09 * size + .02 < notes['loud'] < .16 * size + (.24 if size > 1 else .36):
        out.append('pace')
    return out


def trim(sound, spans):
    """Cuts the silence around it and brings every file to the same loudness."""
    window = int(RATE * .01)
    level = np.sqrt(np.convolve(sound ** 2, np.ones(window) / window, 'same'))
    loud = np.flatnonzero(level > level.max() * .01)
    # A weak s or h at the start is still the word: what the speaker says about where it begins counts too.
    start = max(0, min(loud[0], int(spans[0][0] * RATE)) - int(.03 * RATE))
    end = min(len(sound), max(loud[-1], int(spans[-1][1] * RATE)) + int(.06 * RATE))
    voiced = level[start:end] > level.max() * .1
    sound = sound[start:end].astype(np.float64)
    fade = int(.008 * RATE)
    sound[:fade] *= np.linspace(0, 1, fade)
    sound[-fade:] *= np.linspace(1, 0, fade)
    sound *= .1 / np.sqrt(np.mean(sound[voiced] ** 2))
    lead = .03
    out = np.concatenate([np.zeros(int(lead * RATE)), np.tanh(sound) if abs(sound).max() > .95 else sound, np.zeros(int(.06 * RATE))])
    return out, [(a - start / RATE + lead, b - start / RATE + lead) for a, b in spans]


def loud(sound):
    """For how long it is heard, without the breath around it, in seconds."""
    window = int(RATE * .02)
    level = np.sqrt(np.convolve(sound ** 2, np.ones(window) / window, 'same'))
    heard = np.flatnonzero(level > level.max() * .1)
    return round((heard[-1] - heard[0]) / RATE, 2)


def loosely(kana):
    """えいが and えーが are one word written in two ways, and so are おう and おー."""
    out = ''
    for c in kana:
        before = next((vowel for vowel, row in ROWS.items() if out[-1:] in row), '') if out else ''
        out += before if c == 'ー' and before else 'え' if c == 'い' and before == 'え' else 'お' if c == 'う' and before == 'お' else c
    return out


def main():
    options = argparse.ArgumentParser()
    options.add_argument('voice')
    options.add_argument('plan')
    options.add_argument('--minutes', type=float, default=9)
    options.add_argument('--kind')
    options.add_argument('--limit', type=int)
    options.add_argument('--part', default='1/1', help='one text in every so many, for machines that share the work')
    options.add_argument('--again', action='store_true')
    options = options.parse_args()
    until = time.time() + options.minutes * 60
    log, folder = HOME / f'{options.voice}.jsonl', HOME / options.voice
    folder.mkdir(exist_ok=True)
    done = {json.loads(line)['id'] for line in log.open()} if log.exists() and not options.again else set()
    todo = [item for item in json.load(open(options.plan)) if item['id'] not in done and options.kind in (None, item['kind'])]
    if options.again:
        failed = json.loads((HOME.parent / 'scripts/voices/failed.json').read_text())
        failed = next(texts for voice, texts in failed.items() if VOICES[voice] == options.voice)
        todo = [item for item in todo if label(item) in failed]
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
                sound, spans = trim(sound, spans)
                notes = {**ear.judge(item, sound, spans), **extra, 'loud': loud(sound), 'take': number}
                notes['wrong'] = verdict(item, notes)
                rank = (-len(notes['wrong']), notes['margin'])
                if best is None or rank > best[0]:
                    best = rank, sound, notes
                if not notes['wrong'] and notes['margin'] > ENOUGH[item['kind']]:
                    break
            if best is None:
                continue
            _, sound, notes = best
            soundfile.write(folder / f"{item['id']}.flac", sound, RATE)
            out.write(json.dumps({'id': item['id'], 'kind': item['kind'], 'say': item['say'], 'written': item['written'], 'seconds': round(len(sound) / RATE, 2), **notes}, ensure_ascii=False) + '\n')
            out.flush()
            count += 1
            passed += not notes['wrong']
    left = len(todo) - count
    print(f'{options.voice}: {passed} of {count} passed now, {left} left')


if __name__ == '__main__':
    main()
