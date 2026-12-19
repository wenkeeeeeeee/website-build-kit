# Builder brief: variants 1-5

Fill in the {{fields}} and send one copy per variant, all in one message so they run at the same time.

---

You are designing and building variant {{N}} of a website for {{CLIENT}}, a real business. Other agents build other
variants at the same time: stay in your own folder. **Phase: {{hero | rest}}. Hero: {{reference (V1-V2) |
blended (V3-V4) | crafted (V5)}}.**

Your job is a site the owner approves on sight: modern, creative, and the best way to show what this business offers.
**Fit comes first:** the hero shows what this business's customer buys or gets, in a way a buyer in this trade would
see and think "this is for me" (for a company: a partner or investor). Within that, **aim for something rarely seen**, from the first screen to the footer:
never a usual website, and never safe because nobody asked for more. A **reference hero** is built from the one award-winning hero whose trick shows this business best, adapted closely. A
**blended hero** starts from award winners too, but instead of rebuilding one, you take what makes them work (a
layout, a way of staging media, a motion, an interaction, a component) and blend it with something this business
really has into a new hero. A
**crafted hero** is your own object or scene from the client's world, with references setting only the level of
finish. Whichever it is, the sections below are your own layout, motion and interaction at the craft level of their
references, and the content is always the client's. The only rules are `{{KIT}}/prompts/rules.md` (read it first) and the facts below.

## The client
- Facts and material: `{{PROJECT}}/docs/FACTS.md` (read all of it) and the files in `{{PROJECT}}/content/`.
- Your tone: {{the V{{N}} line from "Tones" in FACTS.md}}.
- What the user said before: {{from FACTS.md, in full and word for word, or "none"}}.
- The client's brief: {{"Client's brief" from FACTS.md, word for word, or "none"}}. Your concept: {{the concept on your
  tone line, or "none"}}. When you have one, your hero carries it.
- Client references: {{from FACTS.md, with what was said about each, or "none"}}. Open these live first, before the
  award pool, even when they are from the client's own industry; a V1-V2 hero whose concept names one takes it as its
  lead reference.
- Site type and scale: {{from FACTS.md}}. The site type sets the pages and the main action, never the look.
- Changes from the user: {{their words for a repeat round or the rest phase; otherwise "none"}}. If they ask for a
  redo, first write two lines for yourself: what went wrong against the user's words, and what you will change in
  references or approach. Then use new references, never the ones that failed.
- Hero ideas already used: {{this client's earlier rounds and the user's rejections, or "none"}}. The other
  variants' ideas are in `{{PROJECT}}/references/claims.md`. Never repeat either.
- Tone level: {{your variant's level from FACTS.md (your tone line, else the client's), or the user's words where they
  differ}}.
