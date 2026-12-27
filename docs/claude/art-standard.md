# Art standard

How a page of Pingo Japonês is drawn (December 2026). It is this site's own: the other Pingo apps do not follow it.
Every piece is a component of `src/components/kit/`, styled in `src/styles/kit.css`; `/amostra` shows them all together
on a preview or a local server. Every page is in it: `docs/claude/brand.md` has the words, the colours and the older
classes that `.k-page` dresses again.

**The idea:** the site is Pingo's desk. What is read is paper, what is pressed is a thing on the desk, and the path is
the journey outside the window. If a page needs something new, ask what it would be on that desk.

## Materials: what a block lies on

| `on` | What | For |
|---|---|---|
| `wood` | The desk | Studying: the tool of the page, a lesson, an exam |
| `wall` | Teal paper with waves (seigaiha) | The top of a page, and what hangs: postcards |
| `cloth` | Indigo with hemp leaves (asanoha) | Explaining, and choosing a drill |
| `floor` | Tatami | Words, reading, what is looked at slowly |
| `print` | Light cloth with cherry blossoms | Questions and mnemonics. Once a page |

```tsx
<Surface on="cloth" labelledBy="modes">
  <Head id="modes" title={t.modesTitle} />
  <ModeNotes modes={modes} onStart={start} testIdPrefix="mode" />
</Surface>
```

- **Do** change the material when the subject changes, and end with `last`, so that the page meets the footer.
- **Avoid** the same material twice in a row (`flush` when the desk really goes on), flat colours behind a block, and
  text longer than a title and a line straight on a material: it goes on paper. The desk's planks have dark lines, so
  even that one line gets plain wood under it (`.k-head`).

## Line, light and shadow

- The line is Pingo's ink (`--sc-ink`), even: 3px around a thing, 4px around a big one, 5px where two materials meet. In
  a drawing, 3.4 to 5 units at the size it is seen. Far planes have no line.
- The line goes over everything inside it: shades and lights never cover it. `scripts/art/ink.mjs` puts it on top in every
  picture `build.mjs` writes, so draw the shape first and its shades after it. Several rounds that make one crown are
  `crown(...)`: one line around all of them.
- Flat colour, one darker tone for the shade and one lighter for the light, which comes from the upper left. No blur.
- **Two shadows, and they mean something.** Soft and to the right (`--k-lie`): it lies there. Hard and straight down
  (`--k-edge`): it can be pressed, and it sinks. Never the hard one on something that does nothing.

## Paper

`Sheet` for text, lists and forms; `ruled` once a page; `tint` in the order sun, leaf, sky, blossom, for things of the
same kind side by side. `NumberNotes` for the two to four numbers of a page. `Strip` for a question that unfolds.
`Notebook`, the red notebook open, for the tool the page is about, or a long list: one a page. `k-lost` for a page with
nothing but Pingo and a way out. `k-dialog sc-paper` on a `DialogContent` for what opens over the page: the same notebook, closer.
`k-card`, on its ring, for one word at a time.

- **Do** hold a sheet with tape when it starts something: the first of a block, or each of a row. Red, gold, blue.
- **Avoid** a sheet inside a sheet, a tilted sheet with something to read or to press in it (only postcards and study
  cards lean, 1.3° at most), and tape over text.

## What is pressed

- `pg-btn pg-btn-primary` (red) once a screen, for the way on. The others are paper. Green and red results only after an
  answer.
- `ModeNotes`: a note for each way to practise. `SewnBook`: an area of the site, always with its own cover (kana blue,
  words gold, kanji green, exams red); with `heading`, on a `k-shelf`, something to read. `Postcard` inside `k-string`: a
  level (`LevelCards` for the JLPT lists).
- At least 44px, focus always visible, an ad at least 150px away (CLAUDE.md §4).

## Titles and labels

- Titles in `pn` (Nunito 900), one `h1` in `PageTop` or `PlaceTop`. Text in Zen Kaku Gothic New, Japanese in Klee One.
- A Japanese word is never cut at the end of a line (`word-break` on the body); a
  sentence goes through `Japanese`. The name of a step goes
  through `StepTitle`, which also keeps the "e" with the expression after it, and the piece of Japanese on its lantern is
  cut where `data/path/glyph.ts` says.
