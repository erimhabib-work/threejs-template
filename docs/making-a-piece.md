# Making a three.js piece: for the agent

The user can describe the piece any way they like. Your job is to turn that into something you can build and check, by asking the questions below that a three.js piece needs and an ordinary design does not, then building in the order below.

## 1. Intake: one round of questions before building

Read whatever the user gave you first (brief, document, links, files in `reference/`) and find facts yourself. Then ask, in ONE round, only the questions below that the material does not already answer. Number them and give your recommended answer for each, so the user can reply "yes to all" or "use your defaults". If the user says "just build", take the defaults and record them in `REPORT.md`.

| # | Question | Why it matters in three.js | Default |
| --- | --- | --- | --- |
| 1 | **Where and how is it shown?** Projector, screen share, a web page, a kiosk; which machine; its resolution | Sets text sizes, the performance budget and whether it must run offline. Screen sharing drops frames and blurs fine detail | Projected from a laptop at 1920x1080 over HDMI, offline |
| 2 | **What kind of output?** A live page, a captured video, stills | A live page must hold frame rate on unknown hardware; a video can afford heavier effects | A live page as one self-contained HTML file |
| 3 | **How is it driven?** Presenter keys on a fixed path, free orbit, scroll, autoplay loop | Decides the camera system, the beat structure and how motion can be checked | Presenter keys on a fixed path of beats |
| 4 | **When is it used, and when can you look at it?** | The build machine may have no GPU, so frame rate and the feel of motion can only be judged by you on the real machine. Leave review time | A first complete build early, then improvement passes until a stated deadline |
| 5 | **What is the sequence?** The stations or scenes in order, and the one thing each should make the audience understand | The beat list is the backbone of the code and the checks | Proposed from the material, for you to approve |
| 6 | **What must stay exact?** Logos, wordmarks, product screens, brand colours. May a logo be extruded, animated, recoloured, cropped? | Light, shading and tone mapping change colours on lit 3D surfaces. Exactness bound to everything makes the piece flat and dull; bound to brand elements only, it keeps them right and frees the rest | Brand elements exact and flat (unlit, no tone mapping on them); the world around them free |
| 7 | **What should the look achieve?** Not a style, a bar: "cool to watch", "calm and premium", "fun". Any references? | A restrictive look brief produces correct, flat work. A style chosen too early is often the wrong one | "Something only real-time 3D can do"; the agent tries three looks on one scene and picks one with a reason |
| 8 | **Is there text in the scene, in which languages?** | Text is best as HTML placed in 3D (sharp, selectable, any script); 3D text meshes need font conversion and blur. Every glyph must exist in the embedded font | Words as HTML; fonts from `@fontsource`, checked for every glyph used |
| 9 | **Are there people, devices or props? Where do the models come from?** | Models must be committed: the build machine usually reaches only npm and GitHub. Library models vary in scale, pivots, rigs and compression | Low-poly CC0 models (Quaternius, Kenney, KayKit) from GitHub copies, committed with licence notes; or abstract forms |
| 10 | **Are there UI screens inside the scene?** Source HTML or mock-ups? | Real HTML screens on 3D devices stay sharp and are easy to edit, but have their own traps (see Gotchas) | Real HTML screens, reusing any mock-ups the user has |
| 11 | **What is the performance budget?** Target machine, frame rate, file size | Software rendering in the cloud cannot measure it; you need levels the presenter can switch live | 60 fps on the presenting laptop, at most 8 MB, Q key with three quality levels |
| 12 | **Sound?** | Autoplay rules, file size, a mute key | None |
| 13 | **Renderer?** | WebGPU only if a chosen effect needs it; it needs Chrome flags on the cloud machine | WebGL |
| 14 | **How is it delivered, and what is the fallback?** | A bad morning needs a safe version | `dist/index.html`, with the first complete build kept as `dist/v1.html` |

For a piece that will be built unattended or over a long session, write `BRIEF.md` from [`brief-template.md`](brief-template.md) with the answers, show it to the user, and start only after they approve it.

## 2. Build order

1. **Verify.** Assets load, fonts cover every glyph, the single-file build runs from `file://`, the skills are present. Record results in `REPORT.md`.
2. **Tight loop.** Keep the starter's clock, deep links and `npm run check` working as the piece grows. Add `checks/views.json` with 2 to 4 named validation views, and list the transitions to strip.
3. **Look, on a vertical slice.** Through `antialgorithm`: name the default in one line, build three looks that differ in kind on the hardest scene, capture each at 1920x1080 (`npm run check -- --size 1920x1080 --view ...`), run `design-council` on them, choose one with a one-sentence reason that rests on this project. Take that scene to finished quality, motion included. It sets the standard.
4. **Everything else** to the slice's standard.
5. **First complete build.** All checks pass, `dist/index.html` committed, copied to `dist/v1.html` as the fallback.
6. **Passes until the deadline.** A passing build is not the end. Raise quality one committed improvement at a time, and never leave the branch broken.

Council checkpoints: after the slice, after all stations, before the final build. Score the five lenses 1 to 5, name where they disagree, apply the three most important changes, log it.

Write `REPORT.md` (what to look at first, the transitions you are least sure of, decisions and reasons, check results) and, before stopping, `HANDOFF.md` (the edit loop, where common edits live, the traps that cost you time).

## 3. How the skills work together

