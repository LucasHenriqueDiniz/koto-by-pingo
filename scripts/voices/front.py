"""How each text is read: its sounds and its pitch, from OpenJTalk. Second step of recording the voices (README.md).

    front.py <texts.json> <plan.json> [<accents.txt>]

Stops nothing when a reading is not the one the app shows: it is marked, listed, and not recorded, so nobody hears a word
read another way than it is written on the screen. With the third file, Kanjium's list of accents (CC BY-SA 4.0), the pitch of
every word alone is looked up in it too, and the list wins where the two differ.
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


def fall(units, after):
    """The same morae as one phrase that falls after the given one, or never when it is 0."""
    nucleus = after or len(units)
    return [{**unit, 'phrase': 0, 'nucleus': nucleus, 'high': at == 1 if nucleus == 1 else 1 < at <= nucleus} for at, unit in enumerate(units, 1)]


def listed(path):
    """Kanjium's accents: the morae after which each word may fall, the most common first; 0 when it does not."""
    out = {}
    for row in open(path, encoding='utf-8') if path else ():
        written, reading, places = (row.rstrip('\n').split('\t') + ['', ''])[:3]
        out[written, hiragana(reading or written)] = [int(place) for place in re.findall(r'\d+', places)]
    return out


def main(source, output, accents=None):
    lines, plan, odd, known = json.load(open(source, encoding='utf-8')), [], [], listed(accents)
    changed = checked = 0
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
        try:
            spelt, units, pauses = read(line['source'])
        except ValueError as error:
            odd.append(str(error))
            continue
        places = known.get((line['source'], hiragana(line['say']))) if line['kind'] != 'sentence' else None
        if spelt != wanted:
            other = read(line['say'])
            right = other[0] == wanted
            odd.append(f"{line['source']}: read {hiragana(spelt)}, shown {line['say']}" + (' (its kana are read right)' if right else ''))
            # The kana of a word say how it sounds and not where it falls: with no list to ask, it is not recorded.
            if not right or known and not places:
                continue
            _, units, pauses = other
        if places:
            checked += 1
            one = len({unit['phrase'] for unit in units}) == 1
            if spelt != wanted or not one or units[0]['nucleus'] % len(units) not in [place % len(units) for place in places]:
                changed += 1
                units, pauses = fall(units, places[0]), []
        plan.append({**line, 'pauses': pauses, 'morae': units})
    json.dump(plan, open(output, 'w', encoding='utf-8'), ensure_ascii=False)
    if known:
        print(f'{checked} words in the list of accents, {changed} took theirs')
    print(f'{len(plan)} of {len(lines)} texts have a reading; {len(odd)} to look at:')
    print('\n'.join(odd))


if __name__ == '__main__':
    main(*sys.argv[1:])
