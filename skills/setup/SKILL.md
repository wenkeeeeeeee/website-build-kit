---
name: setup
description: First-time setup of the Website Build Kit on this computer. Checks and installs the tools it needs, helps the user sign in to GitHub and Vercel, installs the kit in Claude Code and makes a work folder. Use when the user asks to set up, install or get started with the kit, types /website-build-kit:setup, or when a build's setup check finds something missing.
argument-hint: "[optional: work folder path]"
---

# Setup: from a fresh computer to the first build

The notes are: $ARGUMENTS

KIT = `${CLAUDE_PLUGIN_ROOT}`, or the folder this session was opened in if it holds `.claude-plugin/plugin.json`
(the user unzipped the kit and opened Claude Code in it). The user may never have used a terminal: do the work
yourself, explain each step in one plain line, and only ask them for what needs their hands (approving an install,
signing in, choosing a folder). Claude Code asks them to approve each command; say what it does before you run it.

1. **Say what will happen** in three lines: check the computer, install what's missing (they approve each one),
   sign in to GitHub and Vercel, install the kit in Claude Code, make a work folder. About 15-20 minutes.

2. **Node first.** Run `node --version`. If Node is missing or older than 18, install the LTS version:
   Windows `winget install OpenJS.NodeJS.LTS`, Mac `brew install node` (no Homebrew: send the user to
   https://nodejs.org to run the installer), Linux the distribution's package manager or https://nodejs.org.

3. **Check everything else:** `node KIT/tools/web/check-setup.cjs`. For each `MISSING` line, run the fix it prints
   yourself, one at a time, saying what you install. Leave Chrome to the user if they'd rather not install it (the
   checkers fall back to Playwright's Chromium). Then run the check again.
   - Windows: a tool installed a moment ago is often not found until Claude Code restarts, because the new PATH
     doesn't reach this session. If an install succeeded but the check still says `MISSING`, carry on with the rest,
     then ask the user to close and reopen Claude Code in the same folder and say "continue setup"; start again at
     this step.
   - If an install fails twice, stop on that tool, show the user the error in one line, and point to the tool's own
     download page.

4. **Sign in to GitHub and Vercel** (used to publish sites; free accounts are enough; the user signs in, never you):
   - GitHub: run `gh auth login --hostname github.com --git-protocol https --web` in the background. It prints a
     one-time code and opens the browser: show the user the code, ask them to sign in (or create an account) and
     paste it, and wait until the command finishes. If it stops to ask a question instead, ask the user to type
     `! gh auth login` in this prompt box and answer its questions (GitHub.com, HTTPS, yes, browser).
   - Vercel: run `vercel login` the same way; it shows a link and code, or asks how to sign in. Suggest "Continue
     with GitHub" so they use one account. If it asks questions you can't answer, the user types `! vercel login`.
   - Run the check again; every line should say `OK`.

5. **Install the kit in Claude Code** (skip if `/website-build-kit:build` already exists in this session):
   - If `claude --version` works, run `claude plugin marketplace add "<KIT>"` and
     `claude plugin install website-build-kit@website-build-kit`.
   - Otherwise give the user these two lines to type in this prompt box, one at a time, with the real KIT path:
     `/plugin marketplace add <KIT>` and `/plugin install website-build-kit@website-build-kit`.
   - Then they type `/reload-plugins`. Typing `/website-build-kit:` should now list `build`, `showcase` and `setup`.
   Tell them never to move or rename the kit folder: Claude Code reads the kit from it.

6. **Make a work folder** for all their sites, outside the kit folder. Ask where, suggesting `Documents/websites`
   (Windows `%USERPROFILE%\Documents\websites`, Mac and Linux `~/Documents/websites`); create it.

7. **Hand over** in a few lines: what was installed, and the next step: start a new Claude Code session in the work
   folder (desktop app: pick that folder; terminal: `cd` into it and run `claude`), then type
   `/website-build-kit:showcase` to see the kit invent a brand and build four sites, or
   `/website-build-kit:build Client: <name> Links: <links>` for a real client. `GUIDE.md` in the kit folder explains
   a full build.

If the user only asks to check the setup, run step 3's check and report.
