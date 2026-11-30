# Showcase: inventing the brand (about 15 minutes)

There is no client: you invent one. It must read as a real, desirable business at first glance, and be plainly
fictional to anyone who checks. The user's settings are in `settings.md` in `WebsiteProjects/_showcase/` (or the
older `_wv/`): market, business lines to favour or avoid, image tools, credit.

## 1. The business line
- Read `rounds.md` (next to `settings.md`). Never repeat a business line from an earlier round.
- Look across every kind of business, from anywhere in the world, not only the audience's own market: e-commerce,
  products, renovation, portfolios, corporate, technology, medical, hospitality, events and more. Choose the one whose
  site would be the most striking to film (`social.md`: strong subjects, materials, light, objects people want to look
  at), because the aim is attention and reach. Rotate the kind of business between rounds. Favour or avoid the
  business lines `settings.md` names. The user's notes win.
- One line on why it films well, and what the visitor would want from such a site.

## 2. The brand
- **Name:** short, easy to say, fits the line and the place. Search it (Google, Instagram, the .com and the local country domain)
  and pick another if a real business already uses it or anything close.
- **Logo:** a wordmark or mark built in code (`assets/logo.svg`), simple enough to work tiny and huge, and nobody
  else's.
- **The offer:** what it sells or does, three to six products, services or packages, with prices in the local
  currency that fit the market. One place (a real city, no street address), in the settings' market unless the
  business line suits another place better. The site's words are in the settings' language(s).
- **Information:** opening line, story, process, a few numbers, as plausible as a real business's. No real people:
  never put a name on a photo of a real person, and no reviews or quotes signed by a person; a team shows as roles.
  No phone numbers or emails that could reach someone: actions open the site's own form, booking or basket.
- **Footer note on every page:** a concept site for a fictional brand, with the settings' credit if there is one.

## 3. The pictures (`content/`)
No client material, so plan it as a set with one grade and one light, chosen for the brand:
- free photos with a licence that allows this use: `python tools/stock.py search "<words>"`, then
  `python tools/stock.py get "<File:title>" --name <short-name>` (Wikimedia Commons; it saves to `content/raw/` and writes
  the credit to `content/SOURCES.md`). Search plain nouns and place names. CC BY and CC BY-SA need one short credit
  line in the footer. Unsplash and Pexels block scripted downloads: use them only if the user downloads the files;
- objects and scenes built in code (3D, shaders), only where they look as good as a good photo;
- generated images only through the user: write 1-3 ready prompts for the image tool in `settings.md` for the
  pictures stock can't give, and use them only if the user generates them. A paid generator runs only after the user
  approves each use and its cost. With no image tool, plan around stock and code.
Never show another brand's logo or a readable real name in a picture.

## 4. FACTS.md
Write `docs/FACTS.md` like a client's: the business line and why, the brand (name, logo path, colours if decided,
voice), the offer with prices, the information, the material list (path, size, orientation, what it shows, one honest
line on what it lacks), "What the user said before" (word for word, or "none"), and:
- **Tones:** four different tones this business could honestly have, each in 3-5 words of its own character, one per
  variant. Never "corporate", "professional" or "calm" unless the user asked.
- **Seeds:** 8-10 concrete things from this business's world (materials, tools, signature products, places,
  rituals) to start hero ideas from. Things, one line each.
