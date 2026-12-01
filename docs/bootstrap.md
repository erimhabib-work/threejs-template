# Bootstrap: for the agent

Goal: the repository builds, renders and can be checked on this machine. Done when `npm run doctor` prints **Ready to develop**, `npm run check` passes, and you have looked at the contact sheet and seen the starter scene (a blue sphere on a dark ground, three camera positions).

Report every step's result to the user in one short list at the end. Fix what you can; ask the user only for what needs their machine or their accounts.

## Steps

1. **Where am I?** Note whether this is a cloud sandbox (Linux, `/usr/bin/google-chrome`, often no GPU) or the user's computer (macOS, Windows or Linux desktop).
2. **Install.** `npm install`.
3. **Doctor.** `npm run doctor`. For each FAIL:

   | Fails | Fix |
   | --- | --- |
   | Node 22 or newer | Ask the user to install Node 22+ (cloud: change the environment's image) |
   | Dependencies installed | `npm install`; if the registry is unreachable, the environment's network access is too strict |
   | Chrome found | Desktop: ask the user to install Chrome or set `CHROME_PATH` and restart the agent. Cloud: it should exist; run `which google-chrome chromium` and set `CHROME_PATH` for this session |
   | Headless WebGL2 | Make sure the Chrome flags in `scripts/chrome-path.mjs` are passed. On Linux without GPU, SwiftShader or llvmpipe is expected and fine |
   | A skill missing | The repo was copied without `.claude/`. Restore it from the template |

   WARN lines are optional: `dev-browser` (`npm install -g dev-browser`), Python with Pillow and numpy (`pip install --user pillow numpy`, add `--break-system-packages` if pip refuses), and a git remote. Install them if you can; tell the user what is missing otherwise.
4. **Check the starter.** `npm run check`. Then open `checks/work/contact.png` and look at it.
5. **Check the build.** `npm run build`, then `npm run check -- --dist --stage dist`. All PASS, and `dist/index.html` opens offline.
6. **Playwright MCP.** If a `playwright` MCP server is listed for this session, take one screenshot of http://localhost:5173 with it (start `npm run dev` first). If it fails on the desktop, the user needs `CHROME_PATH` set before starting the agent.
7. **Remote.** `git remote -v`. Without a remote, tell the user that pushes will need one.
8. **Report.** OK and FAIL per item, what you fixed, and anything the user must do. Do not commit changes made only by the bootstrap (`node_modules/` and `checks/work/` are ignored).

## Notes for cloud sessions

- The environment's setup script should be `scripts/cloud-setup.sh`. If Python libraries or `dev-browser` are missing, run that script now and tell the user to add it to the environment.
- Permission mode should be Auto for unattended work. If you are asked to approve routine commands one by one, mention it.
- Outbound network is usually limited to package registries and GitHub. Assets from other sites must be committed to the repo.
