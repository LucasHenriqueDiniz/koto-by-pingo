"""How each text is read: its sounds and its pitch, from OpenJTalk. Second step of recording the voices (README.md).

    front.py <texts.json> <plan.json>

Stops nothing when a reading is not the one the app shows: it is marked, listed, and not recorded, so nobody hears a word
read another way than it is written on the screen.
"""
import json
import re
import sys

import pyopenjtalk

from kana import hiragana, katakana, morae, sounds

CURRENT = re.compile(r'\-(.*?)\+')
POSITION = re.compile(r'/A:([0-9\-]+)\+(\d+)\+(\d+)/')
ENDS = {*'aiueoAIUEO', 'N', 'cl'}


def only_kana(text):
    return re.sub(r'[^ァ-ヶー]', '', katakana(text))


def read(text):
    """The morae of a text: kana, phones, accent phrase, whether high or low, and the word each belongs to."""
    words = pyopenjtalk.run_frontend(text)
    spelt = only_kana(''.join(word['read'] for word in words))
    units, of_word = [], []
    for w, word in enumerate(words):
        if word['mora_size'] > 0:
            for unit in morae(word['pron']):
                units.append(unit)
                of_word.append(w)
    groups, pauses, phrase, last = [], [], -1, None
    for label in pyopenjtalk.make_label(words):
        phone = CURRENT.search(label).group(1)
        if phone in ('sil', 'pau'):
            if phone == 'pau' and groups:
                pauses.append(len(groups) - 1)
            last = None
            continue
        to_nucleus, at, _ = map(int, POSITION.search(label).groups())
        whole = last is None or groups[-1]['phones'][-1] in ENDS
        if whole and at == 1:
            phrase += 1
        if whole:
            groups.append({'phones': [], 'phrase': phrase, 'at': at, 'nucleus': at - to_nucleus})
        groups[-1]['phones'].append(phone)
        last = at
    if len(groups) != len(units):
        raise ValueError(f'{text}: {len(units)} morae in the reading and {len(groups)} in the labels')
    for group, unit, sound, w in zip(groups, units, sounds(units), of_word):
        nucleus, at = group['nucleus'], group.pop('at')
        group.update(kana=unit, sound=sound, word=w, high=at == 1 if nucleus == 1 else 1 < at <= nucleus)
    return spelt, groups, pauses


def spell(text):
    """A reading given by hand in kanji.json: "=なんよ'ーび", with ' after the last high mora and / between phrases."""
    units, phrases = [], text.lstrip('=').rstrip('。').split('/')
    for number, phrase in enumerate(phrases):
        nucleus = len(morae(phrase.split("'")[0])) if "'" in phrase else 0
        kana = morae(phrase.replace("'", ''))
        for at, unit in enumerate(kana, 1):
            phones = units[-1]['phones'][-1:] if unit == 'ー' else pyopenjtalk.g2p(katakana(unit)).split()
            units.append({'phones': phones, 'phrase': number, 'nucleus': nucleus or len(kana), 'kana': unit, 'word': number,
                          'high': at == 1 if nucleus == 1 else at > 1 and (not nucleus or at <= nucleus)})
    for unit, sound in zip(units, sounds([unit['kana'] for unit in units])):
        unit['sound'] = sound
    return units


def main(source, output):
    lines, plan, odd = json.load(open(source, encoding='utf-8')), [], []
    for line in lines:
        if line['kind'] == 'kana':
            unit = morae(line['say'])
            phones = pyopenjtalk.g2p(katakana(line['say'])).split()
            plan.append({**line, 'pauses': [], 'morae': [{'phones': phones, 'phrase': 0, 'nucleus': 1, 'kana': unit[0], 'sound': sounds(unit)[0], 'word': 0, 'high': True}]})
            continue
        if line['source'].startswith('='):
            plan.append({**line, 'pauses': [], 'morae': spell(line['source'])})
            continue
        wanted = only_kana(line['say'])
        spelt, units, pauses = read(line['source'])
        if spelt != wanted:
            other = read(line['say'])
            odd.append(f"{line['source']}: read {hiragana(spelt)}, shown {line['say']}" + (' (its kana are read right)' if other[0] == wanted else ''))
            if other[0] != wanted:
                continue
            _, units, pauses = other
            line['from_kana'] = True
        plan.append({**line, 'pauses': pauses, 'morae': units})
    json.dump(plan, open(output, 'w', encoding='utf-8'), ensure_ascii=False)
    print(f'{len(plan)} of {len(lines)} texts have a reading; {len(odd)} to look at:')
    print('\n'.join(odd))


if __name__ == '__main__':
    main(*sys.argv[1:])
