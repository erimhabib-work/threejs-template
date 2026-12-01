# three.js template for agent-built pieces

A repository an AI coding agent (Claude Code, in the cloud or on your desktop) can open and use to build an interactive three.js piece: a presentation, a product walkthrough, a launch page, an explainer. It ships ready-made:

- **The stack:** three.js pinned exactly, Vite, and a build that makes one self-contained `dist/index.html` that runs offline from `file://`.
- **A starter piece** that already follows the conventions that make agent work checkable: one clock, deep links to any moment, presenter keys, quality levels, a frame-time readout.
- **Checking tools:** `npm run doctor` (is this machine ready?) and `npm run check` (screenshots of every beat, motion strips, a contact sheet, PASS/FAIL lines) on headless Chrome, so an agent can see its own work even without a GPU.
- **Skills** in `.claude/skills/`: the three.js graphics pack (about 30 skills, routed by `threejs-skill-router`), `antialgorithm` (moves creative choices off the default), `design-council` (five-lens design critique) and `dev-browser`.
- **Instructions for the agent:** [`CLAUDE.md`](CLAUDE.md), [`docs/bootstrap.md`](docs/bootstrap.md), [`docs/making-a-piece.md`](docs/making-a-piece.md) and [`docs/brief-template.md`](docs/brief-template.md).

Use it as a template: on GitHub, "Use this template" (or copy it), one repository per piece.

## 1. What you set up

### Cloud: Claude Code on the web

Create one environment for your three.js work and use it for every session.

| Setting | Value |
| --- | --- |
| Network access | The default (package registries and GitHub) is enough: npm, pip and GitHub are all the build needs. Add other domains only if your piece loads assets from them (it should not: commit assets instead) |
| Setup script | The contents of [`scripts/cloud-setup.sh`](scripts/cloud-setup.sh) (Python imaging libraries and the `dev-browser` CLI) |
| Environment variables | None needed. Chrome is at `/usr/bin/google-chrome` in the cloud image |
| Model | The strongest available, effort high. A long unattended build is mostly judgement |
| Permission mode | **Auto** for unattended runs. Accept Edits still stops at every `npm`, `git` or `node` command, so an overnight run stalls at the first one |

The cloud machine has no GPU. WebGL runs in software (SwiftShader or llvmpipe): fine for building and screenshots, useless for judging frame rate or how motion feels. You judge those on the real machine.

### Desktop: Claude Code on your own computer

| Need | How |
| --- | --- |
| Node 22 or newer | [nodejs.org](https://nodejs.org) |
| Google Chrome | Installed normally. If it is not in a standard place, set the environment variable `CHROME_PATH` to its executable before starting Claude Code: the check scripts and the Playwright MCP server both read it |
| Python 3 (optional) | Used by the `antialgorithm` scripts and the image measurements of `threejs-visual-validation`. Then `pip install --user pillow numpy` |
| `dev-browser` (optional) | `npm install -g dev-browser`, for one-off screenshots |

On macOS, `CHROME_PATH` is usually `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`; on Windows, `C:\Program Files\Google\Chrome\Application\chrome.exe`. The scripts find these on their own; the Playwright MCP server in `.mcp.json` needs the variable when Chrome is not at `/usr/bin/google-chrome`.

## 2. Bootstrap (the agent does this)

Open the repository with your agent and say:

> Bootstrap this repo.

The agent follows [`docs/bootstrap.md`](docs/bootstrap.md): installs dependencies, runs `npm run doctor`, runs the starter through `npm run check`, looks at the screenshots, and reports anything you must fix. You are ready when the doctor prints **Ready to develop** and the contact sheet shows the starter scene.

To do it by hand: `npm run bootstrap`, then `npm run check`.

## 3. Make a piece

Describe what you want, in any form: a full brief, a document to turn into 3D, or one sentence.

The agent then follows [`docs/making-a-piece.md`](docs/making-a-piece.md). Before building, it asks one round of questions that matter for three.js and not for an ordinary design (where it will be shown and on what machine, what must stay exact, how text is drawn, where the assets come from, the performance budget, and so on), each with a recommended answer. Answer them, or say "use your defaults". For a long or unattended build it writes a `BRIEF.md` from [`docs/brief-template.md`](docs/brief-template.md) for you to approve first.

Before you use a piece, open `dist/index.html` on the machine that will show it, press **F** for fullscreen and **P** for the frame-time readout, step through every beat, and press **Q** to lower quality if it stutters.

## Commands

| Command | What it does |
| --- | --- |
| `npm run bootstrap` | Install and run the doctor |
| `npm run doctor` | Check Node, Chrome, headless WebGL, skills, Python, network |
| `npm run dev` | Dev server on http://localhost:5173 |
| `npm run build` | One self-contained `dist/index.html` |
| `npm run check` | Capture every beat (or `checks/views.json`), contact sheet, PASS/FAIL. Flags: `--dist`, `--stage <name>`, `--view <name>`, `--strip <beat>`, `--size 1920x1080` |

## Presenter keys in the starter

| Key | Action |
| --- | --- |
| Right arrow, Page Down, Space | Next beat (clickers send Page Down) |
| Left arrow, Page Up | Previous beat |
| 1 to 9, Home, End | Jump |
| F | Fullscreen |
| P | Frame-time readout |
| Q | Cycle quality: full, medium, low |

A press during a move completes it at once. Deep link to any moment: `?beat=2&t=0.5&capture=1` (1-based beat, `capture` freezes idle motion and hides the HUD). `?motion=1` overrides the system's reduced-motion setting, which Windows turns on when "animation effects" are off.

## Layout

```text
CLAUDE.md                 rules for the agent (read first)
docs/                     bootstrap, making a piece, brief template
src/main.js               renderer, scene, keys, loop, deep links, quality levels
src/clock.js              the one clock and the easing curves
src/beats.js              the presenter's path: one entry per key press
src/assets/               models, logos, fonts that ship in the build
reference/                source material the agent reads but does not ship
scripts/                  doctor, check, visual-check (dev-browser), cloud setup, WebGPU wrapper
checks/                   screenshots and contact sheets
dist/index.html           the deliverable (tracked)
.claude/skills/           three.js pack, antialgorithm, design-council, dev-browser
.claude/settings.json     allow rules for routine commands
.mcp.json                 Playwright MCP server
```

Third-party skills and their licences: [`THIRD_PARTY.md`](THIRD_PARTY.md).
