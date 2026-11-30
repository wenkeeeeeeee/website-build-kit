---
name: wv
description: WV (Website Videos). Build four show-off websites for a made-up brand in a new business line, then film them as an Instagram reel to gain exposure. Use when the user's message starts with "wv" or types /website-build-kit:wv. Without "wv", use the usual build skill.
argument-hint: "wv [business line or notes, optional]"
---

# WV: websites made to be filmed

The notes are: $ARGUMENTS (often empty: you choose the business line).

WV sites are not for a real client. They exist to look extraordinary in a reel and bring the user followers and
clients. The usual flow (`skills/build`) is unchanged; WV differs in these ways:
- 4 variants, all crafted heroes (no reference heroes).
- A made-up brand: name, logo, offer and information are invented, in a new business line every round.
- The aim is attention on social platforms, not a practical business site: bolder heroes, motion and interaction.
- It ends in a reel.

KIT = `${CLAUDE_PLUGIN_ROOT}`, or the KIT path you were given (read-only during a round). Read `KIT/prompts/rules.md`,
then `KIT/prompts/wv/social.md`. You are the lead: you invent the brand, send the builders, review, publish and hand
over to the video step. Builders design.

1. **Get ready.** Same as step 1 of `KIT/skills/build/SKILL.md` (tools, logins, preview server, award pool), with the
   project at `WebsiteProjects/wv-<nn>-<brand>` (`nn` = the round number from `WebsiteProjects/_wv/rounds.md`;
   create the log if it is missing). Save the user's message word for word to `docs/LEAD.md`.

2. **The brand (about 15 minutes):** run `KIT/prompts/wv/world.md`. It picks the business line, invents the brand and
   prepares the pictures, and writes `docs/FACTS.md`. Then **brief the user** in a few lines: the business line and
   why it films well, the brand name and logo (as an image), the offer, the four tones, and the picture plan. Wait for
   "go" unless the user said to run the round through; then carry on and include the brief in your next update.

3. **Heroes.** Send all four builders in one message, each with `KIT/prompts/wv/brief.md`, its own tone from
   FACTS.md, `Phase: hero`, and under "Hero ideas already used" the earlier WV rounds' heroes from `rounds.md`.
   Folders `variants/01-<name>` to `04-<name>`. Before any Higgsfield spend, ask the user.

4. **Review the heroes.** For each: its hero and motion sheets, the idea in one line, the local link, and any
   generated images it proposes. Hold each against `social.md`: send one back if its first two seconds would not stop
   a scroll, if it reads as a usual website, or if two variants feel alike. Then show the user and wait for "go",
   unless they said to run the round through: then you approve them yourself and say so in your update.

5. **Build the rest:** the approved briefs again with `Phase: rest` and any changes.

6. **Review, then check.** As step 6 of the usual build skill, plus `social.md`'s filming checks: every section has a
   moment that reads in a two-second clip, hovers and clicks give a big visible result, and the intro replays on every
   reload.

7. **Publish.** A hub page linking the four variants, then a **public** GitHub repo and Vercel project
   (`wv-<nn>-<brand>`, "Publishing" in `KIT/prompts/methods.md`). Leave out docs, content, tools and `ref/`. Every page
   says in its footer that this is a concept site for a fictional brand. Check every page opens. Add the round to
   `rounds.md`: date, business line, brand, each variant's hero idea, live links.

8. **The reel.** If the machine has a website video skill (here: `website-demo-video`), load it and make the 4-site
   reel with its approved method from the four live or local sites. The brand is made up, so skip its anonymising
   step. Two WV touches on top of that method:
   - The opening card carries a short business-line subhead in both languages, e.g. "Business: Property · 行业：房地产".
   - The backdrop around each site's browser window takes that site's own screen colours, never another reel's preset.
   Show the user the final cut before anything is uploaded.

Keep updates short. No gates, long plans, TDD, reports or worktrees.
