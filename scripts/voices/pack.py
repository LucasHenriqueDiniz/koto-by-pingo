"""Turns what passed into the files of the site, and lists what did not. Fourth step (README.md).

    pack.py            writes .voices/site/<version>/<voice>/<file>.mp3 and .voices/site/upload.json
                       and, in the repo, artifacts/koto/src/data/voiceGaps.json and scripts/voices/failed.json
"""
import json
from pathlib import Path

import lameenc
import numpy as np
import soundfile

ROOT = Path(__file__).resolve().parents[2]
HOME = ROOT / '.voices'
#: The voices of the app (src/data/voices.ts) and who reads for each.
VOICES = {'hana': 'jf_alpha', 'aiko': 'piper', 'kenji': 'jm_kumo'}
#: The folder in the bucket: VOICE_BASE of the app, without the host. Changing files that are out there means a new one.
VERSION = 'japones/v1'


def mp3(sound, rate):
    coder = lameenc.Encoder()
    coder.set_bit_rate(48)
    coder.set_in_sample_rate(rate)
    coder.set_channels(1)
    coder.set_quality(2)
    coder.silence()
    return bytes(coder.encode((np.clip(sound, -1, 1) * 32767).astype('<i2').tobytes()) + coder.flush())


def main():
    gaps, failed, upload, size = {}, {}, [], 0
    for voice, speaker in VOICES.items():
        out = HOME / 'site' / VERSION / voice
        out.mkdir(parents=True, exist_ok=True)
        lines = {line['id']: line for line in map(json.loads, (HOME / f'{speaker}.jsonl').open())}
        gaps[voice], failed[voice] = [], {}
        seconds = 0
        for name, line in lines.items():
            file = out / f'{name}.mp3'
            if line['wrong']:
                gaps[voice].append(name)
                failed[voice][line['say'] if line['say'] == line['written'] else f"{line['written']} ({line['say']})"] = ', '.join(line['wrong'])
                file.unlink(missing_ok=True)
                continue
            if not file.exists():
                file.write_bytes(mp3(*soundfile.read(HOME / speaker / f'{name}.flac')))
            upload.append({'key': f'{VERSION}/{voice}/{name}.mp3', 'file': str(file.relative_to(HOME / 'site'))})
            size += file.stat().st_size
            seconds += line['seconds']
        gaps[voice].sort()
        print(f"{voice}: {len(lines) - len(gaps[voice])} of {len(lines)} texts, {seconds / 60:.0f} minutes")
    (HOME / 'site/upload.json').write_text(json.dumps(upload))
    write = lambda path, what: path.write_text(json.dumps(what, ensure_ascii=False, indent=2) + '\n')
    write(ROOT / 'artifacts/koto/src/data/voiceGaps.json', gaps)
    write(ROOT / 'scripts/voices/failed.json', failed)
    print(f'{len(upload)} files, {size / 1e6:.1f} MB')


if __name__ == '__main__':
    main()