- `PageTop` for a tool: the wall, Pingo at the desk (no `pose` when the page below already shows him). `PlaceTop` for a
  page of the path: the place, and the name on a sign.
- `Tag` for a count or a state, `Seal` for the number of a step, `PlaceBadge` for a level, `Meter` beside its number.
- Grey text only on white paper. On a tint, ink.

## Places

| Level | Place | Tone | Ground | Falls |
|---|---|---|---|---|
| 0 | `village`, under Fuji | `#2563EB` | green | petals |
| 1 | `gates`, the torii path | `#D1261F` | dark green | maple |
| N5 | `bamboos` | `#15803D` | lime | bamboo leaves |
| N4 | `lake`, red bridge | `#BE185D` | blue water | petals, carp |
| N3 | `castle`, autumn | `#A8480B` | amber | maple, ginkgo |
| N2 | `city`, at night | `#7C3AED` | violet | nothing: signs blink |
| N1 | `summit` | `#1D4ED8` | snow | snow |

Two drawings never meet in a line: a panorama ends in one flat colour (`soil[0]` of the palette, `--land` in the
stylesheet) and whatever goes on under it starts in that colour. What falls stays behind signs, steps and words.

What grows stands on its ground and right way up: grass that hangs from an edge is `fringe`, never a tuft upside down, and
nothing is planted at the edge of water or in front of a wall. The lantern of a step still to do lights up under the
pointer (`components/path/Lantern.tsx`); it does not move.

A level's page ends on the next place coming into view, with its sign by the road and Pingo beside it
(`components/path/PlaceEnd.tsx`); the last level ends on the whole map seen from the top. The pieces of the city are in
`scripts/art/city.mjs` and those of the snow in `scripts/art/snow.mjs`.

The colours are in `scripts/art/palette.mjs`, the tones in `styles/trip.css`. A place's colour marks its level and
nothing else.

## Pingo

| When | Which |
|---|---|
| The front page, the home, the end of the front page | `LivePingo`: his eyes follow the pointer; `mood` and `beat` make him nod, tilt his head or jump |
| A tip, the path | `happy` |
| An exam, a low score, a choice to make, the footer | `writing` |
| Statistics, settings, a long list | `laptop` |
| A chart, a class | `showing`, with one character on his board |
| A good result | `celebrate` |
| A wrong answer | `crying`: only there |

- **Do** stand him on something: the edge of the desk, a sign, the line of a note. Put his feet on it.
- The mark of a kana well written is his stamp, never the red flower of a Japanese school: who starts does not know it.
- **Avoid** a thing on the desk with no reason to be there (a cup, a toy), and anything of the desk over him.
- **Avoid** two of him in one screen (the footer's does not count), stretching or recolouring him, a pose that is not in
  `public/`, and redrawing his face: `pingo-sit` has no eyes because `LivePingo` draws them.

## Movement

- An answer to a finger: 0.1s for a button, 0.5s for a nod, 0.45s to change pages, and a tap skips it.
- By itself: one kind of thing a scene, slow, uneven, `transform` and `opacity` only (`components/scene/Life.tsx`).
  Besides it, the place itself: light on water, wind in the rice, smoke, clouds. `trip.mjs` says where (`movers`), so that
  each sits on its own field or stream.
- `prefers-reduced-motion` and the pause button (`html[data-still]`) stop all of it, and nothing is lost.

## Night and phone

- Night is the same desk by lamplight: each drawing has a `-night` file with the colours of `NIGHT`. Paper stays paper
  (`sc-paper` puts the day's tokens back), and what is on a material turns white.
- Design at 390px first, check at 360 and 320. One column, two for books and postcards. On a phone Pingo gives way to the
  text, never the text to him.
- A CSS gradient has two stops at most; a stripe is a one-colour gradient with a size. One with more stops takes the
  Android emulator of the checks down, and costs any phone more to paint. A phone gets the narrow piece of the wood
  (`--k-wood`, `--k-wood-size`): the browser paints a whole tile, seen or not.

## Drawing something new

In `scripts/art/`, with `kit.mjs` (`inked`, `path`, `line`) and the palette, never a file from outside. `node
scripts/art/build.mjs` writes day and night to `public/art/` and lists what is over 9 KB packed: a tile stays under 2, a
thing under 4, a scene under 30. The desk and the wall go to `src/styles/tiles.css` instead, inside
the stylesheet, because every page opens on them; nothing else should.
