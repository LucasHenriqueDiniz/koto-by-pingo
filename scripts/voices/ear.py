"""Listens to a take and says whether it can teach.

Two models that never saw our texts write down what they hear: one in sounds (HuBERT, trained on 35,000 hours of Japanese
television), one in words (ReazonSpeech). Neither is trusted alone with a short sound, so the question put to the first is
closed: between the text and everything it could be mistaken for (おばさん for おばあさん, きて for きって, か for が), which one
is this? A recording passes when the text itself wins, and when the melody is the one of the word.
"""
import re
from difflib import SequenceMatcher
from pathlib import Path

import numpy as np
import parselmouth
import torch

import pitch
from kana import hiragana, katakana
from speakers import MODELS, RATE, resample

VOWELS = 'aiueo'
NEAR = {  # What each consonant can be taken for.
    'k': 'g ky t h', 'g': 'k gy n', 's': 'z sh ts t', 'z': 's j ts d', 't': 'd ch ts k', 'd': 't r z b n', 'n': 'm r ny d', 'h': 'f k hy', 'b': 'p d m by', 'p': 'b t py h',
    'm': 'n b my', 'y': 'j', 'r': 'd n ry', 'w': 'b y', 'f': 'h s', 'j': 'ch z sh', 'sh': 's ch j hy', 'ch': 'sh j ts ty', 'ts': 's z ch t', 'ky': 'k gy ch', 'gy': 'g ky j', 'hy': 'h sh ky',
    'by': 'b py', 'py': 'p by', 'my': 'm ny', 'ny': 'n my', 'ry': 'r dy ny', 'ty': 'ch ky', 'dy': 'j ry', 'v': 'b', 'fy': 'f hy', 'kw': 'k', 'gw': 'g',
}
# One sound alone, among all there are.
ALONE = [*VOWELS, 'N'] + [f'{c} {v}' for c in 'k g s z t d n h b p m r'.split() for v in VOWELS if f'{c} {v}' not in ('s i', 'z i', 't i', 't u', 'd i', 'd u', 'h u')]
ALONE += ['sh i', 'j i', 'ch i', 'ts u', 'f u', 'w a', 'y a', 'y u', 'y o'] + [f'{c} {v}' for c in 'ky gy sh j ch ny hy by py my ry'.split() for v in 'auo']


def twins(phones):
    """Every other thing a careless ear could hear, one change at a time."""
    out = set()
    put = lambda *parts: out.add(tuple(p for part in parts for p in part))
    for i, phone in enumerate(phones):
        before, after = phones[:i], phones[i + 1:]
        if phone in VOWELS:
            for other in VOWELS:
                if other != phone:
                    put(before, [other], after)
            follows, comes = phones[i - 1:i], after[:1]
            if [phone] == follows:
                put(before, after)  # おばあさん -> おばさん
            elif [phone] != comes:
                put(before, [phone, phone], after)  # おばさん -> おばあさん
        elif phone in ('cl', 'N'):
            put(before, after)
        else:
            for other in NEAR.get(phone, '').split():
                put(before, [other], after)
            if i and phones[i - 1] in VOWELS and phone in 'k s t p sh ch ts ky'.split():
                put(before, ['cl', phone], after)  # きて -> きって
    for extra in ('a', 'i', 'u', 'e', 'o', 'N', 'y a', 'y u', 'y o', 't o', 'h a'):
        put(phones, extra.split())  # Something said after the end.
    put(phones[:-1])
    out.discard(tuple(phones))
    out.discard(())
    return [list(one) for one in out]


