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
VOICES = {'hana': 'jf_gongitsune', 'aiko': 'jf_tebukuro', 'hiro': 'piper', 'kenji': 'jm_kumo'}
#: The folder in the bucket: VOICE_BASE of the app, without the host. Changing files that are out there means a new one.
VERSION = 'japones/v1'


def label(line):
    """How a text is called in failed.json."""
    return line['say'] if line['say'] == line['written'] else f"{line['written']} ({line['say']})"


def mp3(sound, rate):
    coder = lameenc.Encoder()
    coder.set_bit_rate(48)
    coder.set_in_sample_rate(rate)
    coder.set_channels(1)
    coder.set_quality(2)
    coder.silence()
    return bytes(coder.encode((np.clip(sound, -1, 1) * 32767).astype('<i2').tobytes()) + coder.flush())


def main():
    # A recording is known by its text: the name of its file is the one the app gives it today.
    lessons, jlpt = ({(line['say'], line['written']): line['id'] for line in json.loads((HOME / path).read_text())} for path in ('lessons.json', 'jlpt.json'))
    names = {**jlpt, **lessons}
    gaps, failed, upload, size = {}, {}, [], 0
    for voice, speaker in VOICES.items():
        out = HOME / 'site' / VERSION / voice
        out.mkdir(parents=True, exist_ok=True)
        lines = {}
        for line in map(json.loads, (HOME / f'{speaker}.jsonl').open()):
            name = names.get((line['say'], line['written']))
            if name and (name not in lines or lines[name]['wrong']):
                lines[name] = line
        failed[voice] = {}
        seconds = had = 0
        for name, line in lines.items():
            file = out / f'{name}.mp3'
            if line['wrong']:
                failed[voice][label(line)] = ', '.join(line['wrong'])
                file.unlink(missing_ok=True)
                continue
            if not file.exists():
                file.write_bytes(mp3(*soundfile.read(HOME / speaker / f"{line['id']}.flac")))
            upload.append({'key': f'{VERSION}/{voice}/{name}.mp3', 'file': str(file.relative_to(HOME / 'site'))})
            had += 1
            size += file.stat().st_size
            seconds += line['seconds']
        # The app carries only what is missing from the lessons. In the JLPT lists, ten times longer, it finds out by asking for the file.
        gaps[voice] = sorted(name for name in lessons.values() if name not in lines or lines[name]['wrong'])
        print(f"{voice}: {had} of {len(names)} texts, {seconds / 60:.0f} minutes")
    (HOME / 'site/upload.json').write_text(json.dumps(upload))
    write = lambda path, what: path.write_text(json.dumps(what, ensure_ascii=False, indent=2) + '\n')
    write(ROOT / 'artifacts/koto/src/data/voiceGaps.json', gaps)
    write(ROOT / 'scripts/voices/failed.json', failed)
    print(f'{len(upload)} files, {size / 1e6:.1f} MB')


if __name__ == '__main__':
    main()
