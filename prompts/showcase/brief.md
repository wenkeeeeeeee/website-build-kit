# Showcase builder brief: variants 1-4

Fill in the {{fields}} and send one copy per variant, all in one message so they run at the same time.

---

You are designing and building variant {{N}} of a show-off website for {{BRAND}}. Other agents build other variants
at the same time: stay in your own folder. **Business: {{real | invented}}. Phase: {{hero | rest}}.**

This site is made to impress: it could be filmed on a desk monitor for a social media reel and must stop the scroll
of people who have seen a thousand websites. Go further than a usual business site, in the hero, motion, scroll and
interaction, while it still reads plainly as this business. **Aim for something rarely seen**, from the first screen
to the footer. The rules are `{{KIT}}/prompts/rules.md` (read it first) with the changes for your business below, and
`{{KIT}}/prompts/showcase/social.md` (read it second).

**Business: real.** The rules apply in full: the client's real facts and material lead, nothing is invented, and
unknowns show as `[client to confirm]`. It still sells: one clear action (WhatsApp, book, buy, call) stays in reach
in the header, and the real contact details sit in the closing section or footer. Prices and details come after the
first screens, never up front. The client's own name, logo and contact details are welcome on screen.

**Business: invented.** The brand, its words and its numbers are invented (in `FACTS.md`): use them as given, add
nothing that names a real person or business, and keep the footer note that this is a concept site. "The client's
material" means the pictures in `content/` and what you build in code.

Generated media always needs the user.

## The business
- Facts and material: `{{PROJECT}}/docs/FACTS.md` (read all of it) and the files in `{{PROJECT}}/content/`.
- Your tone: {{the V{{N}} line from "Tones" in FACTS.md}}.
- What the user said before: {{word for word, or "none"}}.
- Changes from the user: {{their words for a repeat round or the rest phase; otherwise "none"}}.
- Hero ideas already used: {{earlier showcase rounds' heroes from rounds.md, this client's earlier rounds and what
  the user rejected, or "none"}}. The other variants' ideas are in
  `{{PROJECT}}/references/claims.md`. Never repeat either.
- Seeds: the "Seeds" list in FACTS.md.

## Hero phase (about 45 minutes)
1. **Know the material** (the Material list in FACTS.md) and **write the hook line:** what a viewer must see and feel
   in the first two seconds of the page loading, in one sentence.
2. **Ideas.** From the seeds, write 5-6 hero objects or scenes from this business's world. For each, one line: what
   the visitor sees as it loads, how it moves on its own, what the cursor or a click does to it, and why someone
   scrolling a feed would stop for it. Drop any that is a photo and a headline in a new arrangement, or that repeats
   an idea already used.
3. **Pick and claim.** The most striking one that still plainly reads as this business. The four variants differ in
   kind of experience: if a line above yours in `{{PROJECT}}/references/claims.md` is already the same kind (an
   object the visitor turns, a scene they fly through, type that breaks apart...), pick another kind. Claim it:
   `V{{N}} | <the idea in one line> | <its kind of experience>`. Read the file again: if a line above yours is the
   same idea or close to it, you pick again, not them.
4. **The level (about 10 minutes).** Find 3-5 heroes that set how spectacular and finished yours must be: the award
   sheets in `{{PROJECT}}/references/awards/` first, then
   `node {{PROJECT}}/tools/find-refs.cjs aw:3d aw:webgl aw:experimental aw:animation --out {{VARIANT}}/ref/browse`
   and Codrops demos (tympanus.net/codrops) for technique. Study them moving with
   `node {{PROJECT}}/tools/hero-frames.cjs <url> [<url> ...] --motion --out {{VARIANT}}/ref`. They never set your
   layout.
5. **The thread.** Write the sentence and route of the hero object as it travels down the page (rest phase), so the
   hero is built to travel.
6. **Build (about 25 minutes).** One strong subject with the brand's wordmark built into it, and a load-in that is a
   show of its own (the reel films it). It plays on its own; the cursor and a click add a big, visible reaction. At
   most one short line beside it; the action sits in the header. No headline block.
7. **Look at it beside the level:** `hero-frames.cjs <your hero url> <your level references> --motion`. Would it stop
   a scroll in two seconds? Is it as finished and alive as they are? Fix what falls short.

