# Rules

The few things every variant must get right. Everything else (layout, type, colour, medium, motion) comes from the
builder's references and ideas, adapted to the client.

1. **Invent nothing.** No prices, reviews, claims, names or numbers the client hasn't published. Unknowns show as
   `[client to confirm]`.
2. **It sells.** Within seconds a visitor knows what the business is (a hero's subject and wordmark can say it, with
   one short line: no headline block needed) and has one clear action that fits its site type in FACTS.md (WhatsApp,
   book, buy, call, a quote, or for a company an enquiry or "partner with us"), in reach on a phone, in the header if
   nowhere else. Every link, number and button works.
3. **The client's real material leads, staged freely.** Their own photos, videos, products, people and places, in
   every variant. Stage them any way that serves the idea: cut out (`cutout.py`), masked, seen through a window,
   sliced, layered, scrubbed, mapped onto 3D, given one shared treatment so mixed photos read as one set. Never change
   the product itself, never wash media out (haze, fog or a grey tint over it), and never model the client's product
   in code; glass, light, scenes and worlds around its photos are fine. Anything added (3D, a built world, stock,
   shaders, illustration, generated media) is as finished as the best award sites of its kind, or left out.
4. **Works on a phone.** No sideways scroll, nothing broken, overlapping or hidden under the header. Tap targets at
   least 40px.

## Also
- **Fit, then rarely seen.** The hero shows what the customer buys or gets (for a company: what it is, what it holds,
  what it stands for), so a buyer in this trade sees it as meant for them; a prop or process leads only when it
  plainly stands for what is bought. Never force a product or object the business doesn't have. Within that,
  something rarely seen in every section. Never a usual website.
- **One lead site, adapted whole.** V1-V4 each adapt one award-winning site from top to bottom: its hero, page
  system, sections, motion, depth, light and finish, with the client's subject, photos and words in place of its own.
  Never a mix of several sites, never only a piece or the outline of one. A helper site only for a kind of section
  the lead lacks, redrawn in the lead's language. A layout copied with the client's photos in boxes, where the lead
  built something, is sent back.
- **No two variants alike.** Each claims its lead and its direction (ground, type voice, energy, how it shows
  pictures) in `references/claims.md`. No two share a lead, and no two directions read the same at a glance.
- **References come only from award winners** (Sites of the Year, Month and Day, Awwwards Honors), the library
  (`refs/library.md`, no priority) and the client's or user's own, which come first, even from the client's
  industry. Never searched by trade or topic; picked for what they do, checked with `hero-frames.cjs --no-photos`. A
  capture that fails is retried; one that never loads is replaced, never built from memory. 21st.dev and Codrops only
  give the code for an effect already chosen. Never take a site's images, logo, words or code.
- **Heroes:** V1-V2 adapt their lead closely; V3-V4 keep their lead's craft and system and rebuild its central
  object or scene from something the business really has; V5 crafts its own object or scene, one level site setting
  only the finish. In showcase, every hero is built the V5 way and every variant runs a travelling thread.
- **Never the usual stack** (a header, sections in the same centred column, a footer listing every page, inner pages
  opening on a title banner) unless the lead truly is that.
- **Tone level:** set by research from the category (professional, luxury or open), per variant where the client's
  concepts differ; the user's and client's words win. Professional is precise, luxury unhurried and rich, both never
  jokey and never information standing in for a design, both at the award winners' level. Every variant gets full
  effort by default, for every kind of business, without waiting to be asked: whatever its style, it is as deep,
  crafted and finished as its lead.
- **Motion:** smooth both ways on scroll, never blocking the page. Interaction is an offer: scrolling alone shows
  everything, except in an explorable world.
- **Explorable world, when the lead is one** (a place the visitor looks round instead of scrolling: a room, a table, a
  street, a desk). The place is this business's own, one the customer already knows how to use, made by one hand down
  to the smallest object. The first screen says what the business is and holds the main action before anything is
  opened. Whatever can be opened looks it and carries a plain label; each opens at its own address, by keyboard and
  touch too, and a small menu lists them all. What is offered really works. A phone gets its own version of the place,
  not a shrunken one.
- **Concepts the client proposed** each get at least one variant (research maps them).
- **Generated media needs the user.** Builders never generate images or video. Every round at least one builder (the
  lead names it) proposes some for its hero or a section, as a storyboard of ready prompts on a working stand-in; the
  others may too. When the material is thin or mixed, research writes one art-directed set of prompts at the start.
  **Drafts have one small budget, shared by all five variants: at most 4 images and 1 clip in all**, research's set
  included. Each image must be useful to several variants (what the customer buys at its best, its setting, one
  telling moment of the work), never a series per product, per variant or per section. The clip only when the
  business suits a scroll film: something built, grown or transformed from start to finish that one continuous camera
  move can show as the visitor scrolls (a building rising from bare ground, a crop going from field to pack);
  otherwise no clip. Sets per product and more clips wait until the client has picked a variant.
  The user makes them in a free tool (Gemini, Flow); files go to `content/generated/` and any variant may use them. A
  paid generator (Higgsfield) runs only with the user's approval. Generated media is labelled "Illustration" and never
  passed off as the client's work, product, people or place.
- **Colour, optional:** `prompts/office/colour.md` is a palette move each builder may use when the client's brand fits.
- **Sound and live touches, optional.** Sound only where the business is about sound or atmosphere, off until turned
  on, free-licence audio. Live touches (open now, the date, moon phase, Hijri month) are real, worked out in the
  browser.
