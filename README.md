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
