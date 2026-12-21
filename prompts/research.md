# Research: facts, material, tones (about 10 minutes)

Collect what the builders need and nothing more. No references, no ideas, no plans for the variants: the builders
find those themselves. Never invent anything: unknowns are `[client to confirm]`.

## 1. The facts (`docs/FACTS.md`)
Open every link in the lead and search past them (Google and Google Images with the name and town, Instagram, TikTok,
Maps, marketplaces, reviews; "Sourcing" in `methods.md` has the tricks). Write, short:
- What they sell or do, where, for whom, in what languages.
- Products, services or packages with their real prices.
- Proof: real reviews, clients, numbers, awards, press, with where each came from.
- How people buy or book: WhatsApp number, phone, booking link, marketplace, address, hours.
- Brand: logo file, the brand's own colours and fonts if it has them, names or claims to avoid.
- What the user said before about this client: every message, in full and word for word (from `LEAD.md`, earlier
  rounds' notes and the thread), each with which variant it was about, and what was rejected and why. Never shorten
  or paraphrase it: a trimmed quote can turn "more professional" into "playful". Or "none".
- **Client's brief:** anything the client itself asked for (a brief, a deck, concepts, messages in the chat, sites it
  named as references, words like "push", "surprise us", "3D", "cinematic"), word for word, with where it came from.
  Or "none".
- **Client references:** every site, video or image the lead's References field or the client named, with what was
  said about each. Or "none".
- **Site type**, with one line why (it sets the pages and the main action, never the look):
  - **Shop:** many products with prices. Catalogue, product pages, basket to WhatsApp or the marketplace.
  - **Booking:** people come in person (restaurants, cafes, clinics, salons, hotels, venues). Booking or finding a
    branch is one tap away.
  - **Services:** expertise or project work (contractors, consultants, emcees, B2B suppliers). The work, the process,
    proof, then one clear enquiry or quote form.
  - **Brand:** premium or heritage goods the client wants told as a story; the shop comes after the story.
  - **Company:** a group, holding company or institution that sells no product on the site. Main action: an enquiry
    or "partner with us". The pages it really has, such as about and leadership, portfolio or businesses,
    governance, sustainability or Shariah, reports and news, careers, contact.
- **Scale:** `standard`, or `flagship` when the client or user asks for 3D, immersive or cinematic work, or calls the
  site a flagship.

## 2. The material (`content/`)
Download every usable photo and video (yt-dlp for reels). Prepare the best of it: crop clean, upscale only while sharp, cut-outs where the edge is clean (`tools/cutout.py`), short clips cut from long ones (`tools/film.py`).
Then list it in `docs/FACTS.md` under **Material**: each file with its path, size, orientation (portrait or landscape)
and what it shows, and one honest line on what the material is good for and what it lacks.

Then rate it for a hero, at the top of **Material**: `Hero material: strong | thin | mixed | unusable`, with one line why.
Strong: at least one sharp, well-lit photo or clip that shows what the customer buys at full screen. Thin: only small,
dark, cluttered or phone-quality shots of it. Mixed: usable, but shot in different light, backgrounds and styles, so
it doesn't read as one set. Unusable: none at all. If it is thin, mixed or unusable, write up to 4 ready image prompts
under **Image prompts**, as **one art-directed set**: the same light, background, palette and lens in every prompt,
written once at the top and repeated in each. They show what the customer buys or gets as it really is (the client's
own product, place or result, never invented people), in use or in its setting where that helps, each with where it
would go. Pick the ones most variants can use: what the customer buys at its best, in its setting, and one telling
moment of the work; never one per product. Films and concepts stay each builder's storyboard. The lead sends the set
to the user at the start; the
builders start on stand-ins and swap the images in when they arrive.

## 3. The tones
First the **tone level**, from the category, written as `Tone level: professional | luxury | open` with one line why:
- **professional** for businesses people trust with money, health or safety, or buy from as a company: property,
  auctions, law, finance, insurance, health and clinics, B2B, contractors, engineering, logistics, schools.
- **luxury** for premium goods and homes: perfume, jewellery, watches, fashion houses, premium property and hotels.
- **open** for everything else (food, cafes, events, retail, entertainment, creative work): the category's own
  atmosphere leads, playful where the business is fun.
The user's and the client's words always win over it, in either direction. When they ask for different feels or
propose concepts at different levels (an institutional one, a luxury one, an ambitious one), each variant takes the
level of its own feel or concept; otherwise every variant takes the client's level.

Most businesses can honestly be shown in more than one tone. Work out which tones this business's customers would
believe, from what it sells, its price level, who buys and how it already presents itself. Never pick one that would
misrepresent it. Write up to five different tones, each in 3-5 words of this business's own character (not a generic
label), and give one to each of variants 1-5. A tone is how the site feels (its mood, material, light, pace), never
a job the page does: "guided routine", "steps made plain" or "results you track" are jobs, and they belong to the site
type and the sections, not the tone. **Spread them:** the five point to different directions within the level
(calm to lively, light to dark, a different type voice), never five shades of one mood, and at least one is the
client's own everyday voice as it shows on its pages and posts. If fewer tones honestly fit, variants may share a
tone; the user's notes in the lead always win. When the client proposed concepts, give each concept at least one variant (V1-V2 for a concept
with a model site it names, V3-V5 for one that asks for invention, 3D or immersion) and write the concept on its line.
Each tone stays inside its variant's level: a professional variant never gets a playful tone. Add no don'ts of your
own.

## 4. The seeds
Under **Seeds** in `docs/FACTS.md`, list concrete things from the client's world that a builder could start an idea
from, in two lists, one line each, never ideas or designs:
- **What the customer buys or gets** (4-6): its products, services, the result the customer ends up with, the places
  they experience it. Only these can lead a hero.
- **Props and process** (3-5): tools, materials, rituals, how the work gets done. They support a hero or a section,
  never lead it, unless one plainly stands for what is bought (a key for a home).

Add them to `docs/FACTS.md`:
```
## Tones
Tone level: <professional | luxury | open>: <why, one line>
V1: <tone, 3-5 words> (<level, if not the client's>) <concept, if the client proposed one>
V2: <tone, 3-5 words>
V3: <tone, 3-5 words>
V4: <tone, 3-5 words>
V5: <tone, 3-5 words>
```
