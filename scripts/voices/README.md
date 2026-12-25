# The voices

The four voices that read Japanese aloud in the app, and how their files are made. Nothing here runs in the site: the result is one
small mp3 for each text and voice, in R2 (docs/deploy.md), which the app fetches when somebody taps a sound. No audio is in git.

| In the app | Model | Licence of the model | Credit due |
|---|---|---|---|
| Hana (the default) | [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) v1.0, voice [`jf_gongitsune`](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md) | [Apache 2.0](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/README.md); made from a reading of [Koniwa `tnc`](https://github.com/koniwa/koniwa), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) | **yes**, on /creditos |
| Aiko | Kokoro-82M v1.0, voice `jf_tebukuro` | the same | **yes**, the same line |
| Hiro | [Piper](https://github.com/OHF-Voice/piper1-gpl), voice [`ja_JP-kokoro-medium`](https://huggingface.co/rhasspy/piper-voices/blob/main/ja/ja_JP/kokoro/medium/MODEL_CARD) | [CC0](https://github.com/kaiidams/Kokoro-Speech-Dataset), public-domain readings of LibriVox | none; we name it |
| Kenji | Kokoro-82M v1.0, voice `jm_kumo` | as Hana | **yes**, the same line |

Kokoro's other two Japanese voices are out: `jf_alpha`, the best known, swallows the start of short words (さ came out as た), and
`jf_nezumi` has the lowest grade its author gave to a woman's voice.

## What the licences allow

Read at the source on 2026-12-24, for a site with ads and an app that may be paid:

- **Kokoro.** The model is Apache 2.0 and its page says it "can be deployed anywhere from production environments to personal projects". It
  says it was trained "exclusively on permissive/non-copyrighted audio data", and that part of that data is synthetic audio made by closed
  models of large providers. Some providers forbid training a competing model on what theirs says. That is between them and who trained
  Kokoro: the licence we have from its author covers the use, and our files carry nobody's recording. It is the one point to look at again
  if the model ever leaves Hugging Face.
- **Koniwa.** CC BY 3.0 allows commercial use and changes, with credit. The credit is in `artifacts/koto/src/data/credits.ts`.
- **Piper.** The program is GPL and runs only here, on our side: its output is not. The voice is CC0.
- Left out: voices with a no-commercial or no-redistribution clause, which is most of the well-known Japanese ones (issue #87).

## How a recording is made

`setup.sh` puts the programs and the models, of a fixed version and checked, in `.voices/` (2.5 GB, never in git). Then, on a Linux machine:

```sh
node scripts/voices/texts.mjs lessons .voices/lessons.json                # what the app says, from its own data
py=.voices/venv/bin/python
$py scripts/voices/front.py .voices/lessons.json .voices/lessons-plan.json   # the sounds and the pitch of each text
$py scripts/voices/record.py jf_gongitsune .voices/lessons-plan.json         # says, listens, says again; goes on from where it stopped
$py scripts/voices/record.py jf_tebukuro .voices/lessons-plan.json           # and piper, and jm_kumo
$py scripts/voices/pack.py                                                # mp3 files, the list for R2, and what failed
$py scripts/voices/record.py jm_kumo .voices/lessons-plan.json --again       # optional: another chance for what failed, then pack.py
```

The JLPT lists, with ten times more texts, are a set of their own. They take readings and pitch from `accents.txt` of
[Kanjium](https://github.com/mifunetoshiro/kanjium) (Uros O., CC BY-SA 4.0, **credit due**), at commit `9ebca4589565c696e7c39e089e2e928ad65f678c`,
SHA-256 `8bd0dd127dab32ceec94cb03ab1ba6b68858ea73421dfa1731af2f373deb4f20`:

```sh
curl -fL -o .voices/accents.txt https://raw.githubusercontent.com/mifunetoshiro/kanjium/9ebca4589565c696e7c39e089e2e928ad65f678c/data/source_files/raw/accents.txt
node scripts/voices/texts.mjs jlpt .voices/jlpt.json
$py scripts/voices/front.py .voices/jlpt.json .voices/jlpt-plan.json .voices/accents.txt
$py scripts/voices/record.py jm_kumo .voices/jlpt-plan.json --minutes 280 --part 1/6   # hours for each voice: share it among machines
```

- **Texts are read from kanji**, never from kana alone, because the pitch comes from the word: 雨 falls and 飴 does not, and both are あめ.
  `kanji.json` has the kanji of what the app shows only in kana, and the few readings that OpenJTalk gets wrong, written by hand.
- **The pitch of a phrase** is OpenJTalk's, which knows words well and their endings less well. `front.py` corrects たい, そう and ない after a
  verb or an adjective, and the の that makes a noun flat (親の, 日本の); `accents.json` has the other phrases it gets wrong, in kana, with `'` after the last high mora (`あ'めのひに`). Read the
  list that `front.py` prints before recording a new text: the ear only checks that the voice did what the plan says.
- **A text whose reading is not the one on the screen is not recorded.** `front.py` lists them.
- **Every take is heard by two models** that do not know the text (`ear.py`): a sound passes when it is nearer to the text than to anything
  it could be taken for (おばさん and おばあさん, きて and きって, か and が), and when its pitch, measured by Praat, falls where the word falls
  and nowhere else.
- **A word alone keeps an even time.** ゆき said slowly is ゆうき, so the length of each mora has limits in both programs (`pace`, `steady`),
  and a take that is too long or too short for its number of morae does not pass.
- **What does not pass has no file.** It is in `failed.json`, with the reason, and the voice of the device reads it. The app knows beforehand what the
  lessons lack (`data/voiceGaps.json`); in the JLPT lists it finds out when the file does not come. The owner heard the JLPT lists on 2026-12-25 and
  approved them; no Japanese speaker has listened to any of it, and one who does is worth more than all of this.

## Changing something

- A new text in the app has no file until this runs again, and the voice of the device reads it: nothing breaks.
- The name of a file is a hash of its text (`services/voice/voiceFile.ts`). Changing that function renames everything.
- Browsers keep a file for a year. To replace files that are already out, use a new folder: `VERSION` in `pack.py` and `VOICE_BASE` in
  `data/voices.ts`.
