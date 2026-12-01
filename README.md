# three.js starter

A ready-made setup for building three.js pieces with an AI coding agent (Claude Code in the cloud or on your desktop). It gives you the technical stack, a short set of technical notes, and design skills. What you build and how is up to you.

## What's inside

| Part | Contents |
| --- | --- |
| Stack | three.js 0.186.1 (pinned), Vite 8, `vite-plugin-singlefile` (one self-contained HTML file that runs offline), `playwright-core` for headless checks |
| Starter | A minimal scene in `src/main.js`: a lit sphere on a ground plane. Replace it |
| Tools | `npm run doctor` checks the machine; `scripts/visual-check.js` takes a screenshot with the console; `scripts/chrome-webgpu.sh` starts Chrome with WebGPU flags |
| Skills (`.claude/skills/`) | The three.js graphics pack (about 30 skills, entered through `threejs-skill-router`), `antialgorithm`, `design-council`, `dev-browser` |
| Notes | [`docs/technical-notes.md`](docs/technical-notes.md): what to clarify before building, and the traps (environment, single-file build, models, colour, HTML in 3D, motion, performance) |

## 1. Set up

### Cloud: Claude Code on the web

| Setting | Value |
| --- | --- |
| Network access | The default (package registries and GitHub) is enough |
| Setup script | The contents of [`scripts/cloud-setup.sh`](scripts/cloud-setup.sh) |
| Environment variables | None. Chrome is at `/usr/bin/google-chrome` in the cloud image |
| Permission mode | Auto for long unattended runs; Accept Edits still stops at every `npm`, `git` or `node` command |

The cloud machine has no GPU. WebGL runs in software: fine for building and screenshots, not for judging frame rate.

### Desktop: Claude Code on your own computer

| Need | How |
| --- | --- |
| Node 22 or newer | [nodejs.org](https://nodejs.org) |
| Google Chrome | Installed normally. If it is not in a standard place, set `CHROME_PATH` to its executable before starting Claude Code; the doctor and the Playwright MCP server in `.mcp.json` read it |
| Python 3 (optional) | For the `antialgorithm` scripts and image measurements in `threejs-visual-validation`; then `pip install --user pillow numpy` |
| `dev-browser` (optional) | `npm install -g dev-browser`, for screenshots |

## 2. Bootstrap

Open the repository with your agent and say:

> Bootstrap this repo.

The agent follows [`docs/bootstrap.md`](docs/bootstrap.md) and reports what passed and anything you need to do. By hand: `npm run bootstrap`.

## 3. Build

Describe what you want. The agent has the stack, the skills, and the technical notes to consider.

## Commands

| Command | What it does |
| --- | --- |
| `npm run bootstrap` | Install dependencies and run the doctor |
| `npm run doctor` | Check Node, Chrome, headless WebGL, skills, Python, network |
| `npm run dev` | Dev server on http://localhost:5173 |
| `npm run build` | One self-contained `dist/index.html` |
| `npm run preview` | Serve the build |

Third-party skills and their licences: [`THIRD_PARTY.md`](THIRD_PARTY.md).
