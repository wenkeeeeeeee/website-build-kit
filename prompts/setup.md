# Setup: tools, logins, preview and the award pool

Run inside the project folder, once per project. Both the usual build and showcase start with it.

- Run `node KIT/tools/web/check-setup.cjs`. For any `MISSING` line, set it up yourself as in
  `KIT/skills/setup/SKILL.md` steps 2-4 (install it; the user approves each install and does any sign-in), then
  carry on. GitHub and Vercel are only needed to publish: if the user keeps the round local, skip them.
- Copy `KIT/tools/web` into the project as `tools/`, run `npm install` there, and make sure Playwright's Chromium is
  installed (`npx playwright install chromium`). Install Google Chrome too when the material has video: Chromium
  can't play MP4, so the checkers report false video errors.
- Start `python tools/serve.py . <free port>` in the background with the maximum timeout. A background task is stopped
  when that runs out, so start it again (same port) at the start of each phase and whenever a preview link stops
  answering.
- Start the award pool in the background: `node tools/find-refs.cjs awards --out ../_awards` (Sites of the Year,
  Sites of the Month, every Honors category, recent Sites of the Day, as numbered sheets). `WebsiteProjects/_awards`
  is shared by every build on this machine: the first run takes several minutes, later runs check every list again
  and add the winners since, in about a minute. Run it as your tool's own background task, so you are told when it
  exits, and wait on that, or on its last line `DONE`. Never write your own check for it (`pgrep -f` finds the
  check itself and never says done). Then copy `../_awards` to `references/awards`. Every builder goes through it
  before looking anywhere else, so it must be there before the heroes start.
- Then start the whole-site sheets in the background: `node tools/find-refs.cjs deep 40 --out ../_awards` (the first 40
  award sites' home and inner pages, moving, in `../_awards/systems/`). Nobody waits for it: builders read it when they
  study their lead sites whole. The first run on a machine takes about 40 minutes; later runs only add new sites.
