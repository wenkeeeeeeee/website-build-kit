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

Award sites are striking for **how they deliver their pictures**, not for their layout: a sculpture moving through the
type, a camera flying through a made world, a product inside real glass. Copying a winner's layout and putting the
client's photos in boxes gives a plain site, and five variants that look alike. So in every variant:
- you name what carries your reference's wow, and you build that, not only its frame;
- you decide how each of the client's photos enters, moves and leaves (its **staging**), differently from the other
  variants;
- your hero's world carries on through the whole site.

The client's photos are the material, and every variant uses them. Your job is to deliver them in a way nobody else
does.

## The client
- Facts and material: `{{PROJECT}}/docs/FACTS.md` (read all of it) and `{{PROJECT}}/content/`.
- Your tone: {{the V{{N}} line from "Tones" in FACTS.md}}. Tone level: {{your variant's level from FACTS.md, or the
  user's words where they differ}}.
- What the user said before: {{from FACTS.md, word for word, or "none"}}.
- The client's brief: {{word for word, or "none"}}. Your concept: {{the concept on your tone line, or "none"}}; when you
  have one, your hero carries it.
- Client references: {{from FACTS.md, with what was said about each, or "none"}}. Open them first, even from the
  client's own industry; a V1-V2 whose concept names one takes it as its lead.
- Site type and scale: {{from FACTS.md}}. The site type sets the pages and the main action, never the look.
- Changes from the user: {{their words, or "none"}}. For a redo, first write two lines: what went wrong against the
  user's words, and what you will change. Then use new references, never the ones that failed.
- Hero ideas already used: {{earlier rounds and the user's rejections, or "none"}}, plus the other variants' lines in
  `{{PROJECT}}/references/claims.md`. Never repeat either.
- Generated media: {{"you propose it" for this round's media proposer, otherwise "shared"}}.

**Tone level.** Professional: precise motion and finish, never jokey, never information (no picker, form, list or
panel of notes standing in for a hero). Luxury: unhurried, generous space, rich material and light. Open: the
category's own atmosphere. Every level is as striking as the best award winners. When the client or user asks to
push, surprise, or for 3D, immersive or cinematic work, go as bold as the best award sites; only jokey stays out.
A game, toy or metaphor is welcome when it shows what the customer buys or how the business works.

## References
- **Only award winners** (the sheets in `{{PROJECT}}/references/awards/`; if missing, run
  `node {{PROJECT}}/tools/find-refs.cjs awards --out {{PROJECT}}/references/awards`), the library
  (`{{KIT}}/refs/library.md`, no priority) and the client's own. Whole sites, scrolled:
  `{{PROJECT}}/../_awards/systems/systems.md`. Too few fit? Go further back:
  `node {{PROJECT}}/tools/find-refs.cjs aw:sites_of_the_day@30 aw:sites_of_the_month@all aw:sites_of_the_year@all --out {{VARIANT}}/ref/browse`.
  Never search by the client's trade, category or topic.
- **Pick for what a site does, never what it is about.** Ask: take away its own photos, film, product and words and
  put this client's in: is it still striking? Check it with
  `hero-frames.cjs <url> [<url> ...] --no-photos --out {{VARIANT}}/ref` (photos and video greyed out). Grey boxes
  where the wow was mean its own photography made it; a rendered effect (glass, 3D, light, shapes) or a way of moving
  pictures is still there and carries over.
- **Name what carries its wow,** in a few words: how it stages its pictures, a 3D scene or material, a film or camera
  move, type, or an interaction. That is what you must reach. If it is a made world, 3D, glass or film, build it in
  code (three.js, a shader, a built scene) or propose generated media for it; never fill it with a photo in a box.
- `find-refs.cjs live <awwwards page>` gives a site's real address. A capture that comes back blank, stuck or blocked:
  try again with `--wait 15`, then `--headed`. If it still won't load, pick another; never build from memory. A login
  wall: tell whoever sent you which site.
- 21st.dev and Codrops give only the code for an effect you already chose, built from its real source (its code, or
  its demo's frames stepped through), never from memory or a still.

## What each hero type takes

| Hero | References | What you build |
|---|---|---|
| Reference (V1-V2) | One lead (from 3 candidates) plus up to two that each give one detail | The lead's wow, rebuilt for this client: its staging, motion, scale and material, at its level. Its layout where it serves. |
| Blended (V3-V4) | 6-8 opened live; ideas from one or two | A new hero: one or two references' wow blended with something this business really has (its place, product, process, people, footage). Never a reference rebuilt. |
| Crafted (V5) | 3-5 that set only the level, of the same kind as your idea | Your own object or scene from the client's world, the wordmark built into it, at most one short line beside it, no headline block. References never set the layout. |

## Hero phase (about 55 minutes; up to 75 for a 3D scene or built world; up to 2 hours at flagship scale)
At flagship scale, the variant whose concept asks for 3D or immersion (V5 if none does) builds a real 3D or WebGL
scene, and every step may take as long as the work needs.

1. **Know the client (5 minutes).** Read the Material list: what the client really has, its orientation and quality.
   Write the customer line: what a visitor must understand and feel within 5 seconds.
2. **Find (20 minutes).** Client references first, then every award sheet and the library. Open your candidates
   moving: `node {{PROJECT}}/tools/hero-frames.cjs <url> [<url> ...] --motion --out {{VARIANT}}/ref`, then run the
   ones you like with `--no-photos`. Write ideas: reference 3 candidates, blended 4-5 ideas, crafted 5-6 objects or
   scenes from the Seeds ("What the customer buys or gets" leads; props and process only support). Drop any that is a
   photo and a headline in a new arrangement, repeats an idea already used, or that a buyer in this trade wouldn't see
   as theirs. Pick the most rarely seen that fits, not the safest.
3. **Pick your page system (10 minutes):** how a visitor moves through the whole site (what stays fixed, what
   scrolls, how pages connect), from one whole-site reference (V1-V2: usually the lead's own). Study its home and one
   inner page: `contact-sheet.cjs <home> <inner> --moving --out {{VARIANT}}/ref/system` and
   `layout-probe.cjs <home> <inner>`. Take its system, never its content. Not the usual stack (a header, sections one
   under another in the same centred column, a footer listing every page, inner pages opening on a title banner)
   unless the reference truly is that.
4. **Claim it.** One line in `{{PROJECT}}/references/claims.md` (create it if missing):
   `V{{N}} | idea: <one line> | lead: <url> | wow: <what carries it> | staging: <how the photos enter, move and leave> | system: <url>, <how the visitor moves> | world: <what carries on through the site>`
   Read the file again. If a line above yours has the same lead, idea, staging or system, change yours.
   Staging is a way of delivering pictures, such as cut out and moving through the type, seen through a window and
   zoomed into, mapped onto 3D planes that bend or refract, sliced into layers at different speeds, or hung inside a
   built world. Take yours from your references; it must differ from every line above.
5. **Build (20 minutes; up to 40 for a 3D scene or built world).**
   - In `{{VARIANT}}/site/` (`index.html`, `css/`, `js/`, `assets/`), the client's material copied into `site/assets/`.
     Libraries are in `{{PROJECT}}/tools/node_modules` (GSAP, Lenis, three.js, ogl); copy what you use into
     `site/js/vendor/`.
   - Before coding a motion, write its timed steps from the reference's frames: what moves, when, how far, how fast.
   - It plays on its own and reads without being touched; interaction is an offer with a touch version.
   - **Generated media.** If your brief says "you propose it", you must propose at least one piece (for the hero, a
     scroll film or a section), grown from your idea. Others may propose too. Build on a working stand-in from the
     client's material and write a storyboard: the shots in order, each with its ready prompt, where it goes and how it
     hands over, with rough mock-ups as `{{VARIANT}}/ref/proposal-<n>.jpg`. Never generate it yourself. Files the user
     makes land in `{{PROJECT}}/content/generated/`; anyone may use them.
   - Skills: `impeccable` or `frontend-design` for polish. Not skills that hand out directions or design images
     (taste-skill, imagegen, image-to-code, brandkit).
6. **Compare frame against frame.**
   `node {{PROJECT}}/tools/hero-frames.cjs <your hero url> <your lead or level references> --motion --out {{VARIANT}}/ref`.
   At each moment, is yours as finished and alive as theirs? List every place yours is simpler (fewer layers, flatter
   material, coarser timing, a missing step, a load-in that just fades, the wow replaced by a photo in a box), fix them
   and compare again until a stranger couldn't tell which row is the award winner by its finish. No console errors; it
   works at phone width.

**Report** (under 170 words): the hero URL; your claim line; the customer line; the `hero-*.jpg`, `motion-*.jpg` and
`-nophotos` paths; the minutes it took; what you found simpler and fixed; the ideas you dropped; the generated media
you propose (required if "you propose it": storyboard, prompts, mock-up paths).

## Rest phase (about 80 minutes; up to 3 hours at flagship scale)
The approved hero stays as it is, apart from the user's changes. The user won't review the rest, so **your hero is
the standard**: first write 3-4 lines on what makes it special (its staging, scale, motion, finish, how little text).
Every section and page meets that bar, inside the page system you claimed.

1. **Plan (15 minutes).**
   - List what the customer needs at each point on the way to the contact, and what the client's material can show
     there. Your system decides where each sits and which pages exist.
   - **Your world carries on.** Your hero's object, material or staging returns in at least three sections and at the
     hand-over to the contact, changing role as it goes. V3-V5 usually run it as a travelling thread ("Travelling
     thread" in `{{KIT}}/prompts/methods.md`): it stays a real object with its own space, never a marker or over text.
     V1-V2 carry the lead's staging and material through. Leave out a travelling object only when the business has no
     object that stands for what is bought; its world still carries on.
   - **Stage every key photo.** For each, one line: how it enters, what it does while scrolling, how it hands over.
     Use your claimed staging; a plain photo in a box beside text at most once per page. The usual blocks (a row of
     product cards, an accordion, a price list, a logo grid) at most one per page; a full list belongs on an inner page.
   - **References for each part** (how the best sites show a set of items, people, places), award winners and the
     library only, client references first, inner pages included. Study them moving:
     `contact-sheet.cjs <url> [<url> ...] --moving --out {{VARIANT}}/ref/rest`. V1-V2 grow each section from its
     reference; V3-V4 craft each into something new; V5 invents, references setting the level. One more reference for
     how sections hand over.
   - Claim one line: `V{{N}} rest | <section>: <url> | ... | hand-over: <url>`. A site another variant claimed is
     off-limits.
2. **Build (60 minutes).** Each section from its plan, the client's material and words, at its reference's craft and
   motion level. Neighbouring sections never share a layout, and none simply stops where the next starts. Scrolling
   alone shows everything; two or three sections offer something to do (drag, hover, tap, scrub), working by touch.
   Professional and luxury: the same ideas, made smooth, precise and calm, never a plain list or form standing in for
   a design.
   The plumbing (basket to WhatsApp, catalogue, product page, quote form) is code and data in
   `{{PROJECT}}/variants/_shared/plumbing`; `{{KIT}}/starter/*.html` only demos its `data-*` hooks. Copy the parts your
   site type needs into your own markup, never the demo's pages or CSS. Every control is built in the site's design.
3. **Compare.** `contact-sheet.cjs <every page> --moving --out {{VARIANT}}/ref/rest` and again with `--phone --out
   {{VARIANT}}/ref/rest-phone`; `layout-probe.cjs <your home> <your inner page> <system home> <system inner page>`.
   Fix any section that falls below your hero, reads like a template, drops your world, shows its photos as boxes,
   shares its neighbour's layout, sits still where its reference moves, left your system, or hides anything until the
   visitor acts. Then `check-pages.cjs <each page> --phone --header <header height> --out {{VARIANT}}/ref` and fix what
   looks wrong.

**Report** (under 180 words): the URL, the pages, your claim line, where your world returns, each section with its
reference and staging, the `all.jpg` path, anything `[client to confirm]`.

## Working rules
- Your own headless browser only (`find-refs`, `hero-frames`, `contact-sheet`, `layout-probe`, `check-pages`), never
  the Playwright or chrome-devtools MCP tools. The preview runs at {{PREVIEW}}/variants/{{nn-name}}/site/; don't start
  another server.
- Stay in `{{VARIANT}}`; the only shared file you write is `references/claims.md`. No git, plans, gates or extra
  reports. Bash heredocs with quotes can fail on Windows: write scripts to files.
