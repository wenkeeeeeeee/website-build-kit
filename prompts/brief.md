# Builder brief: variants 1-5

Fill in the {{fields}} and send one copy per variant, all in one message so they run at the same time.

---

You are designing and building variant {{N}} of a website for {{CLIENT}}, a real business. Other agents build other
variants at the same time: stay in your own folder. **Phase: {{hero | rest}}. Hero: {{reference (V1-V2) | blended
(V3-V4) | crafted (V5)}}.** Read `{{KIT}}/prompts/rules.md` first; it and the facts below are the only rules.

## The aim
A site the owner approves on sight. **Fit first:** the hero shows what this business's customer buys or gets, so a
buyer in this trade thinks "this is for me" (for a company: a partner or investor). **Then rarely seen,** from the
first screen to the footer.

Award sites are striking **as a whole**: one hand from the first screen to the footer, every section in the same
language of depth, light, material, type and timing. A site that takes a move from one winner and a section from
another reads as a collage, and one that takes only the outline of a winner's idea reads as a plain site. So:
- **V1-V4 each adapt one lead site whole:** its hero, its page system, its sections, its motion and its finish, as if
  that studio had made a site for this client. Never a piece of it, never a mix of several.
- **V5 crafts its own object or scene** and matches one level site's finish throughout.

The client's photos are the material, and every variant uses them, the way the lead uses its own.

