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
SPEED = 0.85  # Slow enough for someone who is starting; the app plays the files as they are.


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

    def takes(self, item):
        if item['kind'] == 'kana':
            # A sound alone is hard for it: asked for three times in a row, the one in the middle comes out whole.
            return [dict(times=t, speed=s, row=r) for t, s, r in [(3, SPEED, None), (1, SPEED, None), (3, .75, 40), (1, .75, 40), (3, 1, 20), (1, SPEED, 90), (3, .7, 90), (1, .65, 20)]]
        return [dict(speed=s, row=r, force=f) for s, r, f in [(SPEED, None, False), (SPEED, None, True), (.8, None, True), (.9, None, True), (.78, 60, True), (SPEED, 100, True)]]

    def letters(self, item, times=1):
        """What to say: each letter, its mora, and in which of the times it is said."""
        out = []
        morae = item['morae']
        for time in range(times):
            for i, mora in enumerate(morae):
                if i and i - 1 in item['pauses']:
                    out += [(',', None, time), (' ', None, time)]
                elif i and mora['word'] != morae[i - 1]['word'] and 'ʔ' not in (mora['sound'], morae[i - 1]['sound']) and mora['sound'] != 'ː':
                    out.append((' ', None, time))
                out += [(letter, i, time) for letter in mora['sound']]
            out += [(',', None, time), (' ', None, time)]
        out[-2:] = [('.', None, times - 1)]
        assert all(letter in self.model.vocab for letter, *_ in out), item['say']
        return out

    def say(self, item, times=1, speed=SPEED, row=None, force=False):
        torch, model = self.torch, self.model
        letters = self.letters(item, times)
        ids = torch.LongTensor([[0, *[model.vocab[letter] for letter, *_ in letters], 0]])
        style = self.styles[row if row is not None else len(letters) - 1]
        with torch.no_grad():
            size = torch.LongTensor([ids.shape[1]])
            mask = torch.zeros_like(ids, dtype=torch.bool)
            known = model.bert_encoder(model.bert(ids, attention_mask=(~mask).int())).transpose(-1, -2)
            hidden = model.predictor.text_encoder(known, style[:, 128:], size, mask)
            lengths = torch.sigmoid(model.predictor.duration_proj(model.predictor.lstm(hidden)[0])).sum(-1) / speed
            lengths = torch.round(lengths).clamp(min=1).long()[0]
            spread = torch.zeros(ids.shape[1], int(lengths.sum()))
            spread[torch.repeat_interleave(torch.arange(ids.shape[1]), lengths), torch.arange(spread.shape[1])] = 1
            tone, loudness = model.predictor.F0Ntrain(hidden.transpose(-1, -2) @ spread[None], style[:, 128:])
            edges = np.concatenate([[0], np.cumsum(lengths.numpy())])
            whole, sung, last = [None] * len(item['morae']), [None] * len(item['morae']), 0
            for i, (_, mora, time) in enumerate(letters, 1):
                if mora is not None and time == times // 2:
                    start, end, last = int(edges[i]), int(edges[i + 1]), i
                    whole[mora] = (whole[mora][0] if whole[mora] else start, end)
                    sung[mora] = (start, end)  # The last letter of a mora is its vowel.
            tone, bent = (tone, False) if item['kind'] == 'kana' else self.tune(tone, item, sung, force)
            sound = model.decoder(model.text_encoder(ids, size, mask) @ spread[None], tone, loudness, style[:, :128]).squeeze().numpy()
        step = len(sound) / edges[-1] / RATE
        spans = [(a * step, b * step) for a, b in whole]
        if times > 1:
            start, end = max(0, spans[0][0] - .04), min(spans[-1][1] + .12, float(edges[last + 2]) * step)
            sound = sound[int(start * RATE):int(end * RATE)]
            spans = [(a - start, b - start) for a, b in spans]
        return sound, spans, {'bent': bent}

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
        if not force and not pitch.faults(heights, item['morae'], item['pauses']):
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
        slow = 1 / SPEED
        if item['kind'] == 'kana':
            return [dict(times=t, slow=s, noise=n) for t, s, n in [(1, slow, .3), (3, slow, .3), (1, 1.4, .2), (3, 1.4, .2), (1, 1.4, .5), (3, 1.3, .4), (1, 1.6, .1), (3, 1.6, .1)]]
        return [dict(slow=s, noise=n) for s, n in [(slow, .4), (slow, .3), (slow, .5), (1.25, .2), (1.1, .3), (1.25, .4), (1.3, .1)]]

    def letters(self, item, times=1):
        out = []
        morae = item['morae']
        for time in range(times):
            for i, mora in enumerate(morae):
                for phone in mora['phones']:
                    phone = phone.lower() if phone in 'AIUEO' else phone
                    out += [(letter, i, time) for letter in self.IPA.get(phone, phone)]
                last = i + 1 == len(morae)
                if last:
                    out.append(('.' if time + 1 == times else ',', None, time))
                elif i in item['pauses']:
                    out.append((',', None, time))
                elif morae[i + 1]['phrase'] != mora['phrase']:
                    out.append(('#', None, time))
                elif mora['high'] and not morae[i + 1]['high']:
                    out.append(('↓', None, time))
                elif morae[i + 1]['high'] and not mora['high']:
                    out.append(('↑', None, time))
        return out

    def say(self, item, times=1, slow=1 / SPEED, noise=.4):
        letters = self.letters(item, times)
        table = self.config['phoneme_id_map']
        ids, owner = [*table['^'], *table['_']], [None, None]
        for letter, mora, time in letters:
            for one in table[letter]:
                ids += [one, *table['_']]
                owner += [mora if time == times // 2 else None] * 2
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
        if times > 1:
            start, end = max(0, spans[0][0] - .04), spans[-1][1] + .1
            sound, spans = sound[int(start * rate):int(end * rate)], [(a - start, b - start) for a, b in spans]
        return resample(sound, rate, RATE), spans, {}


def resample(sound, rate, wanted):
    if rate == wanted:
        return sound
    import scipy.signal
    common = gcd(rate, wanted)
    return scipy.signal.resample_poly(sound, wanted // common, rate // common)
