"""The pitch of Japanese words: whether a melody is the one of the word, and how to give it that melody.

Tokyo Japanese has two heights and one place where the voice may fall. 雨 falls after あ; 飴 does not fall. Everything here is
in semitones, one number per mora (NaN where the voice does not sound).
"""
import numpy as np
import parselmouth
from parselmouth.praat import call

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


def measured(sound, rate, spans, morae):
    """The voice's height in the second half of each mora, where its vowel is, by Praat."""
    track = parselmouth.Sound(sound.astype(float), rate).to_pitch_ac(time_step=.005, pitch_floor=70, pitch_ceiling=500)
    times, hertz = track.xs(), track.selected_array['frequency']
    out = []
    for (start, end), mora in zip(spans, morae):
        begin = start if len(mora['phones']) == 1 else start + (end - start) * .45
        part = hertz[(times >= begin) & (times <= end) & (hertz > 0)]
        out.append(12 * np.log2(np.median(part)) if len(part) >= 3 and mora['kana'] != 'っ' else np.nan)
    return np.array(out)


def faults(heights, morae, pauses=(), sentence=False):
    """Where the melody is not that of the words. Empty when it is right."""
    out = []
    for phrase in phrases(morae):
        nucleus = morae[phrase[0]]['nucleus']
        size, sung = len(phrase), {at: heights[i] for at, i in enumerate(phrase, 1) if np.isfinite(heights[i])}
        ends = phrase[-1] == len(morae) - 1 or phrase[-1] in pauses
        falls = nucleus < size
        name = ''.join(morae[i]['kana'] for i in phrase)
        if falls:
            # In a sentence the top may come a mora late, as when people talk; never in a word alone, where it is what tells 雨 from 飴.
            tops = [at for at in (nucleus - 1, nucleus, nucleus + 1 if sentence else nucleus) if at in sung]
            drops = [sung[top] - sung[low] for top in tops for low in (nucleus + 1, nucleus + 2, nucleus + 3 if sentence else nucleus + 2) if low > top and low in sung]
            if drops and max(drops) < 2.0:
                out.append(f'{name}: no fall after {nucleus}')
        steps = sorted(sung)
        for at, after in zip(steps, steps[1:]):
            if falls and at >= nucleus:
                break
            # The voice falls inside the last high mora when the next one has no voice, as in ます.
            inside = falls and after == nucleus and nucleus + 1 not in sung
            limit = 4.5 if inside or ends and after == size else 3.0 if sentence else 2.5
            if sung[at] - sung[after] > limit:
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


def sing(sound, rate, spans, morae):
    """The same recording with the melody of the words, by Praat (overlap-add)."""
    heights = measured(sound, rate, spans, morae)
    if not np.isfinite(heights).any():
        return sound
    wave = parselmouth.Sound(sound.astype(float), rate)
    manipulation = call(wave, 'To Manipulation', .01, 70, 500)
    tier = call(manipulation, 'Extract pitch tier')
    points = [(call(tier, 'Get time from index', i), call(tier, 'Get value at index', i)) for i in range(1, call(tier, 'Get number of points') + 1)]
    moves = bend([(start + end) / 2 for start, end in spans], heights, melody(heights, morae), [time for time, _ in points])
    call(tier, 'Remove points between', 0, wave.duration)
    for (time, hertz), move in zip(points, moves):
        call(tier, 'Add point', time, hertz * 2 ** (move / 12))
    call([tier, manipulation], 'Replace pitch tier')
    return call(manipulation, 'Get resynthesis (overlap-add)').values[0]


def steady(sound, rate, spans, morae):
    """The same recording with every mora neither rushed nor drawn out, by Praat: ゆき said slowly enough is ゆうき. In seconds."""
    least, most = (.2, .38) if len(morae) == 1 else (.12, .2)
    wanted = [min(max(end - start, least), most) for start, end in spans]
    rates = [min(max(new / max(end - start, .01), .4), 2.2) for new, (start, end) in zip(wanted, spans)]
    if max(abs(np.log(rates))) < .1:
        return sound, spans
    quiet = .1  # Praat refuses a sound of few milliseconds, so there is silence around it.
    sound, spans = np.pad(sound, int(quiet * rate)), [(start + quiet, end + quiet) for start, end in spans]
    wave = parselmouth.Sound(sound.astype(float), rate)
    manipulation = call(wave, 'To Manipulation', .01, 70, 500)
    tier = call(manipulation, 'Extract duration tier')
    out, clock = [], spans[0][0]
    call(tier, 'Add point', max(0, spans[0][0] - .001), 1)
    for (start, end), speed in zip(spans, rates):
        if end - start > .004:
            call(tier, 'Add point', start + .001, speed)
            call(tier, 'Add point', end - .001, speed)
        out.append((clock, clock + (end - start) * speed))
        clock = out[-1][1]
    call(tier, 'Add point', end + .001, 1)
    call([tier, manipulation], 'Replace duration tier')
    return call(manipulation, 'Get resynthesis (overlap-add)').values[0], out
