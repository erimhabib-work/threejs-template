# three.js starter

A technical setup for building three.js pieces. To bootstrap the repository, or when `npm run doctor` fails, follow [`docs/bootstrap.md`](docs/bootstrap.md). Before building a piece, read [`docs/technical-notes.md`](docs/technical-notes.md).

## Stack

- three.js pinned exactly (`three@0.186.1`, no caret). APIs move between revisions, so upgrade on purpose and use the installed version's examples (`three/examples/jsm/...`).
- Vite 8, plain JavaScript ES modules. Node 22.
- `vite-plugin-singlefile`: `npm run build` makes one self-contained `dist/index.html`.
- `playwright-core` with the system Chrome, used by `npm run doctor`.

## Commands

| Command | What it does |
| --- | --- |
| `npm run bootstrap` | Install dependencies and run the doctor |
| `npm run doctor` | Check Node, Chrome, headless WebGL, skills, Python, network |
| `npm run dev` | Dev server on http://localhost:5173 |
| `npm run build` | One self-contained `dist/index.html` |
| `npm run preview` | Serve the build |

## Looking at the result

Run `npm run dev` in the background, then `dev-browser --headless run scripts/visual-check.js`. It prints a screenshot path, the WebGL renderer and the console. Read the screenshot: a blank or black canvas is a failure even with a clean console.

WebGPU needs Chrome flags. Start Chrome with `dev-browser chrome --headless --profile webgpu --port 9333 --chrome "$PWD/scripts/chrome-webgpu.sh"`, then run `dev-browser --connect 9333 run scripts/visual-check.js`.

## Skills

- `threejs-skill-router` routes three.js graphics work to the smallest set of the `threejs-*` skills.
- `antialgorithm` moves open creative choices away from the default.
- `design-council` critiques design through five lenses.
- `dev-browser` drives the headless browser.
