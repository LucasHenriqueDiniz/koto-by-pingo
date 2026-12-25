"""The pitch of Japanese words: whether a melody is the one of the word, and how to give it that melody.

Tokyo Japanese has two heights and one place where the voice may fall. 雨 falls after あ; 飴 does not fall. Everything here is
in semitones, one number per mora (NaN where the voice does not sound).
"""
import numpy as np

STEP = 5.0  # From low to high, about what a calm reader does.
SLOPE = -0.15  # The voice comes down a little at every mora.


def phrases(morae):
    """Lists of positions, one for each accent phrase."""
    out = []
    for i, mora in enumerate(morae):
        if i == 0 or mora['phrase'] != morae[i - 1]['phrase']:
            out.append([])
        out[-1].append(i)
    return out


def faults(heights, morae, pauses=()):
    """Where the melody is not that of the words. Empty when it is right."""
    out = []
    for phrase in phrases(morae):
        nucleus = morae[phrase[0]]['nucleus']
        sung = [(at, heights[i]) for at, i in enumerate(phrase, 1) if np.isfinite(heights[i])]
        ends = phrase[-1] == len(morae) - 1 or phrase[-1] in pauses
        falls = nucleus < len(phrase)
        name = ''.join(morae[i]['kana'] for i in phrase)
        if falls:
            top = [h for at, h in sung if at <= nucleus]
            low = [h for at, h in sung if at > nucleus]
            if top and low and max(top[-2:]) - min(low[:2]) < 2.0:
                out.append(f'{name}: no fall after {nucleus}')
        for (at, high), (after, height) in zip(sung, sung[1:]):
            if falls and at >= nucleus:
                break
            limit = 4.5 if ends and after == len(phrase) else 2.5
            if high - height > limit:
                out.append(f'{name}: falls after {at}')
                break
    return out


def melody(heights, morae):
    """The heights the words should have, around those the voice already has."""
    out = np.array(heights, dtype=float)
    before = np.inf
    for phrase in phrases(morae):
        shape = np.array([(1.0 if morae[i]['high'] else 0.35 if at == 0 else 0.0) * STEP + SLOPE * at for at, i in enumerate(phrase)])
        sung = np.isfinite(out[phrase])
        if not sung.any():
            continue
        base = min(float(np.median((out[phrase] - shape)[sung])), before + 1.0)
        out[phrase] = np.where(sung, base + shape, np.nan)
        before = base
    return out


def bend(times, heights, wanted, at):
    """How many semitones to move the voice at each instant of `at`, going smoothly from the middle of one mora to the next."""
    sung = np.isfinite(heights)
    return np.interp(at, np.asarray(times)[sung], (wanted - heights)[sung]) if sung.any() else np.zeros(len(at))