class Ear:
    def __init__(self):
        import json
        import sherpa_onnx
        from transformers import HubertForCTC
        self.model = HubertForCTC.from_pretrained(MODELS / 'hubert').eval()
        self.ids = json.loads((MODELS / 'hubert/vocab.json').read_text())
        self.names = {i: name for name, i in self.ids.items()}
        self.blank = self.model.config.pad_token_id
        reazon = MODELS / 'reazon'
        self.words = sherpa_onnx.OfflineRecognizer.from_transducer(
            encoder=str(next(reazon.glob('encoder*int8.onnx'))), decoder=str(next(reazon.glob('decoder*int8.onnx'))), joiner=str(next(reazon.glob('joiner*int8.onnx'))),
            tokens=str(reazon / 'tokens.txt'), num_threads=3, decoding_method='greedy_search')

    def hear(self, sound):
        """How likely each phone is, every 20 ms."""
        wave = resample(sound, RATE, 16000).astype(np.float32)
        wave = np.concatenate([np.zeros(16000, np.float32), wave, np.zeros(8000, np.float32)])
        wave = (wave - wave.mean()) / np.sqrt(wave.var() + 1e-7)
        with torch.no_grad():
            likely = self.model(torch.from_numpy(wave)[None]).logits[0].log_softmax(-1)
        # A vowel without voice is the same vowel, and a pause is no sound.
        for quiet, loud in (('I', 'i'), ('U', 'u')):
            likely[:, self.ids[loud]] = torch.logaddexp(likely[:, self.ids[loud]], likely[:, self.ids[quiet]])
            likely[:, self.ids[quiet]] = -1e4
        for silence in ('pau', 'sil'):
            likely[:, self.blank] = torch.logaddexp(likely[:, self.blank], likely[:, self.ids[silence]])
            likely[:, self.ids[silence]] = -1e4
        return likely

    def score(self, likely, texts):
        out = []
        for some in (texts[i:i + 128] for i in range(0, len(texts), 128)):
            target = torch.cat([torch.tensor([self.ids[p] for p in text]) for text in some])
            sizes = torch.tensor([len(text) for text in some])
            frames = likely[:, None].expand(-1, len(some), -1)
            out += (-torch.nn.functional.ctc_loss(frames, target, torch.full((len(some),), len(likely)), sizes, blank=self.blank, reduction='none')).tolist()
        return out

    def spell(self, likely):
        path = [k for k, _ in __import__('itertools').groupby(likely.argmax(-1).tolist())]
        return [self.names[k] for k in path if k != self.blank]

    def transcript(self, sound):
        stream = self.words.create_stream()
        wave = resample(sound, RATE, 16000).astype(np.float32)
        stream.accept_waveform(16000, np.concatenate([np.zeros(8000, np.float32), wave, np.zeros(8000, np.float32)]))
        self.words.decode_stream(stream)
        return stream.result.text

    def judge(self, item, sound, spans):
        phones = [p.lower() if p in 'AIUEO' else p for mora in item['morae'] for p in mora['phones']]
        likely = self.hear(sound)
        others = [o.split() for o in ALONE if o.split() != phones] if item['kind'] == 'kana' else twins(phones)
        mine, *rest = self.score(likely, [phones, *others])
        best = int(np.argmax(rest))
        heard = self.spell(likely)
        out = {
            'margin': round(mine - rest[best], 2), 'rival': ' '.join(others[best]), 'heard': ' '.join(heard),
            'same': round(SequenceMatcher(None, phones, heard, autojunk=False).ratio(), 3),
            'pace': round((spans[-1][1] - spans[0][0]) / len(spans), 3),
        }
        if item['kind'] != 'kana':
            out['words'] = self.transcript(sound)
            out['pitch'] = pitch.faults(self.heights(sound, spans, item['morae']), item['morae'], item['pauses'])
        return out

    def heights(self, sound, spans, morae):
        """The voice's height in the second half of each mora, where its vowel is, measured by Praat."""
        track = parselmouth.Sound(sound.astype(float), RATE).to_pitch_ac(time_step=.005, pitch_floor=70, pitch_ceiling=500)
        times, hertz = track.xs(), track.selected_array['frequency']
        out = []
        for (start, end), mora in zip(spans, morae):
            begin = start if len(mora['phones']) == 1 else start + (end - start) * .45
            part = hertz[(times >= begin) & (times <= end) & (hertz > 0)]
            out.append(12 * np.log2(np.median(part)) if len(part) >= 3 and mora['kana'] != 'っ' else np.nan)
        return np.array(out)


def as_kana(text):
    """What was written down, in kana, to compare with the text: the words may be spelt in other ways."""
    import pyopenjtalk
    read = ''.join(word['pron'] for word in pyopenjtalk.run_frontend(re.sub(r'[。、？！\s]', '', text)) if word['mora_size'] > 0) if text else ''
    return re.sub(r'[^ぁ-ゖー]', '', hiragana(katakana(read)))
