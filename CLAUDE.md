# Agent rules for this repository

This repo is a template for building interactive three.js pieces. Read this file first, then the doc that matches the request.

| The user asks to | Follow |
| --- | --- |
| Bootstrap, set up, or check the repo; or `npm run doctor` fails | [`docs/bootstrap.md`](docs/bootstrap.md) |
| Make, build, design, or plan a three.js piece of any kind | [`docs/making-a-piece.md`](docs/making-a-piece.md): ask its intake round before building |
| Change an existing piece | The piece's own `HANDOFF.md` and `REPORT.md` if they exist, then the conventions below |

## Stack

- three.js pinned exactly (`three@0.186.1`, no caret). Upgrade on purpose; APIs move between revisions. Use the installed version's examples (`three/examples/jsm/...`) and the official docs for anything no skill covers.
- Vite 8, plain JavaScript ES modules, no framework. Node 22.
- `npm run build` makes one self-contained `dist/index.html`. Import models with `?inline` and parse them with `GLTFLoader.parse`; SVGs with `?raw`; fonts from `@fontsource` packages. Nothing may be fetched at run time.
- `dist/` is tracked: commit `dist/index.html` with every change to the piece.

## Conventions the starter sets up (keep them)

- **One clock.** State is `{ beat, t, idle }` in `src/clock.js`. Everything drawn is a pure function of it; only `tick()` reads wall-clock time. Motion uses analytic curves (`ease.*`), never springs or physics that integrate frame by frame, so any frame can be reproduced.
- **Deep links.** `?beat=<1-based>&t=<0..1>&capture=1` renders exactly that moment. `capture` freezes idle motion and hides the HUD.
- **Ready flag.** `window.__ready = true` only after fonts and models have loaded. `window.__piece.beats` is the beat count.
- **Beats.** `src/beats.js` is the presenter's path. Keep on-screen text in a separate content file, brand values in a tokens file, one module per station.
- **Keys.** Arrows, Page Up/Down, Space, digits, Home, End, F, P (frame time), Q (quality levels). A press during a move completes it.
- **Fallbacks.** No WebGL shows a message (extend it to a flat version of the content when it matters). `prefers-reduced-motion` cuts between beats unless `?motion=1`.

## The check loop (after every visual change)

1. `npm run check -- --view beat-03` (or `--strip 3` for the move into beat 3) while you work; `npm run check` for every beat.
2. **Open the PNG it names and look at it.** A blank, black or broken frame is a failure even when every line says PASS.
3. Before a commit: `npm run build`, then `npm run check -- --dist --stage final`. Expect no FAIL lines.
4. Give each check command a 300 s timeout and run one check per command.

The machine may have no GPU: WebGL then runs in software. Correctness and composition can be checked; frame time and the feel of motion cannot. Say so in your report and leave them to the user, who measures with P on the real machine.

For a one-off look at the dev server with the console: `npm run dev` in the background, then `dev-browser --headless run scripts/visual-check.js`. WebGPU needs Chrome flags: `dev-browser chrome --headless --profile webgpu --port 9333 --chrome "$PWD/scripts/chrome-webgpu.sh"`, then `dev-browser --connect 9333 run scripts/visual-check.js`.

## Skills

- `threejs-skill-router` first, for any visual system: it routes to the smallest set of three.js skills. Load only what changes the result.
- `antialgorithm` for every open creative choice (concept, look, camera journey, settings, motion). Its scripts are under `.claude/skills/antialgorithm/scripts/`.
- `design-council` for critique at checkpoints.
- `threejs-visual-validation` for measured checks; its `scripts/measure.py` needs Pillow and numpy.

[`docs/making-a-piece.md`](docs/making-a-piece.md) says how these work together and where they conflict.

## Working unattended

Commit and push every working state. Record decisions in `REPORT.md` instead of waiting for answers. Before stopping, write `HANDOFF.md` for the next session. Keep the first complete build as `dist/v1.html` (the build config never empties `dist/`), so a later, riskier version always has a fallback.
