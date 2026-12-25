# How a lesson teaches

The way a grammar lesson of the path is written, for a Brazilian who starts from zero. It is ours: every sentence, example and
drawing is written here, never translated or adapted from another course. The lessons on the site before 2026-12-25 do not follow
it yet; the owner decides which ones change, and when. Fields and files: `src/types/path.ts` and `src/data/path/`.

## The picture: the sentence is a walk

| In the sentence | In the picture | In the text for the learner |
|---|---|---|
| Word or phrase | a stop | parada |
| Particle | the sign over the stop, with the role of the word | placa |
| Predicate (verb, adjective, noun + です) | the arrival, always last | chegada |
| Subject or topic nobody says | a sign with a dashed edge | placa escondida |
| Clause before a noun | a short cut that ends in the noun | atalho |
| と, ば, たら, なら | a door between two walks, each opening in its own way | porta |

Pingo walks the sentence from the first stop to the last. The colour of a sign never says anything alone: the kana and the role are on it.

Where the picture is not enough, do not stretch it:

- に, と and で have several uses. The role on the sign changes with the use, and each use has its own lesson.
- は and が need pairs of sentences side by side (わたしは マリアです, わたしが マリアです), not a definition.
- In loose speech something may come after the arrival. That is for N3.

## A lesson

1. **What for.** One line with what the learner will be able to say, and the sentences that do it.
2. **Two or three parts, one idea in all.** A second idea is a second lesson. Up to 5 new things to remember, words included.
3. **Each part:** at most 3 short sentences of text, one sentence of the picture, one exercise. A table only when the learner will look
   something up in it, with no more than 2 columns, because the phone cuts the third.
4. **Portuguese first.** Start from what Portuguese already does ("sou estudante", "gatos me agradam", "roubaram minha bolsa") and say
   where it stops helping.
5. **"Brasileiro costuma errar".** One box, with the mistake and what to say instead. Only a mistake Portuguese explains.
6. **"Sua vez".** The learner builds a sentence. A wrong piece among the options is a mistake people make, not a random one.

## The text

- Portuguese a teenager reads without stopping. "Placa", not "partícula de tópico"; when the usual name matters for the JLPT, give it once.
- Japanese only with words that earlier lessons taught, or with the meaning beside it. Kana in the text; kanji with `reading` in examples.
- Every example has a recording (`scripts/voices/README.md`). A new sentence is recorded before its lesson goes live.
- Do not say "sempre" or "nunca" about Japanese unless a source below says it.

## Right for the exam too

Check each rule in two sources, one of them a course or a reference grammar: NHK WORLD "Easy Japanese", Irodori, Tae Kim, Tofugu, *A
Dictionary of Basic Japanese Grammar*. When they disagree, teach what helps without teaching something the JLPT marks as wrong. Decided:

| Subject | What we teach |
|---|---|
| すき, ほしい, わかります | The thing takes が. "Me agrada" explains it. Some books call it the object: do not argue in the lesson. |
| たい and the potential | が and を are both right. |
| Adjectives in な | We call them adjectives and teach which words take な or の: the exam asks. |
| Plain present | Habit and future, and the present of ある, いる, わかる. Not "the future". |
| と (condition) | What follows is a result, never a request or a wish. |
| らしい, ようだ, そうだ | By where the information comes from. |
| Question word that is the subject | Takes が. |

The idea of always looking for the hidden subject, and of reading a sentence from its end, came from studying Cure Dolly's lessons. Her
videos and their transcripts have no licence: link to them, and never copy a sentence, an example, a drawing or her train.

No native speaker has checked the lessons. Say so when asked, and prefer an example from a source to a clever one of our own.
