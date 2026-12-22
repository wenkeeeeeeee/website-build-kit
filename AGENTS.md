# Website build kit

A short method, tools and a working shop starter for building client websites with AI agents (Claude, Codex, others).
These rules override any skill that says it must be used, including a superpowers session-start hook if installed.

**First time here?** If this session was opened in the kit folder itself and the user asks to set up, install or get
started (or just says hello with nothing else to do), follow `skills/setup/SKILL.md`: it checks and installs
everything, installs the kit in Claude Code and makes a work folder. Don't build sites inside the kit folder.

## Where things are
- `skills/build/SKILL.md`: the run order, from lead to live site.
- `prompts/research.md`: facts, the client's brief and references, site type, scale, material and tones (about 10
  minutes).
- `prompts/brief.md`: the builder brief for all five variants. V1-V4 each adapt one award-winning lead site whole
  (client references first, then award winners only, never searched by trade or topic): its hero, page system,
  sections, motion and finish, as if that studio made a site for this client, never a mix of sites or a piece of one.
  V1-V2 adapt closely; V3-V4 keep the lead's craft and system and rebuild its central object or scene from the
  client's world. V5 brainstorms its own object or scene from the client's world, one level site setting only the
  finish. A helper site only fills a kind of section the lead lacks, redrawn in its language. Each builder writes a
  translation sheet (each lead section and what it becomes) before building, and compares whole site against whole
  site. Every variant claims its lead and direction, so no two share a lead and no two directions read alike; the
  lead checks the leads side by side, and research spreads the five tones across different directions. Interaction is always optional. The aim is fit first (the hero shows what the customer
  buys), then something rarely seen. Research sets a tone level from the category (professional, luxury or open; the
  user's and client's words override it, per variant when the client's concepts differ): professional stays precise
  and luxury unhurried, both never jokey, and every variant gets full effort by default. Concepts the client proposes each
  get a variant. Games, toys and metaphors only when they show the business. At least one variant each round
  proposes generated media once its idea is picked, as a storyboard (the user makes it); the others may share it. Drafts share one small budget (at most 4 images, each
  useful to several variants, never a series per product, and 1 clip only when the business suits a scroll film). Flagship scale (3D, immersive, cinematic) gives more
  time.
- `skills/showcase/SKILL.md` and `prompts/showcase/`: **Showcase** (formerly WV, and "wv" still starts it), a
  separate flow. It builds four crafted show-off sites made to stop a scroll, for a real business or for a made-up
  brand in a new business line every round (`world.md` invents the brand, `brief.md` builds it, `social.md` holds what
  wins on Instagram and what filming needs). The user's own settings (market, image tools, credit) live in
  `WebsiteProjects/_showcase/settings.md`. The usual flow above is unchanged.
- `skills/setup/SKILL.md`: first-time setup of a computer (tools, sign-ins, installing the kit, a work folder).
- `prompts/setup.md`: tools, logins, preview server and award pool, run at the start of both flows.
- `prompts/rules.md`: the few musts every variant follows.
- `refs/library.md`: sites the user saved for their components, animation and motion. Builders read it alongside
  the award sheets, with no priority. Add a site with a link and a short note on what stands out.
- `prompts/office/colour.md`: an optional palette move (mood pair plus accent); each builder decides whether it fits.
- `prompts/methods.md`: technical lookup (layout, media, bugs, publishing, sourcing).
- `starter/`: working plumbing (basket with WhatsApp/marketplace checkout, catalogue, product page, quote form,
  stores). Only its `js/` and `data/` go into a project; its pages are a demo of the `data-*` hooks, never a skeleton.
- `tools/web/`: preview server, `find-refs.cjs` (browse Awwwards and 21st.dev), `hero-frames.cjs` (a hero beside its
  reference, moving), `layout-probe.cjs` (a page's layout in numbers), `check-pages.cjs`, export, film, scroll and 3D helpers, cut-outs (`npm install` in it once).
- `.claude/skills/`: polish, accessibility and debugging skills.

## Which rule wins
1. The user's own words (`LEAD.md`, messages in the thread).
2. `prompts/rules.md`.
3. Everything else.

## Writing kit rules
- Keep the kit short. Design comes from each builder's own references, never from the kit: no design examples, layout
  advice, font lists or style rules. The one exception is `refs/library.md`, the user's own saved sites, which
  builders weigh like any other reference.
- A new lesson fixes the rule it belongs to and deletes any rule it contradicts.

## Don't use these skills for website builds
- `unlazy`, and the superpowers planning, TDD, verification, code-review, worktree and brainstorming skills.
- Skills that hand out ready-made design directions or generate design images: `taste-skill` and its variants,
  `imagegen-frontend-web`, `imagegen-frontend-mobile`, `image-to-code`, `brandkit`.

## Use when they help
- `impeccable`, `frontend-design`: polish once a direction is set.
- `dispatching-parallel-agents` for the variants, `systematic-debugging` for a real bug.
