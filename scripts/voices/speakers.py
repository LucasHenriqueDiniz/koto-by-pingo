"""The two programs that speak. Each gives a take: the sound at 24 kHz and where every mora starts and ends, in seconds."""
import importlib.util
import json
import sys
import types
from math import gcd
from pathlib import Path

import numpy as np

import pitch

RATE = 24000
MODELS = Path(__file__).resolve().parents[2] / '.voices/models'
PACE = 0.18  # Seconds for each mora, slow enough for someone who is starting; the app plays the files as they are.

# A short word said alone comes out mumbled: both programs learned from whole sentences. So it is said after something else,
# with a pause between, and cut out.
NEXT, THEN, AGAIN = "=つぎ'わ", "=それで'わ", "=もーいちど"
IS = "=で'す"
VOICELESS = 'ptkʦʨsɕçɸh'


def compose(item, before=None, after=None, times=1):
    """The text among others: all the morae, and which of them are the text."""
    from front import spell
    parts = [*([spell(before)] if before else []), *[item['morae']] * times, *([spell(after)] if after else [])]
    chosen = (1 if before else 0) + times // 2
    morae, pauses, where = [], [], None
    for number, part in enumerate(parts):
        start = len(morae)
        if start:
            pauses.append(start - 1)
        if number == chosen:
            where = start, start + len(part)
        phrase, word = (morae[-1]['phrase'] + 1, morae[-1]['word'] + 1) if morae else (0, 0)
        morae += [{**mora, 'phrase': mora['phrase'] + phrase, 'word': mora['word'] + word} for mora in part]
        if part is item['morae']:
            pauses += [start + i for i in item['pauses']]
    return {**item, 'morae': morae, 'pauses': sorted(pauses)}, where


