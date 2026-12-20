---
name: build
description: Build a client's website variants end to end (short research, 5 variants: two heroes from the best-fitting references, two blended (crafted from references) and one crafted from the client's world, hero review, full sites, publish to Vercel). Use when the user gives a client name with links or notes and asks to build websites for them, or types /website-build-kit:build.
argument-hint: "Client: <name> Links: <links> References: <optional> Variants: 5 Notes: <optional>"
---

# Build websites for a client

The lead (client, links, references, variants, notes) is: $ARGUMENTS

If that is empty, the lead is in the user's message. Missing variants (or the older "3 + 1 free" or "4") means 5.

KIT = `${CLAUDE_PLUGIN_ROOT}`, or the KIT path you were given (read-only: never edit it). Read `KIT/prompts/rules.md`.
You are the lead: you research, send the builders, show the user their work and publish. Builders design.

1. **Get ready (5 minutes).**
   - Make `WebsiteProjects/<client name>` and work only inside it. Save the lead word for word to `docs/LEAD.md`.
   - Run `KIT/prompts/setup.md` (tools, logins, preview server, award pool). The award pool must be in
     `references/awards` before step 3.
   - **Rework of variants already built:** if the lead points to a repo of existing variants, don't start over.
     Clone it as the project folder (pull if it is already there) and add `docs/`, `content/`, `tools/`, `references/`
     and `ref/` to its `.gitignore`. Research only what is missing (facts from the client's links and the sites' own
     text; the material is in each `site/assets/`). Write each variant's hero idea into
     `references/claims.md` and copy the starter (step 3), then run only the phases the notes ask for. Publishing is
     a commit and push to the same repo.

2. **Research (about 10 minutes):** run `KIT/prompts/research.md`. It writes `docs/FACTS.md` (facts, the client's
   brief and references, site type, scale, material and its hero rating, tone levels, tones, seeds) and prepares
   `content/`. If the client sent a brief, a deck or concepts, make sure they are in FACTS.md word for word.
   **If the hero material is thin, mixed or unusable,** send the user the art-directed set of image prompts from
   FACTS.md (what each shows and where it goes) and start the builders anyway: they work on stand-ins. When images arrive, put them in `content/`,
   add them to the Material list and pass them to the builders. If you were given a FRONT_DESK thread, also send it a
   message starting `MATERIAL` with the same.

