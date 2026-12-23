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

`alpha/` is the rebuild, live at an unlisted address until it replaces version 1. It shares the drawing engine and scenes in `game/`.

- Difficulties: Sunday School, Bible Study, Seminary, Judgment Day. 145 events, chosen as the game goes by what would tell the traditions apart, and by contradictions in the player's own rulings.
- `alpha/js/brain.js` holds where each tradition stands on 29 subjects, and does the scoring. `alpha/js/events/` holds the events.
- `node tools/alpha_check.js` checks the events. `node tools/alpha_playtest.js tools/blind2 120 23` plays simulated games using answers from AI readers who could not see the scoring.

Fresh-reader results (`tools/blind2`, wording choices only fixed afterwards), right first time / in the top three:

| Belief events | Devout member | Ordinary member |
|---|---|---|
| Version 1's short game (earlier readers) | 46% / 79% | 28% / 59% |
| 11 | 76% / 96% | 59% / 85% |
| 23 | 84% / 98% | 65% / 93% |
| 45 | 86% / 100% | 67% / 93% |

These are simulations, not people. Weakest: Lutheran, Catholic, Reformed and Anglican.
