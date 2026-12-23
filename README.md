# Thy Will Be Done

A text game of hard moral and theological rulings, played through eight living pixel art scenes. The design is in `DESIGN.md`.

The game is plain HTML, CSS and JavaScript in `game/`, with no build step. Serve that folder with any static web server and open `index.html`.

- `game/js/tune.js`: smoothness, camera speed, zoom and figure size, all in one place
- `game/js/engine.js`: drawing, people, animals, light, camera
- `game/js/scenes/`: one file per scene
- `game/js/cases/`: the writing, one file per section (the format is explained in `0-core.js`)
- `game/js/scoring.js`, `ending.js`, `portrait.js`, `sound.js`, `ui.js`: what they say
- `game/js/verses.js`: made by `tools/build_verses.py`; run it again after adding a verse to a case
- `tools/simulate.js`: plays thousands of games and reports which traditions come first

The public site also keeps answers (no names) in a D1 database called `thy-will-be-done`, and shows them at `/answers` to whoever has the private key. That part is `tools/server.js` and `tools/viewer.js`; `tools/build_site.py` packs it all.

## Alpha 2.0

`alpha/` is the rebuild, live at `/alpha` until it replaces version 1. It has its own copy of the drawing engine and scenes in `alpha/js/gfx/`, so version 1 keeps its look.

- Difficulties: Sunday School, Bible Study, Seminary, Judgment Day. 155 events in play (31 more came from version 1 and are held back, listed as `OLD1` in `alpha/js/events/dilemma2.js`), chosen as the game goes by what would tell the traditions apart, and by contradictions in the player's own rulings.
- `alpha/js/brain.js` holds where each tradition stands on 39 subjects, and does the scoring. `alpha/js/events/` holds the events.
- A contradiction is only raised when a principle was kept with at least as much at stake as when it was let go. Each ruling carries that weight, for example `truth+2`.
- `node tools/alpha_check.js` checks the events. `node tools/reading_level.js` fails if any passage is above 10th grade.
- `node tools/alpha_playtest.js tools/blind3 120 23` plays simulated games, using answers from AI readers who could not see the scoring. Add `sure` at the end to see how often a clear result is right.
- There is no word limit. A story has to say who these people are, where they are, what is at stake and what is being asked, without the "What is this about?" button. Cold readers check this.
- What rabbis and church fathers argued is put in plain words, never as a quotation, with the source named in the background note.

Fresh-reader results (`tools/blind3`), right first time / in the top three. The scoring was not adjusted afterwards. Most stories and many choices were made plainer after these readers answered. A separate reader then matched 341 of the 343 choices to the belief they were meant to express.

| Belief events | Devout member | Ordinary member |
|---|---|---|
| Version 1's short game (earlier readers) | 46% / 79% | 28% / 59% |
| 11 | 85% / 98% | 66% / 90% |
| 23 | 93% / 99% | 74% / 94% |
| 45 | 95% / 99% | 75% / 94% |

These are simulations, not people. Weakest: ordinary Reformed, Anabaptist and Anglican members.