3. **Heroes.** Send every builder in one message, so they run at the same time:
   - All five use `KIT/prompts/brief.md`, each with its own tone from FACTS.md, `Phase: hero`, and under "Hero ideas
     already used" this client's earlier rounds and what the user rejected.
   - V1-V2: `Hero: reference`. V3-V4: `Hero: blended`. V5: `Hero: crafted`. When the client proposed concepts, each
     variant takes the concept on its tone line in FACTS.md (a concept naming a model site goes to V1-V2 with that site
     as its lead reference; one asking for invention, 3D or immersion to V3-V5).
   - At least one builder proposes generated media: give it `Generated media: you propose it`, the others `shared`.
     Pick the variant whose concept asks for film, 3D or a cinematic feel, else V5. More than one is fine.
   - Fill the brief with the user's and client's words, the client references, and FACTS.md's site type, scale and
     the variant's tone level. Never add tone words or don'ts of your own: the brief already carries the aim.
   Folders `variants/01-<name>` to `05-<name>` (short names, changeable later). Before any Higgsfield spend, ask the
   user. While they work, copy the plumbing only, for the rest phase: `KIT/starter/js` and `KIT/starter/data` (with the
   client's data) and `KIT/tools/web/controls.js` into `variants/_shared/plumbing`. Never copy the starter's pages or
   CSS: they are a demo of the hooks, and each variant's page system sets its structure.
   If a builder says a site blocked it or asked for a login, tell the user which site and wait: the user logs in for
   you in the browser, then you browse that site for the builder and pass on what it needs.

4. **Check the heroes, show the user, then wait.** First read every claim line in `references/claims.md`: two
   variants with the same lead, staging or system, or a line with no wow or staging, go back before anything else.
   Then open each `hero-*.jpg` and motion sheet (the hero beside its lead, blended or level references) and hold them
   frame against frame. Send a hero back once, naming the frame and what is wrong, if:
   - it goes against the user's or client's words in FACTS.md (a feel, a rejected idea, a concept it was meant to
     carry, a jokey hero at a professional or luxury level, a quiet one where the client asked to push, a hero led by
     a prop that doesn't stand for what the customer buys);
   - it copies its reference's frame but not its wow: the layout is there and the client's photos sit in boxes where
     the reference had its staging, 3D, glass or film;
   - at the same moment it is clearly less finished than its reference (simpler motion, flatter material, fewer
     layers, a plain fade-in);
   - its first screen reads as a usual website (a photo and a headline, a headline block), or a professional hero is a
     picker, form, list or panel of notes.
   If the second try still misses, show it with the problem named beside it. Show the user, **first** the generated
   media proposed (at least one builder's; send the proposer back if its report has none): who proposed what, each
   mock-up as an image with its ready prompt, and how many images and clips there are to make. Then per variant: the
   `hero-*.jpg` sheet as an image and its motion sheet, the claim line, the reference links and what each gave, and
   the local link. If you were given
   a FRONT_DESK thread, also send it a message starting `HERO REVIEW` with the
   same. **When the user skipped hero review,** still send the proposed media (mock-ups as images, prompts, file
   names) as soon as the heroes are done, in the chat and to FRONT_DESK as a message starting `MEDIA`, then carry on. Then wait for "go", changes or a redo. A redo sends the brief again with the user's words in "Changes": the builder writes what went wrong and what it
   will change, and picks new references. Its report starts with those two lines; pass them on with the new hero.

5. **Build the rest.** Start the preview server again first (`KIT/prompts/setup.md`). Read the claim lines again: if
   two variants share a page system or staging, or one system is the usual stack, send that builder back to hero
   phase steps 3-4 before the rest starts. Send the approved variants'
   briefs again with `Phase: rest` and the user's changes. The user
   doesn't review the rest: the approved hero is its standard. When the user supplies generated images or clips, put them in
   `content/generated/` (named after what each shows), pass them to the builder that asked and tell the others they
   may use them too.

6. **Review, then check.** Look at each variant's `--moving` sheets (desktop and phone, every page) yourself. Send a
   builder back, naming the section or page, if one falls below its approved hero's standard, reads like a template,
   drops the hero's world (it should return in at least three sections and at the hand-over), shows its photos as
   boxes instead of its claimed staging, uses more than one usual block (card rows, accordions, price lists, logo
   grids) on a page, shares its neighbour's layout, or hides anything until the visitor turns, drags or taps; or a
   thread that shrank to a marker or crosses text. Then put the variants side by side:
   `node tools/contact-sheet.cjs <every variant's home> <every variant's one inner page> --moving --out check/body`
   (`all.jpg`: one row per page) and `node tools/layout-probe.cjs <every variant's home>`. Send a builder back if two
   variants share a page system or deliver their photos the same way, or if one is the usual stack (a header,
   sections in the same centred column, a footer listing every page, inner pages opening on a title banner).
   Then
   `node tools/check-pages.cjs <every page> --phone --out check`. Look at the shots and fix anything broken
   (sideways scroll, overlaps, dead links, default browser controls).

7. **Publish.** A hub page linking every variant, then a private GitHub repo and Vercel project with this machine's
   logins ("Publishing" in `KIT/prompts/methods.md`). Don't publish docs, content, tools or `ref/` folders (`export-site.py` leaves them out). Check every
   page opens, then send the user, first, any generated media still to make (who proposed it, each mock-up as an
   image, its prompt and file name), then the live links, the local link, `check/body/all.jpg` (every variant side by side) and
   what to confirm with the client. If you were
   given a FRONT_DESK thread, also send it a message starting `LIVE` with the same.
   If the user wants it kept local (or has no GitHub or Vercel login), make only the hub page and send the local links.

After that the user sends tweaks in this thread: pass each to the builder brief of that variant (`Phase: rest`, the
user's words in "Changes"; for a redo the builder starts with its two lines and new references, as in step 4), or fix
small things yourself.

Keep updates short. No gates, long plans, TDD, reports or worktrees: skip the unlazy skill and the superpowers
planning, TDD, verification and worktree skills.