def quietest(sound, start, end):
    """The most silent instant between two, in seconds."""
    window = int(.01 * RATE)
    first, last = max(0, int(start * RATE)), min(len(sound), int(end * RATE))
    if last - first < 2 * window:
        return (start + end) / 2
    level = np.convolve(sound[first:last] ** 2, np.ones(window), 'valid')
    return (first + int(np.argmin(level)) + window // 2) / RATE


def cut(sound, spans, where):
    """Only the text, from the pause before it to the one after."""
    first, last = where
    start = quietest(sound, spans[first - 1][1] - .02, spans[first][0] + .02) if first else 0
    end = quietest(sound, spans[last - 1][1] - .02, spans[last][0] + .02) if last < len(spans) else len(sound) / RATE
    return sound[int(start * RATE):int(end * RATE)], [(a - start, b - start) for a, b in spans[first:last]]


class Kokoro:
    """Kokoro v1.0, the PyTorch one: the pitch it chose can be changed before it becomes sound, which the ONNX one hides."""

    def __init__(self, name):
        import torch
        self.torch = torch
        folder = importlib.util.find_spec('kokoro').submodule_search_locations[0]
        package = types.ModuleType('kokoro')  # Its __init__ asks for the English reading rules, which nobody uses here.
        package.__path__ = [folder]
        sys.modules['kokoro'] = package
        from kokoro.model import KModel
        self.model = KModel(repo_id='hexgrad/Kokoro-82M', config=str(MODELS / 'kokoro.json'), model=str(MODELS / 'kokoro.pth')).eval()
        self.styles = torch.load(MODELS / f'{name}.pt', weights_only=True)
        self.speed = {'jm_kumo': .95}.get(name, 1)  # Both are slow readers already.
        for part, weights in torch.load(MODELS / 'kokoro.pth', map_location='cpu', weights_only=True).items():
            # It loads without a word of complaint when a name does not match, and then speaks nonsense.
            lost = getattr(self.model, part).load_state_dict({k.removeprefix('module.'): v for k, v in weights.items()}, strict=False)
            # Its instance norms have no weights in the file, and stay at 1 and 0: that is how kokoro declares them.
            assert not lost.unexpected_keys and all('.norm' in k for k in lost.missing_keys), (part, lost)

    def takes(self, item):
        if len(item['morae']) > 5:
            return [dict(force=f, speed=v, row=r) for f, v, r in [
                (False, 1, None), (True, 1, None), (True, .93, None), (True, 1.07, None), (True, 1, 60), (True, .9, 100), (True, 1, 150), (True, .95, 200), (True, 1.05, 100)]]
        some = [dict(before=b, after=a, times=t, force=f, speed=v) for b, a, t, f, v in [
            (NEXT, None, 1, False, 1), (NEXT, None, 1, True, 1), (THEN, None, 1, True, 1), (None, None, 3, True, 1), (NEXT, IS, 1, True, 1), (AGAIN, None, 1, True, .93),
            (NEXT, None, 1, True, .85), (THEN, IS, 1, True, .93), (NEXT, None, 3, True, 1)]]
        # `row` is how long the text is that the style was made for: another one is another way of saying it.
        others = [{**take, 'force': True, 'row': row} for row in (40, 90, 160) for take in (some[1], some[2], some[4], some[5])]
        voiceless = item['kind'] == 'kana' and item['morae'][0]['sound'][0] in VOICELESS
        return some + others + ([{**take, 'crisp': True} for take in some[1:] + others] if voiceless else [])

    def letters(self, item):
        """What to say: each letter, and its mora."""
        out, morae = [], item['morae']
        for i, mora in enumerate(morae):
            if i and i - 1 in item['pauses']:
                out += [(',', None), (' ', None)]
            elif i and mora['word'] != morae[i - 1]['word'] and 'ʔ' not in (mora['sound'], morae[i - 1]['sound']) and mora['sound'] != 'ː':
                out.append((' ', None))
            out += [(letter, i) for letter in mora['sound']]
        out.append(('.', None))
        assert all(letter in self.model.vocab for letter, _ in out), item['say']
        return out

    def say(self, item, speed=1, row=None, force=False, crisp=False, **around):
        torch, model = self.torch, self.model
        item, where = compose(item, **around)
        letters = self.letters(item)
        speed *= self.speed
        ids = torch.LongTensor([[0, *[model.vocab[letter] for letter, _ in letters], 0]])
        style = self.styles[row if row is not None else len(letters) - 1]
        with torch.no_grad():
            size = torch.LongTensor([ids.shape[1]])
            mask = torch.zeros_like(ids, dtype=torch.bool)
            known = model.bert_encoder(model.bert(ids, attention_mask=(~mask).int())).transpose(-1, -2)
            hidden = model.predictor.text_encoder(known, style[:, 128:], size, mask)
            lengths = torch.sigmoid(model.predictor.duration_proj(model.predictor.lstm(hidden)[0])).sum(-1) / speed
            lengths = torch.round(lengths).clamp(min=1).long()[0]
            if item['kind'] != 'sentence':
                self.pace(lengths, letters, where)
            spread = torch.zeros(ids.shape[1], int(lengths.sum()))
            spread[torch.repeat_interleave(torch.arange(ids.shape[1]), lengths), torch.arange(spread.shape[1])] = 1
            tone, loudness = model.predictor.F0Ntrain(hidden.transpose(-1, -2) @ spread[None], style[:, 128:])
            edges = np.concatenate([[0], np.cumsum(lengths.numpy())])
            if crisp:  # Alone, て comes out as で: here the throat is still until the vowel.
                for i, (letter, mora) in enumerate(letters, 1):
                    if mora is not None and where[0] <= mora < where[1] and letter in VOICELESS:
                        tone[..., int(edges[i]) * 2:int(edges[i + 1]) * 2] = 0
            whole, sung = [None] * len(item['morae']), [None] * len(item['morae'])
            for i, (_, mora) in enumerate(letters, 1):
                if mora is not None:
                    start, end = int(edges[i]), int(edges[i + 1])
                    whole[mora] = (whole[mora][0] if whole[mora] else start, end)
                    sung[mora] = (start, end)  # The last letter of a mora is its vowel.
            tone, bent = (tone, False) if item['kind'] == 'kana' else self.tune(tone, item, sung, force)
            sound = model.decoder(model.text_encoder(ids, size, mask) @ spread[None], tone, loudness, style[:, :128]).squeeze().numpy()
        step = len(sound) / edges[-1] / RATE
        return *cut(sound, [(a * step, b * step) for a, b in whole], where), {'bent': bent}

    def pace(self, lengths, letters, where):
        """For a word alone: pauses that are pauses, and sounds neither rushed nor drawn out, which would be another word. In 25 ms."""
        alone = where[1] - where[0] == 1
        for i, (letter, mora) in enumerate(letters, 1):
            if letter in ',.':
                least, most = 10, 20
            elif mora is None or not where[0] <= mora < where[1]:
                continue
            elif i < len(letters) and letters[i][1] == mora:
                least, most = (4, 7) if letter in 'sɕɸçh' else (1, 3) if letter in 'ʲᵝ' else (2, 4)
            elif letter == 'ʔ':
                least, most = 6, 9
            else:
                least, most = (9, 13) if alone else (4, 7)
            lengths[i] = lengths[i].clamp(least, most)

    def tune(self, tone, item, sung, force):
        """Leaves the melody of the voice as it is when it is right, else gives it the one of the words."""
        hertz = tone[0].numpy().astype(float)
        heights, times = [], []
        for (start, end), mora in zip(sung, item['morae']):
            part = np.zeros(0) if mora['kana'] == 'っ' else hertz[start * 2:end * 2]  # It has two numbers for each unit of length.
            part = part[part > 50]
            heights.append(12 * np.log2(np.median(part)) if len(part) else np.nan)
            times.append(start + end)
        heights = np.array(heights)
        if not force and not pitch.faults(heights, item['morae'], item['pauses'], item['kind'] == 'sentence'):
            return tone, False
        move = pitch.bend(times, heights, pitch.melody(heights, item['morae']), np.arange(len(hertz)))
        return self.torch.from_numpy((np.where(hertz > 50, hertz * 2 ** (move / 12), hertz))[None]).float(), True


class Piper:
    """Piper's Japanese voice. It is told the pitch of every word, and no two takes of it are the same."""

    IPA = {'u': 'ɯ', 'ky': 'kʲ', 'kw': 'kʷ', 'g': 'ɡ', 'gy': 'ɡʲ', 'gw': 'ɡʷ', 'sh': 'ɕ', 'j': 'dʑ', 'ty': 'tʲ', 'ch': 'tɕ', 'dy': 'dʲ', 'ny': 'nʲ',
           'hy': 'hʲ', 'f': 'ɸ', 'by': 'bʲ', 'py': 'pʲ', 'my': 'mʲ', 'y': 'j', 'r': 'ɾ', 'ry': 'ɾʲ', 'N': 'ɴ', 'cl': 'ʔ'}

    def __init__(self, name):
        import onnx
        import onnxruntime
        from piper_tts.patch_voice_with_alignment import add_alignment_output
        self.config = json.loads((MODELS / 'piper.onnx.json').read_text())
        model = onnx.load(str(MODELS / 'piper.onnx'))
        add_alignment_output(model)  # So that it also says how long each letter is.
        options = onnxruntime.SessionOptions()
        options.intra_op_num_threads = 3
        self.session = onnxruntime.InferenceSession(model.SerializeToString(), options, providers=['CPUExecutionProvider'])

    def takes(self, item):
        if len(item['morae']) > 5:
            return [dict(slow=v, noise=n, tune=t) for v, n, t in [
                (1.4, .4, False), (1.4, .3, False), (1.4, .5, False), (1.4, .4, True), (1.5, .2, False), (1.4, .3, True), (1.3, .3, True), (1.5, .4, True), (1.4, .1, True)]] * 2
        some = [dict(before=b, after=a, times=t, slow=v, noise=n) for b, a, t, v, n in [
            (NEXT, None, 1, 1.4, .4), (THEN, None, 1, 1.4, .3), (NEXT, IS, 1, 1.4, .3), (None, None, 3, 1.4, .3), (AGAIN, None, 1, 1.4, .2), (NEXT, None, 1, 1.5, .5),
            (THEN, IS, 1, 1.5, .4), (NEXT, None, 1, 1.6, .2), (THEN, None, 1, 1.5, .5), (NEXT, None, 1, 1.3, .3)]]
        # Every take of it is another, so what is hard gets more of them.
        return some + (some if item['kind'] == 'kana' else [{**take, 'tune': True} for take in some[:6]])

    def letters(self, item):
        out, morae = [], item['morae']
        for i, mora in enumerate(morae):
            for phone in mora['phones']:
                phone = phone.lower() if phone in 'AIUEO' else phone
                out += [(letter, i) for letter in self.IPA.get(phone, phone)]
            if i + 1 == len(morae):
                out.append(('.', None))
            elif i in item['pauses']:
                out.append((',', None))
            elif morae[i + 1]['phrase'] != mora['phrase']:
                out.append(('#', None))
            elif mora['high'] and not morae[i + 1]['high']:
                out.append(('↓', None))
            elif morae[i + 1]['high'] and not mora['high']:
                out.append(('↑', None))
        return out

    def say(self, item, slow=1.4, noise=.4, tune=False, **around):
        item, where = compose(item, **around)
        letters = self.letters(item)
        table = self.config['phoneme_id_map']
        ids, owner = [*table['^'], *table['_']], [None, None]
        for letter, mora in letters:
            for one in table[letter]:
                ids += [one, *table['_']]
                owner += [mora] * 2
        ids += table['$']
        sound, lengths = self.session.run(None, {
            'input': np.array([ids], dtype=np.int64), 'input_lengths': np.array([len(ids)], dtype=np.int64),
            'scales': np.array([noise, slow, .33], dtype=np.float32),
        })[:2]
        sound, rate = sound.squeeze(), self.config['audio']['sample_rate']
        edges = np.concatenate([[0], np.cumsum(lengths.squeeze() * self.config.get('hop_length', 256))]) / rate
        spans = [None] * len(item['morae'])
        for i, mora in enumerate(owner):
            if mora is not None:
                spans[mora] = (spans[mora][0] if spans[mora] else edges[i], edges[i + 1])
        sound, spans = cut(resample(sound, rate, RATE), spans, where)
        if item['kind'] != 'sentence':
            sound, spans = pitch.steady(sound, RATE, spans, item['morae'][where[0]:where[1]])
        if tune:
            sound = pitch.sing(sound, RATE, spans, item['morae'][where[0]:where[1]])
        return sound, spans, {'bent': tune}


def resample(sound, rate, wanted):
    if rate == wanted:
        return sound
    import scipy.signal
    common = gcd(rate, wanted)
    return scipy.signal.resample_poly(sound, wanted // common, rate // common)
