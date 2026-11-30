# Setup: tools, logins, preview and the award pool

Run inside the project folder, once per project. Both the usual build and showcase start with it.

- Copy `KIT/tools/web` into the project as `tools/` and run `npm install` there. Make sure Playwright's Chromium,
  ffmpeg and yt-dlp are installed. If something is missing, `node KIT/tools/web/check-setup.cjs` lists each fix.
- Check that gh and Vercel are logged in. If not, tell the user and stop.
- Start `python tools/serve.py . <free port>` in the background with the maximum timeout.
- Start the award pool in the background: `node tools/find-refs.cjs awards --out ../_awards` (Sites of the Year,
  Sites of the Month, every Honors category, recent Sites of the Day, as numbered sheets). `WebsiteProjects/_awards`
  is shared by every build on this machine: the first run takes several minutes, later runs check every list again
  and add the winners since, in about a minute. Run it as your tool's own background task, so you are told when it
  exits, and wait on that, or on its last line `DONE`. Never write your own check for it (`pgrep -f` finds the
  check itself and never says done). Then copy `../_awards` to `references/awards`. Every builder goes through it
  before looking anywhere else, so it must be there before the heroes start.