| Question | Owner |
| --- | --- |
| What must not change? | The user's fixed decisions (the brief's Fixed sections) |
| What should it be? | `antialgorithm`, for every open choice |
| How is it built soundly? | The three.js pack, starting from `threejs-skill-router` |
| Is it measurably right? | `threejs-visual-validation` and `npm run check` |
| Is it good? | `design-council` |

- The council may overrule a choice that fails its job (unreadable, confusing, purposeless). It may not send a choice back to the default for being unusual. After a council change, ask `antialgorithm`'s second question again.
- `antialgorithm` decides what the world is; the three.js pack decides that it is built soundly (level, true-shaped, grounded, coherent light).
- `antialgorithm` defers to standing rules in `CLAUDE.md` and project docs. If the user lifts a rule for this piece, the brief must say so explicitly, or the skill will stay inside it.
- The three.js pack is written for physically lit, photographic scenes. Where brand colours must be exact, keep those elements unlit and outside tone mapping and post-processing, and use the pack fully for the world.
- No skill covers HTML in 3D, presenter navigation, posing supplied figures or the single-file build: use the official three.js and Vite docs and say so in the report.

## 4. Best practices

- **Bind exactness narrowly.** Brand elements exact and flat; everything else free in material, light and effects.
- **Ask for a bar, not a style.** "Something only real-time 3D can do": real light and soft shadow, ambient occlusion, varied materials, reflections, depth of field, atmosphere, a camera that travels across scales.
- **Animation is work, not polish.** Anticipation, overshoot, settle, secondary motion; staged camera shots with changes of speed, height and angle; every transition with an idea of its own. All as analytic curves of the clock.
- **Legibility needs numbers.** At 1920x1080, the main line of any screen or caption at least 32 px tall in the frame, supporting text at least 24 px, every word inside the central 90 % of the frame.
- **One lens.** Choose the field of view once (about 30° vertical keeps screens and cards undistorted) and lock it.
- **Look at every contact sheet.** Numeric checks have passed while a screen was blank.
- **Keep a fallback.** `dist/v1.html`, never touched again.
- **Quality levels.** The Q key must turn off the costly effects one level at a time; say in `REPORT.md` what each level turns off.
- **Commit assets with licence notes** (`src/assets/LICENSES.md`: source, commit, licence), so the build never depends on a third-party repo or site.

## 5. Gotchas

### Rendering and the browser

| Trap | Fix |
| --- | --- |
| No GPU on the build machine: frame time and motion feel cannot be judged | P readout and Q levels; the user measures on the real machine; motion is checked with `--strip` frames |
| HTML placed on a small 3D object (a phone screen) goes blank: Chrome stops painting an element whose `matrix3d` is near singular | Draw the CSS3D layer in a copy of the world scaled up about 100 times, with the camera moved out by the same factor |
| HTML under perspective looks soft: Chrome rasterises it at 1x its CSS size | Lay screens out at 2x and free-standing words at 3x, then scale them down in 3D |
| `CSS3DRenderer` HTML is never hidden by 3D objects in front of it | Put the HTML layer under a transparent canvas and render a "hole" plane (writes depth, clears colour) where the screen is |
| Lit brand colours drift from their hex | Unlit materials (`MeshBasicMaterial`) and `toneMapped = false` for brand elements; or calibrate light by sampling a rendered swatch |
| Post-processing changes brand colours | Render brand elements after post, or exclude them by layer |
| Windows with "animation effects" off reports reduced motion, so nothing moves | `?motion=1` override |
| WebGPU in the cloud returns no adapter | Chrome flags `--enable-unsafe-webgpu --enable-features=Vulkan` (`scripts/chrome-webgpu.sh`) |

### Models and assets

| Trap | Fix |
| --- | --- |
| A GLB fails to load with an extension error | `loader.setMeshoptDecoder(MeshoptDecoder)` for `EXT_meshopt_compression`; `DRACOLoader` for Draco; `KTX2Loader` for KTX2 textures. Check `extensionsRequired` in the file |
| Models from different packs disagree in scale; props pivot from a corner | Measure with `Box3`, centre each by its bounding box, scale against the figure |
| Skinned figures cost a skeleton per frame | Pose once and bake to a static mesh; use morph targets for small reactions |
| Faces or textures you do not want | Hide sub-meshes by name; replace materials on every mesh, they often have 6 to 8 |
| Some asset sites refuse scripted downloads or are unreachable from the cloud | Use GitHub copies at a pinned commit, or have the user attach the files |

### Build and delivery

| Trap | Fix |
| --- | --- |
| The single file works on the dev server but not from `file://` | Everything inlined: `?inline` models parsed with `GLTFLoader.parse`, `?raw` SVGs, `@fontsource` fonts; `npm run check -- --dist` fails on any network request |
| Font subsets lack symbols you use (●, ○, arrows, currency) | Test every glyph; embed a symbols font subset |
| System fonts (Segoe UI, Arial) render differently on the build machine | Embed what must look exact; check the rest on the real machine |
| A long check run exceeds the agent's command timeout | One check per command, 300 s timeout |
| The git proxy may refuse to push tags | Keep the fallback as a file, not only a tag |

### Agent session

| Trap | Fix |
| --- | --- |
| Accept Edits permission mode stalls unattended runs at the first `npm` or `git` command | Auto mode for unattended work |
| Given a deadline hours away, the agent stops at the first passing build | The brief asks for a first build by a time, then improvement passes until the deadline |
| A model's usage runs out mid-run | Switch with `/model` in the same session; `HANDOFF.md` lets the new model continue |
| Reinstalling skills at `@latest` each session changes them under you | Skills are committed in this repo; update them on purpose |
