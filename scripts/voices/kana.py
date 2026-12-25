"""Kana: how a text splits into morae, and what each one is in the alphabet that Kokoro v1.0 learned from.

The table and the rules for ん, っ and ー are those of misaki's `cutlet` module (Apache-2.0, adapted from polm/cutlet, MIT),
which is the reading Kokoro v1.0 was trained with. misaki's other one (`version='pyopenjtalk'`) is for later models: v1.0
does not know half of its letters, and takes the pitch marks it adds at the end for more sounds to say.
"""

BASE = {
    'あ': 'a', 'い': 'i', 'う': 'ɯ', 'え': 'e', 'お': 'o', 'ぁ': 'a', 'ぃ': 'i', 'ぅ': 'ɯ', 'ぇ': 'e', 'ぉ': 'o',
    'か': 'ka', 'き': 'kʲi', 'く': 'kɯ', 'け': 'ke', 'こ': 'ko', 'が': 'ɡa', 'ぎ': 'ɡʲi', 'ぐ': 'ɡɯ', 'げ': 'ɡe', 'ご': 'ɡo',
    'さ': 'sa', 'し': 'ɕi', 'す': 'sɨ', 'せ': 'se', 'そ': 'so', 'ざ': 'ʣa', 'じ': 'ʥi', 'ず': 'zɨ', 'ぜ': 'ʣe', 'ぞ': 'ʣo',
    'た': 'ta', 'ち': 'ʨi', 'つ': 'ʦɨ', 'て': 'te', 'と': 'to', 'だ': 'da', 'ぢ': 'ʥi', 'づ': 'zɨ', 'で': 'de', 'ど': 'do',
    'な': 'na', 'に': 'ɲi', 'ぬ': 'nɯ', 'ね': 'ne', 'の': 'no',
    'は': 'ha', 'ひ': 'çi', 'ふ': 'ɸɯ', 'へ': 'he', 'ほ': 'ho', 'ば': 'ba', 'び': 'bʲi', 'ぶ': 'bɯ', 'べ': 'be', 'ぼ': 'bo',
    'ぱ': 'pa', 'ぴ': 'pʲi', 'ぷ': 'pɯ', 'ぺ': 'pe', 'ぽ': 'po',
    'ま': 'ma', 'み': 'mʲi', 'む': 'mɯ', 'め': 'me', 'も': 'mo', 'や': 'ja', 'ゆ': 'jɯ', 'よ': 'jo', 'ゃ': 'ja', 'ゅ': 'jɯ', 'ょ': 'jo',
    'ら': 'ɾa', 'り': 'ɾʲi', 'る': 'ɾɯ', 'れ': 'ɾe', 'ろ': 'ɾo', 'わ': 'βa', 'ゎ': 'βa', 'ゐ': 'i', 'ゑ': 'e', 'を': 'o', 'ゔ': 'vɯ',
}
PAIRS = {
    'いぇ': 'je', 'うぃ': 'βi', 'うぇ': 'βe', 'うぉ': 'βo', 'しぇ': 'ɕe', 'じぇ': 'ʥe', 'ちぇ': 'ʨe',
    'つぁ': 'ʦa', 'つぃ': 'ʦʲi', 'つぇ': 'ʦe', 'つぉ': 'ʦo', 'てぃ': 'tʲi', 'てゅ': 'tʲɨ', 'でぃ': 'dʲi', 'でゅ': 'dʲɨ', 'とぅ': 'tɯ', 'どぅ': 'dɯ',
    'ふぁ': 'ɸa', 'ふぃ': 'ɸʲi', 'ふぇ': 'ɸe', 'ふぉ': 'ɸo', 'ふゅ': 'ɸʲɨ', 'ゔぁ': 'va', 'ゔぃ': 'vʲi', 'ゔぇ': 've', 'ゔぉ': 'vo',
    'くぁ': 'kᵝa', 'くぃ': 'kᵝi', 'くぇ': 'kᵝe', 'くぉ': 'kᵝo', 'ぐぁ': 'ɡᵝa', 'ぐぃ': 'ɡᵝi', 'ぐぇ': 'ɡᵝe', 'ぐぉ': 'ɡᵝo', 'すぃ': 'sʲi', 'ずぃ': 'zʲi',
}
for row, sound in {'き': 'kʲ', 'ぎ': 'ɡʲ', 'し': 'ɕ', 'じ': 'ʥ', 'ち': 'ʨ', 'ぢ': 'ʥ', 'に': 'ɲ', 'ひ': 'ç', 'び': 'bʲ', 'ぴ': 'pʲ', 'み': 'mʲ', 'り': 'ɾʲ'}.items():
    for small, vowel in {'ゃ': 'a', 'ゅ': 'ɨ', 'ぇ': 'e', 'ょ': 'o'}.items():
        PAIRS[row + small] = sound + vowel
VOWEL = {'a': 'a', 'i': 'i', 'ɯ': 'u', 'ɨ': 'u', 'e': 'e', 'o': 'o'}


def hiragana(text):
    return ''.join(chr(ord(c) - 0x60) if 'ァ' <= c <= 'ヶ' else c for c in text)


def katakana(text):
    return ''.join(chr(ord(c) + 0x60) if 'ぁ' <= c <= 'ゖ' else c for c in text)


def morae(kana):
    """'がっこー' -> ['が', 'っ', 'こ', 'ー']. What is not kana is left out."""
    out = []
    for c in hiragana(kana):
        if out and out[-1] + c in PAIRS:
            out[-1] += c
        elif c in BASE or c in 'んっー':
            out.append(c)
    return out


def sounds(units):
    """The letters of each mora, given the ones around it."""
    table = {**BASE, **PAIRS}
    out = []
    for i, unit in enumerate(units):
        if unit in table:
            out.append(table[unit])
        elif unit == 'ー':
            out.append('ː')
        elif unit == 'っ':
            out.append('ʔ')
        else:
            after = table.get(units[i + 1], '') if i + 1 < len(units) else ''
            out.append('m' if after[:1] in tuple('mpb') else 'ŋ' if after[:1] in tuple('kɡ') else 'ɲ' if after[:1] in tuple('ɲʨʥ')
                       else 'n' if after[:1] in tuple('ntdɾz') else 'ɴ')
    return out
