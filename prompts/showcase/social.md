# Showcase: what wins on social, and what filming needs

## What wins on Instagram
From a study of website showcase reels (late 2026). Concept showcases from small accounts reached hundreds of
thousands to millions of plays; practical business-site posts got almost nothing.
- **One hero object that changes as you scroll**, carrying the whole story: a crane becoming a truck becoming a ship,
  a tower becoming a floor becoming a room.
- **A fly-in:** the camera dives into a seat, a floor, a room or a product and lands somewhere photoreal. The two
  biggest reels both had one.
- **A picker that reads from across the room:** a spinning floor number, a seat map, a flavour swipe that recolours
  the whole page.
- **Dark, glowing pages with one strong accent** look best filmed in a dim room; a light page works only with a
  glowing centrepiece.
- **Cursor effects visible from a metre away** (particles scattering, images distorting), and image reveals
  (dither or halftone resolving into a photo, particles assembling).
- **"Boring" businesses made spectacular** (logistics, ticketing, property) did best; luxury products next.
- **Few words:** one giant brand word, no paragraphs. The story plays in 15-25 seconds of scrolling, 4-6 scenes.
- **What flops:** bright stock-photo pages split into many labelled sections, prices and contact numbers up front,
  "DM us" selling.

## What filming needs
The reel records each site in a desktop browser window (1440×810) as it loads, scrolls, hovers and clicks, then
plays it on a desk monitor and in close-ups inside a 9:16 frame.
- **The load-in replays on every reload:** no "seen once" flags, no cookie banner, pop-up or chat bubble. The intro
  is a show of its own, a few seconds long, never a bare spinner.
- **Every hover and click shows its result at once** (within a frame or two) and holds it while the cursor stays.
  Sets of items (products, services, colours) each have their own visible hover state, so the reel can hover them in
  turn.
- **Scroll motion is tied to the scroll** (scrubbed), and runs smoothly both ways; nothing pops in late or waits on a
  timer once the visitor has scrolled past.
- **Smooth while recording:** one WebGL canvas at most per screen, device pixel ratio capped at 2, no full-screen
  film grain or noise overlays, nothing that drops frames on an ordinary laptop graphics card.
- **Readable on a phone screen:** the reel shows the page small. Key words and numbers are big; small print is fine
  only where nobody needs to read it.
- **Nothing borrowed:** no other brand's logo and no real person's name on screen. An invented brand shows no
  reachable phone number or email either; a real business shows its own name, logo and contact details.
