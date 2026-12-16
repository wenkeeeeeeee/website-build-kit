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

## 2. The material (`content/`)
Download every usable photo and video (yt-dlp for reels). Prepare the best of it: crop clean (never grade, tint or change exposure), upscale only
while sharp, cut-outs where the edge is clean (`tools/cutout.py`), short clips cut from long ones (`tools/film.py`).
Then list it in `docs/FACTS.md` under **Material**: each file with its path, size, orientation (portrait or landscape)
and what it shows, and one honest line on what the material is good for and what it lacks.

Then rate it for a hero, at the top of **Material**: `Hero material: strong | thin | unusable`, with one line why.
Strong: at least one sharp, well-lit photo or clip that shows what the customer buys at full screen. Thin: only small,
dark, cluttered or phone-quality shots of it. Unusable: none at all. If it is thin or unusable, write 2-4 ready image
prompts under **Image prompts** for what is missing: what the customer buys or gets, shown as it really is (the
client's own product, place or result, never invented people), each with where it would go. The lead sends them to the
user before any hero is built.

## 3. The tones
First the **tone level**, from the category, written as `Tone level: professional | luxury | open` with one line why:
- **professional** for businesses people trust with money, health or safety, or buy from as a company: property,
  auctions, law, finance, insurance, health and clinics, B2B, contractors, engineering, logistics, schools.
- **luxury** for premium goods and homes: perfume, jewellery, watches, fashion houses, premium property and hotels.
- **open** for everything else (food, cafes, events, retail, entertainment, creative work): the category's own
  atmosphere leads, playful where the business is fun.
The user's words in the lead always win over it, in either direction.

Most businesses can honestly be shown in more than one tone. Work out which tones this business's customers would
believe, from what it sells, its price level, who buys and how it already presents itself. Never pick one that would
misrepresent it. Write up to five different tones, each in 3-5 words of this business's own character (not a generic
label), and give one to each of variants 1-5. If fewer tones honestly fit, variants may share a tone; the user's notes
in the lead always win. Every tone stays inside the tone level: a professional business gets five professional tones,
never a playful one. Add no don'ts of your own.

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
V1: <tone, 3-5 words>
V2: <tone, 3-5 words>
V3: <tone, 3-5 words>
V4: <tone, 3-5 words>
V5: <tone, 3-5 words>
```
