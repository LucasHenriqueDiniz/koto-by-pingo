---
name: screens
description: Design, redo or polish a screen of Pingo Japonês and check it on a real Android phone. Use for any change to what shows on screen in the app or on the phone site - a new page, layout, button, copy, colour, dark theme, empty or error state - and to open the app on a phone, take a picture of a screen or measure contrast and touch size.
---

# Screens

A screen is done when it was seen on a phone and passed the critique, not when it builds. You find the
defects, before the owner looks.

## 1. Before drawing

1. Write in one sentence what the person came to this screen to do, and its main action. There is one.
2. Take a picture of the screen as it is and of two finished screens beside it. The new one must look like the
   same family.
3. Read `docs/claude/art-standard.md` and build from its pieces; where this page and it disagree, it wins. Then
   `docs/claude/patterns.md` (pages, practice screens) and `docs/claude/brand.md` (words, colours). Ads:
   `CLAUDE.md` §4.
4. List the screen's states: loading, empty, error or offline, one item, many, long text, first use. Draw each.

## 2. What a good screen has

- **The main action within the thumb's reach**, fixed at the bottom when it is a drill. Its result shows where
  the person is already looking, with no scrolling.
- **One thing that stands out.** When everything is big, nothing is.
- **Space that groups:** smallest between lines, larger between groups, largest between sections.
- **Touch targets of 44px or more** (48 in the app), 8px apart. An icon-only button has an `aria-label`.
- **Contrast of 4.5:1 for text**, 3:1 for icons and large text, in both themes.
- **One meaning per colour**, and never colour alone: add an icon or a word.
- **True, short copy**, through the catalogues in `src/strings/`. "Toque", not "Clique", on a phone. No
  "Mandou bem!" for someone who missed everything.
- **The app is not the site in a box:** nothing that needs a mouse, nothing under the status
  bar or Android's buttons, and the back button does what one expects.
- **Japanese text is big enough to read**, in `font-japanese`, and never spills out of its tile.
- **No word is cut in the middle**, at 360, 390, 1024, 1280 and 1366px wide.

## 3. Signs of a careless screen

Each asks for a second look; none is forbidden when the ticket asks for it.

| Sign | Instead |
|---|---|
| A sheet inside a sheet | one sheet, with its lines |
| A large header that pushes the task down | the task first |
| An emoji as an icon | `<MaterialIcon>` |
| A spinner on a blank screen, or "nothing here" before loading | the page's shape; empty only after the answer |
| A dialog for a simple choice | the choice on the screen |
| A toast for a common action | the screen itself changes |
| A row of zeros for someone who has just arrived | the first step |

## 4. See it on the phone

On the PC or the Mac, with the phone on the cable. There is one phone: wait if another session is using it.

```bash
pnpm --filter @workspace/koto run build:android
cd artifacts/koto/android && ./gradlew installDebug     # com.pingo.japones.debug; a minute or three
```

Installing replaces the test app on the phone and keeps its progress. There is no live reload: build again to
see a change. While drawing, use the dev server in the browser at 360x740, and the phone to confirm.

The command that drives the phone lives in the `concursos-app` repo, cloned beside this one, and works on
whatever app is in front:

```bash
npm --prefix ../concursos-app run phone -- check              # small targets, controls with no name, weak contrast
npm --prefix ../concursos-app run phone -- tap "Trilha"       # taps by the text
npm --prefix ../concursos-app run phone -- scroll
npm --prefix ../concursos-app run phone -- shot <full path>/screen.png
npm --prefix ../concursos-app run phone -- looks <full path>  # light, dark and a small phone
npm --prefix ../concursos-app run phone -- text large         # large text; `text normal` at the end
```

- **Open the pictures and look.** `check` sees only what can be measured, not whether a screen is ugly,
  confusing or untrue. A contrast of 1.00:1 means the text is behind something, such as the ad's band.
- The app starts in light. For `looks` to take the dark picture, choose the system's theme in the app's settings;
  on an old phone with no system dark theme (the Galaxy J6), choose dark there and use `shot`.
- Never tap an ad.
- Pictures go to a temporary folder, not to the repo.

## 5. Critique

1. Leave `check` with nothing that belongs to this screen.
2. Ask a new agent, which gets only the pictures (light, dark, large text, small phone and the states), the
   sentence of step 1 and sections 2 and 3. It sees neither the code nor your explanation. Ask what someone who
   never opened the app would not understand, what looks out of place beside the other screens, and what it
   would remove. Worst first.
3. Fix and repeat, up to three times. What is left goes to the ticket, with the reason.

## 6. Hand over

Before and after side by side in the PR, up to 500 KB a picture, in `docs/plans/<plan>/captures/`. This repo is
public: look at what shows in them. Say on which phone it was seen, what was not seen, and how the site looks if
it shares the screen.

---
Section 3 adapts ideas from [expo/skills](https://github.com/expo/skills) (MIT).
