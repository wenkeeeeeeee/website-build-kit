# Rules

The few things every variant must get right. Everything else (layout, type, colour, medium, motion) comes from the
builder's references and ideas, adapted to the client.

1. **Invent nothing.** No prices, reviews, claims, names or numbers the client hasn't published. Unknowns show as
   `[client to confirm]`.
2. **It sells.** Within seconds a visitor knows what the business is (a blended or crafted hero's subject and wordmark can say it,
   with one short line: no headline block needed) and has one clear action that fits its site type in FACTS.md
   (WhatsApp, book, buy, call, a quote, or for a company an enquiry or "partner with us") that stays in reach on a
   phone, in the header if nowhere else. Every link, number and button works.
3. **The client's real material leads.** Their own photos, videos, products, people and places, shown as delivered:
   cropped clean and sharp, cut out only where the edge is clean, never graded, tinted, dimmed or changed in exposure.
   Never model the client's product in code: its photos show it. Anything added (a 3D scene, a drawn world, stock,
   shaders, illustration, generated media) must be as finished as the best award sites of its kind, or leave it out.
4. **Works on a phone.** No sideways scroll, nothing broken, overlapping or hidden under the header. Tap targets at
   least 40px.

## Also
- **Fit, then aim:** first, the hero shows what the customer buys or gets (for a company: what it is, what it holds
  and what it stands for), in a way a buyer, partner or investor in this trade would see as meant for them; a prop or process leads only when it plainly stands for what the customer buys (a key for a home, a
  crew pass for an events crew). Within that, something rarely seen, in
  every variant and every section, through its layout and motion. Never a usual website. Below the hero, every section and page reaches the approved hero's standard.
- **Motion:** creative, smooth and interactive. It runs smoothly both ways on scroll and never blocks the page.
- **Tone level:** research sets it from the category (professional, luxury or open), per variant where the client's
  concepts differ; the user's and client's words override it either way. Professional stays precise, luxury unhurried
  and rich, both never jokey, in the hero and below it, and still rarely seen. Precise means calm, exact motion and
  finish, never information: no picker, form, list or panel of notes standing in for a hero; both reach the award
  winners' level. When the client or user asks to push,
  surprise, or for 3D, immersive or cinematic work, there is no limit on how much moves or how bold it is; only jokey
  stays out. A game, toy, metaphor or something the visitor does is welcome in any tone when it shows what the customer buys or how the business works and passes the buyer test; at professional or luxury it stays precise, never jokey.
- **References the client or user named come first,** for the hero and the sections, even from the client's own
  industry: builders open them live before the award pool. Concepts the client proposed each get at least one variant
  (research maps them to slots).
- **Heroes (usual build):** V1 and V2 each build theirs from the one reference that fits this business best (a different one each),
  adapted closely: its layout, proportions, type scale, staging and motion carry over. V3 and V4 blend: they go
  through references the same way, then craft a new hero for this business from what makes those references work,
  never a rebuild of one. V5 builds its own object or scene from the client's world; its references set only the
  level of finish. Never force a product or object the business doesn't have. In showcase, every hero is built the
  V5 way. The user's saved sites (`refs/library.md`) are read alongside the award sheets, with no priority.
- **References come only from award winners** (Sites of the Year, Month and Day, Awwwards Honors), the library and
  the client's or user's own; never searched by the client's trade, category, tag or topic. Each is picked for what
  its hero does, not what it is about: with its own photos, film, product and words swapped for this client's, it must
  still be striking, checked with `hero-frames.cjs --no-photos`, not guessed. A capture that fails is retried
  (`--wait`, `--headed`) before a candidate is dropped. 21st.dev and Codrops only give the code for an effect already
  chosen. Every hero is finished to its references' level before it is reported.
- **Page system:** every variant takes how a visitor moves through the whole site (the structure, what stays fixed,
  what scrolls, how pages connect) from one whole-site reference, its system and never its content, and claims it so
  no two variants share one. Never the usual stack (a header, full-width sections one under another in the same
  centred column, a footer listing every page, inner pages opening on a title banner) unless the reference truly is it.
- **Below the hero,** inside that system, every variant brainstorms its own layout and motion (the rest phase of its
  brief), from references found for each part on its own (award winners and the library only). V1-V2 grow
  each section out of its reference, with no travelling thread; V3-V4 craft each section out of its reference into
  something new; V5 invents its own, with references setting the level of craft and motion. V3-V5 run a travelling
  thread only when it makes the site more beautiful, never forced (in showcase, every variant has a thread). Interaction is always an offer: scrolling alone shows everything. Never take a reference site's images, logo, words or code; 21st.dev components are shared to be used, so port their
  code. Build every component or effect from its real source (its code, or its frames stepped through), never from
  memory or a still.
- **Colour, optional (any variant):** `prompts/office/colour.md` is a palette move (a mood pair of one colour family
  plus one strong accent from the other side of the wheel). Read it and decide for yourself: use it when the client's
  products, brand or design fit it well, and skip it otherwise. Nobody assigns it.
- **Generated media needs the user.** Don't generate images or video yourself. When research rates the material thin
  or unusable, the lead sends the user its prompts for plain shots of what the customer buys; nobody waits for them.
  Every round at least one builder (the lead names it) proposes generated media (a scroll film, a time-lapse, a
  before image, a mascot, footage inside the wordmark, a generated picture) for its hero or a section; the others may too,
  and any variant may use what the user made (`content/generated/`). Only once its idea is picked: it builds a working stand-in from the
  client's material and writes a storyboard (the shots in order, each with its image or clip prompt, where it goes
  and how it hands over to the next); the user
  makes the ones they like in a free tool (for example Gemini or Flow) and the builder swaps them in. A paid generator
  (for example Higgsfield) costs credits and only runs with the user's approval. Generated media is labelled
  "Illustration" and never passed off as the client's work, product, people or place.
- **Sound and live touches, optional.** Sound only where the business is about sound or atmosphere (a venue, music,
  film): off until the visitor turns it on, with a clear toggle, free-licence audio only. Live touches (open now,
  today's date, moon phase, Hijri month) are real, worked out in the browser, never invented.
