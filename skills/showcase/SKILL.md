---
name: showcase
description: Showcase sites. Build four crafted show-off websites, the kind that stop a scroll on Instagram, for a real business (from its name and links) or for a made-up brand in a new business line (portfolio and social content). Use when the user asks for showcase sites or types /website-build-kit:showcase. For practical multi-page client sites with five variants, use the usual build skill.
argument-hint: "[Client: <name> Links: <links> Notes: <optional>] or [business line or notes, optional]"
---

# Showcase: four sites made to impress

The lead is: $ARGUMENTS. If that is empty, the lead is in the user's message.

Showcase sites look extraordinary: bold heroes, motion and interaction, one long home page, made so they would stop a
scroll on social media. The usual flow (`skills/build`) is unchanged; showcase differs in these ways:
- 4 variants, all crafted heroes (no reference heroes).
- Bolder heroes, motion and interaction than a practical client site, and one long home page.
- Two modes, from the lead:
  - **Real business:** the lead names a business with links (or a business the user owns or builds for). Its real
    facts, material and contact details lead, and nothing is invented (`KIT/prompts/rules.md`).
  - **Invented brand:** no business named. You invent a brand (name, logo, offer) in a new business line every round,
    plainly fictional to anyone who checks. Good for a portfolio and for social posts.
  If the lead names no business and doesn't ask for an invented brand (for example it is empty), don't choose for
  the user: after the settings (step 0), ask in one short message whether this round is for a real business (its
  name, links and any notes) or an invented brand (a business line in mind, or "you choose"), and wait.

KIT = `${CLAUDE_PLUGIN_ROOT}`, or the KIT path you were given (read-only during a round). Read `KIT/prompts/rules.md`,
then `KIT/prompts/showcase/social.md`. You are the lead: you set up the business, send the builders, review, publish.
Builders design.

**Showcase files on this machine** live in `WebsiteProjects/_showcase/` (if only `WebsiteProjects/_wv/` exists, that
is the older name: use it). It holds `settings.md` (the user's own settings) and `rounds.md` (the log of rounds).

0. **Settings.** Read `settings.md`. If it is missing, ask the user these in one short message, with the default in
   brackets, then write their answers to `settings.md` under the same headings ("use defaults" takes every default):
   - **Credit:** a name or handle for the footer of invented-brand sites, e.g. "Concept by @name" [none].
   - **Market:** the country or city invented brands are usually set in, their currency and the sites' language(s)
     [anywhere that suits the business line, its local currency, English].
   - **Business lines:** any to favour or avoid for invented brands [none].
   - **Image tools:** what the user can make pictures with: none, a free tool (e.g. Gemini) or a paid generator
     (name it) [a free tool]. A paid generator only ever runs after the user approves each use and its cost.
   - **Invented-brand repos:** public or private on GitHub [public].
   Settings apply to every round. The user's words in the lead win over them. Every word a round adds, on the sites
   and in any reel or post made from them (cards, labels, captions), is in the Market language(s) only: no labels in
   a second language unless the user asks.

1. **Get ready.** Make the project folder and work only inside it: real business `WebsiteProjects/<client name>`,
   invented brand `WebsiteProjects/showcase-<nn>` (`nn` = the next round number in `rounds.md`; create the log if it
   is missing, with the columns below; the brand is invented later and only goes in the repo name). Save the lead word for word to `docs/LEAD.md`. Then run
   `KIT/prompts/setup.md` (tools, logins, preview server, award pool).

2. **The business.**
   - **Real business (about 10 minutes):** run `KIT/prompts/research.md` with four tones (V1-V4). Copy `KIT/starter`
     into `variants/_shared/starter` with the client's data (`data/`), for builders that need its basket or quote
     form. Then brief the user in a few lines: what the business is, its best material, the four tones.
   - **Invented brand (about 15 minutes):** run `KIT/prompts/showcase/world.md`. It picks the business line, invents
     the brand and prepares the pictures, and writes `docs/FACTS.md`. Then brief the user in a few lines: the
     business line and why it films well, the brand name and logo (as an image), the offer, the four tones, and the
     picture plan.
   Wait for "go" unless the user said to run the round through; then carry on and include the brief in your next
   update.

3. **Heroes.** Send all four builders in one message, each with `KIT/prompts/showcase/brief.md`, `Business: real` or
   `Business: invented` (keep only that business's paragraph in the brief), its own tone from FACTS.md, `Phase: hero`, and under "Hero ideas already used" the earlier
   showcase rounds' heroes from `rounds.md` (and for a real business, this client's earlier rounds and what the user
   rejected). Folders `variants/01-<name>` to `04-<name>`. Before any paid generation, ask the user.
   If a builder says a site blocked it or asked for a login, tell the user which site and wait: the user logs in for
   you in the browser, then you browse that site for the builder and pass on what it needs.

4. **Review the heroes.** For each: its hero and motion sheets, the idea in one line, the local link, and any
   generated images it proposes (each mock-up as an image, with its ready prompt). Hold each against `social.md`:
   send one back if its first two seconds would not stop a scroll, if it reads as a usual website, or if two variants
   feel alike. For a real business, also hold it against the user's words in FACTS.md, and say so beside any hero
   that goes against them. Then show the user and wait for "go", changes or a redo, unless they said to run the round
   through: then you approve them yourself and say so in your update.

5. **Build the rest:** the approved briefs again with `Phase: rest` and any changes. When the user supplies
   generated images, pass them to the builder that asked.

6. **Review, then check.** Look at each variant's `--moving` sheets (desktop and phone) yourself. Send a builder back,
   naming the section, if one reads like a template, shares its neighbour's layout, lists every item as rows or logo
   grids, or lost the thread. Check `social.md`'s filming needs: every section has a moment that reads in a
   two-second clip, hovers and clicks give a big visible result, and the intro replays on every reload. Then
   `node tools/check-pages.cjs <every page> --phone --out check`, look at the shots and fix anything broken
   (sideways scroll, overlaps, dead links, default browser controls).

7. **Publish.** A hub page linking the four variants, then a GitHub repo and Vercel project ("Publishing" in
   `KIT/prompts/methods.md`). Leave out docs, content, tools and `ref/`. Check every page opens.
   - **Real business:** a **private** repo, `<client>-showcase`. Send the user the live links, the local link and
     what to confirm with the client (every `[client to confirm]`).
   - **Invented brand:** `showcase-<nn>-<brand>`, public or private as `settings.md` says. Every page says in its
     footer that this is a concept site for a fictional brand, with the credit from `settings.md` if there is one.
     Send the user the live links and the local link.
   - **Kept local:** if the user wants it kept local (or has no GitHub or Vercel login), make only the hub page and
     send the local links; the footer note still applies.
   Add the round to `rounds.md`: date, real or invented, business line, brand or client, each variant's hero idea,
   live links (or "local"). A new log uses `| # | Date | Real or invented | Business line | Brand or client | Heroes (V1-V4) | Live | Notes |`;
   an older log keeps its own columns.

After that the user sends tweaks in this thread: pass each to the builder brief of that variant (`Phase: rest`, the
user's words in "Changes"), or fix small things yourself.

Keep updates short. No gates, long plans, TDD, reports or worktrees.
