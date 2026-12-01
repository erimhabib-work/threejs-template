# [Piece name]: build brief

Copy to `BRIEF.md` at the repository root, fill every bracket, delete what does not apply, and have the user approve it before an unattended build.

You are building [what it is] for [who], used at [time, date, time zone] from [machine] over [HDMI / screen share / the web]. You have not seen the conversation that produced this brief; everything you need is here, in `reference/` and in `CLAUDE.md`.

## Outcome

One self-contained `dist/index.html` that opens from `file://` in Chrome with the network off and runs [a presenter-led sequence of beats / a loop / a scroll-driven page]. On-screen language: [language].

What the audience should leave with: [one sentence]. [If part of the audience resists, say what they believe and what the piece must show them.]

The bar for the look: [e.g. fun, interesting and cool to watch, something only real-time 3D can do]. No style is chosen; finding it is your job.

## Schedule

Run `TZ=[zone] date` before planning.

- [time]: the look chosen on the slice.
- [time]: every station built in that look.
- [time]: first complete build pushed and copied to `dist/v1.html`.
- Until [deadline]: improvement passes, one committed improvement at a time. The user reviews at [time].

## Fixed

- **Precedence:** this brief, then [source document], then `CLAUDE.md`. [List any standing rule this piece lifts.]
- **Stations, in order:**

  | # | Station | What the audience should understand | Beats |
  | --- | --- | --- | --- |
  | 1 | [Opening] | [...] | [n] |

- **Scene content:** [for each scene: caption; who and where; the device; the exact on-screen text, data and states; what happens on each beat]. Screens are real HTML, reusing mock-ups in `reference/` where they exist.
- **Exact elements:** [logos at rest, wordmark, product screens]. Flat, unlit, never recoloured, cropped or distorted.

  | Token | Hex | Role |
  | --- | --- | --- |
  | [name] | [#hex] | [role] |

- **Type and voice:** [families and where each is used; copy rules; brand terms spelled exactly as ...].
- **Legibility:** at 1920x1080 the main line of any screen or caption at least 32 px tall, supporting text at least 24 px, all words inside the central 90 % of the frame.

## Free

Everything not listed under Fixed: the world, materials, light, figures, camera journey, motion, post-processing. Decide each through `antialgorithm` as `docs/making-a-piece.md` describes.

Material the look can draw on: [facts about the subject, places, times of day, ideas behind the name or logo].

## Assets

| File | Format | Repo path | Use |
| --- | --- | --- | --- |
| [source document] | HTML / PDF | `reference/...` | copy and mock-ups |
| [logos] | SVG | `src/assets/logos/` | [use] |
| [models] | GLB | `src/assets/models/` | [clip and pose notes] |
| Licence notes | MD | `src/assets/LICENSES.md` | sources and commits |

[Known loading notes: decoders, scale, pivots, meshes to hide.] If an asset fails, continue without it and say so.

## Checks

- Validation views in `checks/views.json`: [2 to 4 named moments].
- Motion strips: [the transitions that matter most].

| Check | Passes when |
| --- | --- |
| Runs offline | `npm run check -- --dist` passes with no network requests |
| Every beat | forward through all beats and back raises no errors |
| Exact colours | exact elements within ±2 per channel of their hex |
| Logo proportions | rendered width-to-height within 1 % of the SVG `viewBox` |
| Legibility | the minimums above on every screen beat |
| Size | `dist/index.html` at most [8] MB |
| Frame time | at most 16.7 ms on [machine], measured by the user with P |

## If something must give

Protect in this order and record what was cut: every beat reachable offline with no errors; screens correct and legible; exact elements exact; the look on the climax scene; motion; everything else.