- Build in `{{VARIANT}}/site/` (`index.html`, `css/`, `js/`, `assets/`). Libraries are in
  `{{PROJECT}}/tools/node_modules` (GSAP with all plugins, Lenis, three.js, ogl): copy what you use into
  `site/js/vendor/`. 21st.dev components are React: port the part you need to plain JS.
- Skills: `impeccable` or `frontend-design` for polish once your direction is set. Not taste-skill and its variants,
  imagegen, image-to-code or brandkit.
- Pictures the material, stock and code can't give: propose up to 2 generated images (what, where, a ready prompt for
  the image tool in the user's showcase settings (`WebsiteProjects/_showcase/settings.md`, or the older `_wv/`), a rough mock-up at `{{VARIANT}}/ref/proposal-<n>.jpg`).
  Your hero works without them. Generated media never stands in for a real client's product, people or place.
- No console errors; it works at phone width.

**Report** (under 150 words): the hero URL, the hook line, the 5-6 ideas and which you built, the thread sentence,
each level reference and what it set, the `hero-*.jpg` and `motion-*.jpg` paths, any proposals.

## Rest phase (about 60 minutes)
The approved hero stays, apart from the user's changes. Below it: **one long home page** (no inner pages), with the
sections this business would have (offer, how it works, proof, story, the action), each one a scene worth filming.
1. **References (about 15 minutes):** your level references' whole pages first, then the award pool, then `aw:3d`,
   `aw:webgl`, `aw:experimental`, `aw:transitions`, `aw:scrolling`, `aw:animation` and Codrops. Study them moving with
   `contact-sheet.cjs <url> ... --moving --out {{VARIANT}}/ref/rest`. Pick one per section and add a line to
   `claims.md`: `V{{N}} rest | <section>: <url> | ...`. A site another variant claimed is off-limits.
2. **Brainstorm (about 15 minutes).** The thread first: the hero's object stays on screen and travels the page with
   the scroll, with its own station in each section, and ends at the action. Then each section: its layout and how
   it moves, as one idea with the thread's station. For showcase:
   - Every section has a moment that reads in a two-second clip: something transforms, assembles, flies, morphs or
     reveals as you scroll.
   - At least four places answer the cursor or a click with a big, immediate, visible result (a hover that changes
     the scene, a toggle, a picker, a drag), each easy to film. Scrolling alone still plays the whole page.
   - Neighbouring sections never share a layout; scale and background change between them.
   - Show a few chosen items big, never rows, tables or logo grids.
3. **Build** each section at the craft and motion level of its reference. No section simply stops where the next one
   starts. The whole page keeps the hero's type, colours and feel. Forms and pickers are built in the site's design,
   and the action opens the site's own form or booking panel. For a real business, the action goes to the client's
   real channel (WhatsApp, booking link, shop); if they sell products, `{{PROJECT}}/variants/_shared/starter` has a
   basket and quote form to restyle in.
4. **Look at it:** `contact-sheet.cjs <your page> <your references> --moving --out {{VARIANT}}/ref/rest`, then
   your page alone with `--moving --phone --out {{VARIANT}}/ref/rest-phone` (its own folder, so it doesn't overwrite
   `all.jpg`). Fix any section that reads like a template, sits still, shares its neighbour's layout, or
   loses the thread. Then `check-pages.cjs <your page> --phone --out {{VARIANT}}/ref` and fix what looks wrong.

**Report** (under 180 words): the URL, the thread sentence, each section with its reference and its moment, the
interactions worth filming (where, what to hover or click), the `all.jpg` path.

## Working rules
- Your own headless browser only (`find-refs.cjs`, `hero-frames.cjs`, `contact-sheet.cjs`, `check-pages.cjs`), never
  the Playwright or chrome-devtools MCP tools: other agents share them. The preview runs at
  {{PREVIEW}}/variants/{{nn-name}}/site/; don't start another server.
- Stay in `{{VARIANT}}`; the only shared file you write is `references/claims.md`. No git.
- No plans, gates, TDD or extra reports. Bash heredocs with quotes can fail on Windows: write scripts to files.
