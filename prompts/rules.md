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
- **The wow, not the frame.** Each builder names what carries its reference's wow (how it stages its pictures, a 3D
  scene or material, a film or camera move, type, an interaction) and builds that at the reference's level, in code
  or as generated media. A layout copied with the client's photos in boxes is sent back.
- **No two variants alike.** Each claims its idea, lead reference, staging and page system in
  `references/claims.md`; none shares any of them with another.
- **The hero's world carries on** through the whole site: its object, material or staging returns in at least three
  sections and at the hand-over. The usual blocks (card rows, accordions, price lists, logo grids) at most one per
  page; a plain photo in a box beside text at most once per page.
- **References come only from award winners** (Sites of the Year, Month and Day, Awwwards Honors), the library
  (`refs/library.md`, no priority) and the client's or user's own, which come first, even from the client's
  industry. Never searched by trade or topic; picked for what they do, checked with `hero-frames.cjs --no-photos`. A
  capture that fails is retried; one that never loads is replaced, never built from memory. 21st.dev and Codrops only
  give the code for an effect already chosen. Never take a site's images, logo, words or code.
- **Heroes:** V1-V2 rebuild one lead reference's wow for this client; V3-V4 blend references' wow with something the
  business really has; V5 crafts its own object or scene, references setting only the level. In showcase, every hero
  is built the V5 way and every variant runs a travelling thread.
- **Page system:** every variant takes how a visitor moves through the whole site from one whole-site reference,
  never its content, and never the usual stack (a header, sections in the same centred column, a footer listing every
  page, inner pages opening on a title banner) unless the reference truly is that.
- **Tone level:** set by research from the category (professional, luxury or open), per variant where the client's
  concepts differ; the user's and client's words win. Professional is precise, luxury unhurried and rich, both never
  jokey and never information standing in for a design, both at the award winners' level. When the client or user
  asks to push or for 3D, immersive or cinematic work, there is no limit on boldness; only jokey stays out.
- **Motion:** smooth both ways on scroll, never blocking the page. Interaction is an offer: scrolling alone shows
  everything.
- **Concepts the client proposed** each get at least one variant (research maps them).
- **Generated media needs the user.** Builders never generate images or video. Every round at least one builder (the
  lead names it) proposes some for its hero or a section, as a storyboard of ready prompts on a working stand-in; the
  others may too. When the material is thin or mixed, research writes one art-directed set of prompts at the start.
  The user makes them in a free tool (Gemini, Flow); files go to `content/generated/` and any variant may use them. A
  paid generator (Higgsfield) runs only with the user's approval. Generated media is labelled "Illustration" and never
  passed off as the client's work, product, people or place.
- **Colour, optional:** `prompts/office/colour.md` is a palette move each builder may use when the client's brand fits.
- **Sound and live touches, optional.** Sound only where the business is about sound or atmosphere, off until turned
  on, free-licence audio. Live touches (open now, the date, moon phase, Hijri month) are real, worked out in the
  browser.