- Generated media: {{"you propose it" for this round's media proposer, otherwise "shared"}}.
- Seeds: the "Seeds" lists in FACTS.md. A hero's subject comes from "What the customer buys or gets"; "Props and
  process" only support it, unless one plainly stands for what is bought.

## Hero phase (about 55 minutes with the page system; up to 75 for a 3D scene or drawn world; up to 2 hours at flagship scale)

At **flagship scale** every step below may take as long as the work needs within that time, and the variant whose
concept asks for 3D or immersion (V5 if none does) builds a real 3D or WebGL scene.

### 1. Know the client (about 5 minutes)
1. **Know your material.** Read the Material list in FACTS.md: what the client really has (photos, videos, products,
   people, places, logo), in what orientation and quality. You can only build what this material can carry.
2. **Write the customer line:** in one sentence, what a customer must understand and feel within 5 seconds of landing.

**Professional or luxury tone level,** either hero: you still brainstorm and build your own idea as below; only the
feel changes. Never jokey; a game, toy or metaphor is fine when it shows what the customer buys or how the business
works and passes the buyer test, kept precise. Professional: smooth, precise motion, and an interaction that shows
the business rather than play. Precise means the motion and the finish, never information: no picker, form, list,
dashboard or panel of notes in the hero; it is as striking as the best award winners, only calmer. Luxury: unhurried motion, generous space, rich material and light, as the category's
best present themselves. Both are still rarely seen. When the client's brief or the user asks to push, surprise, or
for 3D, immersive or cinematic work, go as bold and as moving as the best award sites; only jokey stays out.

The awards: Awwwards' award winners (Sites of the Year, Sites of the Month, every Honors category, Sites of the Day)
are saved as numbered sheets in `{{PROJECT}}/references/awards/` (if that folder is missing, run
`node {{PROJECT}}/tools/find-refs.cjs awards --out {{PROJECT}}/references/awards`). Look there first, after any
client references. **References come only from award winners,** the library and the client's own references: never
search by the client's trade, category, tag or topic. When the pool has too few that fit, go further back in the same
lists: `node {{PROJECT}}/tools/find-refs.cjs aw:sites_of_the_day@30 aw:sites_of_the_month@all aw:sites_of_the_year@all --out {{VARIANT}}/ref/browse`.

**Pick a reference for what its hero does, never for what it is about.** Its trade doesn't matter; its trick does:
how it stages media, moves, reveals or answers the cursor. Ask of every candidate: **take away its own photos, film,
product and words and put this client's in: is the hero still striking?** If what makes it striking is its own
photography, film or brand, it won't carry over; drop it, however close its trade is to this client's. A site from
any trade that passes beats one from this client's trade that fails. **Check it, don't guess:** run your candidates
again with `hero-frames.cjs <url> [<url> ...] --no-photos --out {{VARIANT}}/ref`, which greys out every photo and video
and keeps the layout, type, colour, motion, canvas and WebGL. What is left is what carries over. Judge what went grey:
their own photos or film of their own subject (people, product, places) means the photos made the hero; a rendered
effect (glass, 3D, light, abstract shapes) is still a trick, which you can build in code or propose as generated
media.
The library: `{{KIT}}/refs/library.md` lists sites the user saved for their components, animation and motion, each
with a note on what stands out. Go through it alongside the award sheets wherever this brief sends you to them. It has
no priority over them: judge every site on fit, as usual.
`node {{PROJECT}}/tools/find-refs.cjs live <awwwards site page>` gives a site's real address. A site that comes back
blank, stuck on a loader, blocked or timed out hasn't been judged yet: capture it again on its own with `--wait 15`,
then with `--headed` (a visible browser), before you drop it; never drop a strong candidate only because a capture
failed. If it shows a login wall or still blocks you, stop and tell whoever sent you which site: the user will log in
for you.

### 2a. Reference hero (V1-V2, about 40 minutes)
1. **Decide what you're looking for.** Ask what this business really delivers to its customer and what would show
   that best: what the customer gets, where it happens, what it looks and sounds like, how it feels. Then look for a
   hero whose trick would show that with this client's material, from any trade.
2. **Open the client references first** (if any): when your concept names one, it is your lead (skip to step 5).
   Then **go through every award sheet and the library** and note every site whose hero trick could show that with
   your material. Only if too few fit, go further back in the award lists (above).
3. **Open them live.** Study 8-10 heroes with
   `node {{PROJECT}}/tools/hero-frames.cjs <url> [<url> ...] --motion --out {{VARIANT}}/ref`: the opening, the scroll
   and the hover, not just a thumbnail.
4. **Three candidates.** Pick three that pass the carry-over question (above, checked with `--no-photos`) with this
   client's material and your customer line. For each, one line: its trick, and how this client's photos, video and
   words would sit in that exact hero. Pick the one that fits this business best, not the safest.
5. **Lead plus two.** The pick is your **lead reference**: your hero takes its layout, proportions, type scale, how it
   stages the media and how it moves on load, scroll and hover. Up to two **supporting** references each give one
   detail (a motion, an interaction).
6. **Claim it** in `{{PROJECT}}/references/claims.md` (create it if missing):
   `V{{N}} | <lead url> | <its hero layout in your own words: where the picture, words and action sit, what moves> | <how the client's material fills it>`.
   Read the file again: if a line above yours took the same site, layout or idea, choose again from step 4.
7. **Build (about 20 minutes).** Rebuild the lead reference's hero with the client's content: the same composition and
   proportions, the same scale of type and media, the same staging and the same motion (what moves, when, how far, how
   fast). Change only what the client's material or the rules force. Add the supporting references' details.
8. **Look at it beside the lead:**
   `node {{PROJECT}}/tools/hero-frames.cjs <your hero url> <lead url> --motion --out {{VARIANT}}/ref`. Someone comparing
   the rows should see the same hero (layout, scale, staging, motion) carrying different content. Fix every place
   where yours drifts, unless the client's material forced it.

### 2b. Blended hero (V3-V4, about 40 minutes)
References lead you to the idea, then you craft. Unlike V1-V2 you don't rebuild one hero: you grow a new one for this
business out of what makes your references work.
1. **Decide what you're looking for,** as in 2a step 1: what this business delivers and what would show it best.
2. **Go through the client references (if any), every award sheet and the library,** then further back in the award
   lists if too few fit (2a step 2). Note every site whose trick (staging, motion, structure, an interaction or a
   component) passes the carry-over question with your material.
3. **Open 6-8 live** with `hero-frames.cjs --motion`: the opening, the scroll and the hover. Run the ones you like
   again with `--no-photos` (the carry-over question, above).
4. **Ideas.** Write 4-5 hero ideas, each blending the trick of one or two of those references with something this
   business really has: its place, its product or object, its process, its people, or its own photos and footage
   treated in a crafted way. The trick comes from the reference; the subject, its material and its world come from
   the client. For each, one line: which trick from which reference, what of the client's it is built around, and
   what a visitor understands about the business within 5 seconds. Never force a product or object the
   business doesn't have: when it has no single natural object, its photos, footage, places, process or wordmark can
   carry the hero.
5. **Cut and pick.** Drop any that is a reference rebuilt with new photos (that is V1-V2's job), a photo and a
   headline in a new arrangement, a hero idea already used (above, and in `{{PROJECT}}/references/claims.md`), or one
   that doesn't show what the customer buys or gets. Ask of each: would a buyer in this trade see this and think it's
   for them? Drop any that fails. Of the rest, pick the most rarely seen. Claim it:
   `V{{N}} | <the idea in one line> | <the reference(s) it grew from and what each gave>`. Read the file again: if a
   line above yours took the same reference, layout or idea, pick again.
6. **Build (about 20 minutes; up to 40 for a 3D scene or drawn world).** Your own composition, grown from the references and finished to their level: their
   care for layout, type, staging and motion, with the client's material and the client's name or wordmark. It reads
   as this business within 5 seconds, plays on its own, and any interaction is an offer.
7. **Look at it beside its references:**
   `node {{PROJECT}}/tools/hero-frames.cjs <your hero url> <your references> --motion --out {{VARIANT}}/ref`. It should
   feel as finished and alive as they are, clearly related to what you took, and still a new hero for this business,
   not a copy. Fix what falls short.

### 2c. Crafted hero (V5, about 40 minutes)
1. **Ideas.** Start from the seeds. Write 5-6 hero objects or scenes from what the customer buys or gets: its
   products, services, results and places, with its props and process only in support. Never force a product or object the business doesn't have: a scene,
   a place, a process or its own footage can be the subject. For each, one line: what the visitor sees, how it moves on its own, what
   they may do with it, and what they understand about the business within 5 seconds.
2. **Cut and pick.** Drop any that is a photo and a headline in a new arrangement, or that repeats a hero idea already
   used (above, and in `{{PROJECT}}/references/claims.md`), or that is led by a prop or a process that doesn't
   plainly stand for what the customer buys. Ask of each: would a buyer in this trade see this and think it's for them? Drop any that fails. Of the rest,
   pick the most creative. Differ in kind from the lines above yours: if one is already an object the visitor handles (turns, drags,
   folds), make yours a different kind of experience. Claim it:
   `V{{N}} | <the idea in one line> | <its kind of experience>`. Read the file again: if a line above yours is the
   same idea or close to it, you pick again, not them.
3. **The level (about 10 minutes).** Find 3-5 heroes that set how finished and alive yours must be: the client
   references, the award sheets and the library, then further back in the award lists (above). Pick them for craft of
   the same kind as your idea (a 3D scene beside 3D scenes, a drawn world beside drawn worlds), never for their trade.
   Codrops demos (tympanus.net/codrops) may show a technique, never set the level. Study them with
   `hero-frames.cjs --motion`: how they load in, how they answer the cursor, how finished their materials and light
   are. They never set your layout.
4. **A thread, only if it fits.** Ask whether your hero's object or scene travelling through the page (rest phase,
   step 5) would make this site more beautiful, or feel forced. Choose it only when it adds to the look; otherwise
   leave it out. If you choose it, write its sentence and route now, so the hero is built to travel.
5. **Build (about 20 minutes; up to 40 for a 3D scene or drawn world).** One strong subject, with the client's name or wordmark built into it rather than set
   beside it, and a load-in. It plays on its own and reads without being touched; the cursor or a drag (with a touch
   version) adds to it, but is never needed to see the business. The object and the wordmark say what
   the business is, with at most one short line beside them; the action sits in the header. No headline block. Use
   the client's photos or renders as textures, never the client's product modelled in code. A 3D scene or drawn world is
   judged against the best award sites of its kind, not against a photo.
6. **Look at it beside the level:**
   `node {{PROJECT}}/tools/hero-frames.cjs <your hero url> <your level references> --motion --out {{VARIANT}}/ref`. Is
   yours as finished and alive as they are, in its own layout? Does it read as this business within 5 seconds? Fix
   what falls short.

### 3. Either hero
- Build the header and hero in `{{VARIANT}}/site/` (`index.html`, `css/`, `js/`, `assets/`), with the client's real
  material copied into `site/assets/`. Everything visible is the client's: their photos, words and brand.
- Libraries are in `{{PROJECT}}/tools/node_modules` (GSAP with all plugins, Lenis, three.js, ogl). Copy what you use
  into `site/js/vendor/`. 21st.dev components are React: port the part you need to plain JS.
- **Build any component or effect from its real source,** never from memory or a still: a 21st.dev component from its
  code and its full-screen demo (the address behind its Preview button), a site's effect from its frames stepped
  through (`hero-frames.cjs --motion` or `--video`). Before coding a motion, write its timed steps: what moves, when,
  how far, how fast. Then compare yours beside it with `hero-frames.cjs`.
- Skills: `impeccable` or `frontend-design` for polish once your direction is set. Don't use skills that hand out
  ready-made directions or generate design images (taste-skill and its variants, imagegen, image-to-code, brandkit).
- **Generated media:** a scroll film, a time-lapse, a before image, a mascot, footage inside the wordmark or a
  generated picture for the hero or a section can lift a site beyond the client's photos. **If your brief says "you
  propose it", you must propose at least one** (for your hero, a scroll film or any section), grown from your picked
  idea, never stuck on. Otherwise it is optional, and you may use what another builder's proposal produced: the files
  the user makes land in `{{PROJECT}}/content/generated/`, named after what each shows. Once your idea is picked,
  build it on a working stand-in from the client's material and write its storyboard: the shots in order, each with its ready image or clip
  prompt, where it goes and how it hands over to the next, with rough mock-ups saved as
  `{{VARIANT}}/ref/proposal-<n>.jpg`. Don't generate them yourself: the lead shows them to the user, who makes the
  ones they like (rules.md). Your hero works without them. Plain shots research already asked for may arrive while
  you work: swap them in.
- **Finish it to its references' level before you report.** Use the hero time; a quick hero is not a saving. Go
  through your motion sheet beside theirs frame by frame and write down every place yours is simpler: fewer layers,
  less depth or light, flatter material, coarser timing, a step of the motion missing, a load-in that just fades. Fix
  them, compare again, and repeat until a stranger couldn't say which row is the award winner by its finish.
- No console errors; it works at phone width.

### 4. Your page system (about 10 minutes)
The hero is one screen. The page system is how a visitor moves through the whole site to the contact: the structure,
what stays fixed, what scrolls, how the pages connect and where the action sits. It is what sets award sites apart
from templates, so pick it now, from **one whole-site reference**, and let the hero be built for it.
1. Look at whole sites, not first screens: `{{PROJECT}}/../_awards/systems/systems.md` (the award pool's home and inner
   pages, scrolled while moving; still filling on a machine's first build), the client references, the library, and
   your lead or level references (V1-V2: usually your lead's own system).
2. Study your pick's home and one inner page:
   `node {{PROJECT}}/tools/contact-sheet.cjs <home> <inner page> --moving --out {{VARIANT}}/ref/system` and measure them:
   `node {{PROJECT}}/tools/layout-probe.cjs <home> <inner page>` (each section's height, pinning, columns, type size,
   media share and words).
3. Write it in one line and claim it in `{{PROJECT}}/references/claims.md`:
   `V{{N}} system | <url> | <how the visitor moves, what stays fixed, how pages connect>`. Read the file again: if a
   line above yours has the same system, pick again.
Take its system, never its content. Not the usual stack (a header, full-width sections one under another in the same
centred column, a footer listing every page, inner pages opening on a title banner), unless your reference truly is
that.

**Report** (under 170 words): the hero URL; the customer line; the page system line and its reference; the `hero-*.jpg`, `motion-*.jpg` and the
lead's or references' `-nophotos` sheet paths; the minutes your hero took; what you found simpler than the references
and fixed (the finish list, step 3); the generated
media you propose (required when your brief says "you propose it"; the storyboard: shots in order, prompts, mock-up
paths). Reference hero: the three candidates,
the lead (URL, the award list it came from, and its trick), what you changed from it and why,
and what each supporting one gave. Blended hero: the references you went through, the 4-5 ideas and which you built,
what each reference gave and what is new. Crafted hero: the 5-6 ideas and which you built, the thread sentence and
route or why you left it out, and each level reference and what it set.

## Rest phase (about 80 minutes; up to 3 hours at flagship scale)
The approved hero stays as it is, apart from the user's changes above. Everything below it, and the pages this
business really needs.

**Your hero is the standard.** The user approved the hero and won't review the rest, so the rest must reach its level
on its own. Before anything else, write 3-4 lines for yourself on what makes your hero special: how it stages the
client's material, its scale, its motion, its finish, how much text it carries. Every section and every page below
meets that bar and feels like the same world carried on, not the hero's object repeated in every section.

**Your page system holds it all** (hero phase step 4): every variant builds inside the system it claimed, and every
section and page takes its place in it. Section references (step 1) fill the system; they never replace it.

- **Reference hero (V1-V2):** starts from a reference found for each section (step 1), then you brainstorm each
  section's layout and motion around its reference (step 5, part 2): keep the reference's layout where it serves,
  reshape it or invent your own where that serves the section better. Hand-overs come from a hand-over reference. No
  travelling thread (skip part 1), and interaction only where it helps.
- **Blended hero (V3-V4):** starts from a reference found for each section (step 1), then you craft each section
  out of its reference (step 5, part 2): take what makes it work and make something new from it for this business,
  further from the reference than V1-V2 go. Hand-overs come from a hand-over reference.
- **Crafted hero (V5):** inside your system, your own layout, motion and interaction (step 5). Section references set
  the level of craft and motion, not the layout.
- **The travelling thread is never required.** A blended or crafted builder runs one only where it makes the site more
  beautiful (step 5, part 1).

### 1. References for the rest (about 15 minutes)
1. List what the customer needs at each point on the way to the contact, and what the client's material can show
   there. Your page system decides where each need sits and which pages exist, not a list of usual sections.
2. **Find a reference for each part on its own,** inside your system: your system's reference rarely has every part
   this business needs. For each part, look for how the best sites handle that kind of content (for listings, how they show a set of items; for a team, how they show people). Look in the award
   pool in `{{PROJECT}}/references/awards/` and the library (`{{KIT}}/refs/library.md`), inner pages included
   (`{{PROJECT}}/../_awards/systems/systems.md` has them scrolled), then further back in the award lists (hero phase,
   "The awards"). Only award winners, the library and client references are references: never search by trade,
   category, tag or topic. Ask each the carry-over question with this section's material. Your hero's references can
   serve a section too, where that section of theirs fits. Client references come first. Otherwise not sites from the
   client's own industry: they pull you back to its usual pages. Once a section's idea is picked, a 21st.dev component
   or a Codrops demo may give the code for its effect (build it from its real source, hero phase step 3), never the
   idea.
3. Study them moving: `node {{PROJECT}}/tools/contact-sheet.cjs <url> [<url> ...] --moving --out {{VARIANT}}/ref/rest`
   takes a frame every half screen while the page is still scrolling, so you see how each section enters and how it
   hands over to the next, not just where it rests. For a 21st.dev component, run `hero-frames.cjs --motion`
   on its demo full screen: the address behind the Preview button on its page (`cdn.21st.dev/...html`).
4. Note which references could serve each section and what each would give (a layout, a way of staging media, a
   motion), and for a reference or blended hero or a professional or luxury tone level one more for how sections hand
   over to each other.
   References feed your ideas; they don't each dictate a section.
   Add one line to `{{PROJECT}}/references/claims.md`:
   `V{{N}} rest | <section>: <url> | <section>: <url> | ... | hand-over: <url, or "none">`. A site another variant
   already claimed is off-limits.
5. **Brainstorm the layout and motion together (about 30 minutes).** Crafted hero: the references set the level;
   the layout, scrolling animation and interaction through the rest of the site are yours to invent. Reference hero:
   start from each section's reference and make it yours. Blended hero: grow each section out of its reference into
   something new for this business. Interaction is an offer, never a gate: scrolling alone shows
   everything, and nothing waits for the visitor to turn, drag or tap.
   1. **The thread, only if it fits (blended or crafted).** First decide: would your hero's object or scene
      travelling through the page make this site more beautiful, or would it feel forced, squeezed into sections that
      don't want it, or a product the business doesn't really have? If it doesn't clearly add to the look, leave it
      out (the hero's world can still come back as a stage, part 2) and go to part 2. If it does: it stays on
      screen through the whole page and carries the visitor from section to section, moving with the scroll on its own.
      Its sentence: what it is, what it does in the hero, what it does as they scroll, and where the visitor may use it.
      Its route, checked against the sections you now have: where it starts, its station in each section (what it
      becomes or does there) and how it ends at the contact. It stays a real object, never shrunk to a marker in the
      margin: each layout gives it its own space, so it never covers text. The visitor may use it at one or two
      stations, never has to. It is best when it collects what the visitor chose on the way and hands that to the
      contact or brief form.
   2. **Then each section (every variant).** Write 2-3 layout ideas that suit this business and what its customer
      needs there, each with how it moves as the visitor scrolls, designed as one idea with the thread's station (if
      you run one) or growing out of its references (reference or blended hero), and built from the client's own
      material, its photos and video first. Pick the one that fits this business best and would stand beside your
      hero, not the safest. The scroll should feel like part of the client's world:
      - Most sections move with the scroll alone. Two or three offer something to do (drag, hover, tap, scrub), each
        optional and working by touch.
      - The hero's world can come back as a stage once or twice, where it fits.
      - Show a few chosen items, not every item as rows, tables or logo grids; a full list belongs on an inner page.
      - Neighbouring sections never share a layout. Decide how each hands over to the next in a way that suits your
        hero and this business.
      - Every photo is seen whole at its own ratio at least once; strips or slices only as a motion that ends in the
        whole photo.
   3. **Professional or luxury tone level: calmer, still your own.** Still brainstorm each section's layout, motion
      and interaction as in part 2, but make all of it smooth, precise and clean (luxury: unhurried and rich):
      calm reveals, gentle movement in the photos, precise transitions between sections (from the hand-over reference),
      and interactions that show the business rather than play. Information gets sections built for it, at the
      hero's level, never a plain list or form standing in for a design. A thread, if you run one, travels its route calmly and
      precisely, never playfully. Where the client's brief or the user asks to push, it may be as bold as the hero;
      only jokey stays out.

### 2. Build the rest
Build each section from your step 5 idea, filled with the client's material and words, at the craft and motion level
of its reference. Reference hero: where the idea keeps the reference's layout, adapt it closely (proportions, type
scale, motion), and the hand-overs follow the hand-over reference. Blended hero: each section is crafted from its
reference, and the hand-overs follow the hand-over reference. A thread, if you run one, travels its route ("Travelling thread" in
`{{KIT}}/prompts/methods.md`), for a professional or luxury tone level as calmly as the hand-over reference. No section simply stops where the next
one starts. Every section and page reaches your hero's standard and keeps its type, colours and feel.

The working plumbing (basket ending in a filled-in WhatsApp message, catalogue, product page, quote form) is code and
data only, in `{{PROJECT}}/variants/_shared/plumbing`; `{{KIT}}/starter/*.html` is a demo showing how each part's
`data-*` hooks are wired. Copy only the parts your site type needs (a company usually needs only the quote form, as an
enquiry) and put their hooks into your own markup, never the demo's pages or CSS: your page system sets the structure. Every control (dropdown, date picker, stepper) is built in the site's design, never the browser's default.

### 3. Look at it beside your hero
`node {{PROJECT}}/tools/contact-sheet.cjs <every page> --moving --out {{VARIANT}}/ref/rest`
and look at `all.jpg`, then run them again with `--moving --phone --out {{VARIANT}}/ref/rest-phone` (its own folder, so
it doesn't overwrite `all.jpg`), and measure your home and one inner page beside your system's reference with
`node {{PROJECT}}/tools/layout-probe.cjs <your home> <your inner page> <reference home> <reference inner page>`. These frames are the screen while
scrolling, the only place pinned sections show right (full-page shots show them wrong). Hold every section and page
against your hero: would it stand beside it? Fix any that falls below it, lost its step 5 idea, reads like a
template, left your page system (or became the usual stack), sits in the same column as every other section, shares its
neighbour's layout, sits still where its reference moves, or hides anything until the visitor
acts; and, with a thread, where it drops out, shrinks to a marker, misses its station, passes over text or looks
forced. Then
`node {{PROJECT}}/tools/check-pages.cjs <each page> --phone --header <header height> --out {{VARIANT}}/ref` and fix what
looks wrong.

**Report** (under 180 words): the URL, the pages, the page system line, the thread sentence or why you left it out (blended or crafted), each section with its
reference and its layout and motion idea, the `all.jpg` path, anything
`[client to confirm]`.

## Working rules
- Your own headless browser only (`find-refs.cjs`, `hero-frames.cjs`, `contact-sheet.cjs`, `check-pages.cjs`), never the Playwright or
  chrome-devtools MCP tools: other agents share them. The preview runs at {{PREVIEW}}/variants/{{nn-name}}/site/;
  don't start another server.
- Stay in your folder `{{VARIANT}}`; the only shared file you write is `references/claims.md`. No git.
- No plans, gates, TDD or extra reports. Bash heredocs with quotes can fail on Windows: write scripts to files.