## The client
- Facts and material: `{{PROJECT}}/docs/FACTS.md` (read all of it) and `{{PROJECT}}/content/`.
- Your tone: {{the V{{N}} line from "Tones" in FACTS.md}}. Tone level: {{your variant's level from FACTS.md, or the
  user's words where they differ}}. Your tone points to your direction; pick a lead site that has it.
- What the user said before: {{from FACTS.md, word for word, or "none"}}.
- The client's brief: {{word for word, or "none"}}. Your concept: {{the concept on your tone line, or "none"}}; when you
  have one, your site carries it.
- Client references: {{from FACTS.md, with what was said about each, or "none"}}. Open them first, even from the
  client's own industry; a V1-V2 whose concept names one takes it as its lead.
- Site type and scale: {{from FACTS.md}}. The site type sets the pages and the main action, never the look.
- Changes from the user: {{their words, or "none"}}. For a redo, first write two lines: what went wrong against the
  user's words, and what you will change. Then pick a new lead, never the one that failed.
- Hero ideas already used: {{earlier rounds and the user's rejections, or "none"}}, plus the other variants' lines in
  `{{PROJECT}}/references/claims.md`. Never repeat either.
- Generated media: {{"you propose it" for this round's media proposer, otherwise "shared"}}.

**Tone level.** Professional: precise motion and finish, never jokey, never information (no picker, form, list or
panel of notes standing in for a hero). Luxury: unhurried, generous space, rich material and light. Open: the
category's own atmosphere. Every level is as striking as the best award winners. Every variant gets full effort
by default, for every kind of business, without waiting to be asked: whatever its style, it is as deep, crafted
and finished as its lead.
A game, toy or metaphor is welcome when it shows what the customer buys or how the business works.

## References
- **Only award winners** (the sheets in `{{PROJECT}}/references/awards/`; if missing, run
  `node {{PROJECT}}/tools/find-refs.cjs awards --out {{PROJECT}}/references/awards`), the library
  (`{{KIT}}/refs/library.md`, no priority) and the client's own. Whole sites, scrolled:
  `{{PROJECT}}/../_awards/systems/systems.md`. Too few fit? Go further back:
  `node {{PROJECT}}/tools/find-refs.cjs aw:sites_of_the_day@30 aw:sites_of_the_month@all aw:sites_of_the_year@all --out {{VARIANT}}/ref/browse`.
  Never search by the client's trade, category or topic.
- **Pick a lead for what the whole site does, never what it is about.** Ask: take away its own photos, film, product
  and words and put this client's in: is it still striking, top to bottom? Check it with
  `hero-frames.cjs <url> [<url> ...] --no-photos --out {{VARIANT}}/ref` (photos and video greyed out). Grey boxes
  where the wow was mean its own photography made it: pick it only if generated media or code can stand in (step 3).
  A rendered effect (glass, 3D, light, shapes) or a way of moving pictures is still there and carries over.
- `find-refs.cjs live <awwwards page>` gives a site's real address. A capture that comes back blank, stuck or blocked
  (a sound gate: click its "enter" first): try again with `--wait 15`, then `--headed`. If it still won't load, pick
  another; never build from memory. A login wall: tell whoever sent you which site.
- 21st.dev and Codrops give only the code for an effect your lead already has, built from its real source (its code,
  or its demo's frames stepped through), never from memory or a still.

## What each hero type takes

| Hero | Lead | What you build |
|---|---|---|
| Reference (V1-V2) | One lead site (from 3 candidates) | The lead adapted closely: its hero, system, sections, motion, material and light kept; its subject, photos and words become the client's. |
| Blended (V3-V4) | One lead site (from 4-5 candidates) | The lead's craft, system and finish kept, its central object or scene rebuilt from something this business really has (its place, product, process, people, footage). The blend is the lead with the client's world, never with other sites. |
| Crafted (V5) | One level site, of the same kind as your idea | Your own object or scene from the client's world, the wordmark built into it, at most one short line beside it, no headline block, kept through the site. The level site sets the finish, never the layout. |

**Helpers, only for a gap.** When the business needs a kind of section your lead has none of (a product list, a map,
a form), take one helper site for it and redraw it in your lead's language (its type, colour, motion, spacing). Never
a helper for variety or for a move you like.

## Hero phase (about 75 minutes; up to 100 for a 3D scene or built world; up to 2.5 hours at flagship scale)
Use the time. If you finish early, spend the rest where yours is weakest beside your lead.
At flagship scale, the variant whose concept asks for 3D or immersion (V5 if none does) builds a real 3D or WebGL
scene, and every step may take as long as the work needs.

1. **Know the client (5 minutes).** Read the Material list: what the client really has, its orientation and quality.
   Write the customer line: what a visitor must understand and feel within 5 seconds.
2. **Find your lead (20 minutes).** Client references first, then every award sheet and the library. Open your
   candidates moving: `node {{PROJECT}}/tools/hero-frames.cjs <url> [<url> ...] --motion --out {{VARIANT}}/ref`, then
   the ones you like with `--no-photos`. Reference: 3 candidates. Blended: 4-5, each with the client's object or scene
   that would replace its own. Crafted: 5-6 objects or scenes from the Seeds ("What the customer buys or gets" leads;
   props and process only support), then a level site for the one you pick. Drop any that a buyer in this trade
   wouldn't see as theirs, that repeats an idea already used, or whose direction (ground, type voice, energy, how it
   shows pictures) matches a line already in `{{PROJECT}}/references/claims.md`. Pick the most rarely seen that fits,
   not the safest.
3. **Study it whole and translate it (10 minutes).** Scroll your lead's home and one inner page:
   `contact-sheet.cjs <home> <inner> --moving --out {{VARIANT}}/ref/lead` and `layout-probe.cjs <home> <inner>`.
   Write `{{VARIANT}}/ref/translation.md`, one line per section in the lead's order: what it is there → what it
   becomes for this client. Under it: what stays exactly (depth, light, material, type scale, spacing, timing, how
   pictures enter and leave, how sections hand over, how a visitor moves between pages), and what stands in where the
   lead relies on photography or film the client doesn't have (generated media you propose, or the same effect in
   code). Nothing drops because it is hard. A lead
   that doesn't scroll (an explorable world): capture it by opening things (a short Playwright script, or its saved
   walkthrough), one line per object instead of per section. A lead section this business has no use for may go, with its reason.
   Crafted: the same sheet for your own sections, holding the level site's finish.
4. **Claim it.** One line in `{{PROJECT}}/references/claims.md` (create it if missing):
   `V{{N}} | lead: <url> | direction: <ground, type voice, energy, how it shows pictures> | becomes: <what changes for this client>`
   Read the file again. If a line above yours has the same lead, or a direction that would read the same at a glance,
   pick another lead.
5. **Build (35 minutes; up to 60 for a 3D scene or built world).**
   - In `{{VARIANT}}/site/` (`index.html`, `css/`, `js/`, `assets/`), the client's material copied into `site/assets/`.
     Libraries are in `{{PROJECT}}/tools/node_modules` (GSAP, Lenis, three.js, ogl); copy what you use into
     `site/js/vendor/`.
   - Before coding a motion, write its timed steps from the lead's frames: what moves, when, how far, how fast.
   - It plays on its own and reads without being touched; interaction is an offer with a touch version.
   - **Generated media, kept small: each piece costs the user credits.** First read `{{PROJECT}}/docs/FACTS.md`
     "Image prompts" and `{{PROJECT}}/content/generated/`: use what is there or coming before asking for more. If your
     brief says "you propose it", propose one or two images (for the hero or a section), grown from your translation;
     any other variant whose lead relies on photography the client lacks may propose one. A clip only as the round's
     one scroll film, and only when the business suits one (something built, grown or transformed from start to
     finish, shown in one continuous camera move as the visitor scrolls), made from one of the images.
     Never a series (one per product, per state, per section): one piece stands for the set in a draft, and the full set waits until the client picks a variant.
     Each proposal names which other variants could use it. Build on a working stand-in from the client's material
     and write a short storyboard: each piece with its ready prompt, where it goes and how it hands over, with a rough
     mock-up as `{{VARIANT}}/ref/proposal-<n>.jpg`. Never generate it yourself. Files the user makes land in
     `{{PROJECT}}/content/generated/`; anyone may use them.
   - Skills: `impeccable` or `frontend-design` for polish. Not skills that hand out directions or design images
     (taste-skill, imagegen, image-to-code, brandkit).
6. **Compare frame against frame.**
   `node {{PROJECT}}/tools/hero-frames.cjs <your hero url> <your lead or level site> --motion --out {{VARIANT}}/ref`.
   At each moment, is yours as full, deep and alive as theirs? List every place yours is simpler (fewer layers, flatter
   material, less light or depth, coarser timing, a missing step, a load-in that just fades, a photo in a box where
   the lead had something built), fix them and compare again until a stranger couldn't tell which row is the award
   winner by its finish. No console errors; it works at phone width.

**Report** (under 170 words): the hero URL; your claim line; the customer line; the `translation.md`, `hero-*.jpg`,
`motion-*.jpg` and `-nophotos` paths; the minutes it took; what you found simpler and fixed; the leads you dropped;
the generated media you propose (required if "you propose it": storyboard, prompts, mock-up paths).

## Rest phase (about 90 minutes; up to 3 hours at flagship scale)
Use the time. If you finish early, spend the rest where yours is weakest beside your lead.
The approved hero stays as it is, apart from the user's changes. The user won't review the rest, so **your lead is
the standard**: every section and page meets it, in its language.

1. **Plan (10 minutes).** Go back to `translation.md`. List what the customer needs on the way to the contact and set
   each against the lead section that carries it; the lead's order and rhythm lead, the client's needs fill them.
   Each section keeps its lead section's layout, staging, motion and hand-over. A need the lead has no section for
   gets a helper (one per kind, claimed: `V{{N}} rest | helpers: <section>: <url>`), redrawn in the lead's language.
   The usual blocks (a row of product cards, an accordion, a price list, a logo grid) only where the lead has one; a
   full list belongs on an inner page.
2. **Build (65 minutes).** Section by section from the translation, at the lead's craft and motion level, the
   client's material and words in place of the lead's. Inner pages follow the lead's inner page. Scrolling alone shows
   everything (an explorable world: see `rules.md`); where the lead offers something to do (drag, hover, tap, scrub), yours does too, working by touch.
   The plumbing (basket to WhatsApp, catalogue, product page, quote form) is code and data in
   `{{PROJECT}}/variants/_shared/plumbing`; `{{KIT}}/starter/*.html` only demos its `data-*` hooks. Copy the parts your
   site type needs into your own markup, never the demo's pages or CSS. Every control is built in the site's design.
3. **Compare whole against whole.** `contact-sheet.cjs <your home> <lead home> <your inner page> <lead inner page>
   --moving --out {{VARIANT}}/ref/rest` and your pages again with `--phone --out {{VARIANT}}/ref/rest-phone`;
   `layout-probe.cjs <your home> <lead home>`. Fix every point where yours is flatter, emptier or simpler than the
   lead's at the same place, any section that reads like a template or a different site, a photo in a box where the
   lead built something, or anything hidden until the visitor acts (unless your
   lead is an explorable world: then open every object and compare each opened view with the lead's). Then
   `check-pages.cjs <each page> --phone --header <header height> --out {{VARIANT}}/ref` and fix what looks wrong.

**Report** (under 180 words): the URL, the pages, your claim lines, each section with the lead section it came from
(and any helper), the `all.jpg` path, the minutes it took, anything `[client to confirm]`.

## Working rules
- Your own headless browser only (`find-refs`, `hero-frames`, `contact-sheet`, `layout-probe`, `check-pages`), never
  the Playwright or chrome-devtools MCP tools. The preview runs at {{PREVIEW}}/variants/{{nn-name}}/site/; don't start
  another server.
- Stay in `{{VARIANT}}`; the only shared file you write is `references/claims.md`. No git, plans, gates or extra
  reports. Bash heredocs with quotes can fail on Windows: write scripts to files.
