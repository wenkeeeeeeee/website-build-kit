# Website starter (plumbing and a demo of its hooks, not a skeleton)

Only `js/` and `data/` (plus `tools/web/controls.js` for styled dropdowns, date pickers and steppers) go into a
project, as `variants/_shared/plumbing`. The HTML pages and `css/site.css` are a working demo: read them to see how
each part's `data-*` hooks are wired, then put those hooks into your own markup. Never start a site from the demo's
pages, layout or CSS: each variant's page system sets its structure. Static HTML/CSS/vanilla JS, no build step. Serve
the demo over HTTP (it fetches JSON), e.g. `python tools/web/serve.py starter 8080`.

**Pages:** `index.html` home · `shop.html` catalogue with category/search/sort filters · `product.html?id=<id>` product page from JSON · `about.html` story · `stores.html` where to buy · `contact.html` contact + wholesale quote form.

**Data (the only place business details live):**
- `data/site.json`: brand, tagline, currency, WhatsApp number (`intl` for links, `display` for text), email, address, hours, marketplace name/URL, socials, quote purposes, basket storage key.
- `data/products.json`: id, name, category, copy, image, sizes with prices (`null` = "[client to confirm price]"), `featured`, optional per-product `marketplaceUrl`.
- `data/stores.json`: retailer groups and their outlets.

**Code:** `js/app.js` loads the data, fills the `data-site`, `data-wa`, `data-marketplace`, `data-social`, `data-email` hooks, renders cards and handles add-to-basket (`data-add-to-cart data-id="..."`; comma-separated ids add a set). `js/pages.js` runs per page (`<body data-page>`). `js/cart/` is the basket and drawer. `css/site.css` styles the demo only (the basket drawer's `cd-*` classes need your own styles). `assets/img/*.svg` are placeholders.

**Checkout:** the basket lives in localStorage. "Send my order on WhatsApp" opens `wa.me/<number>` with the order and subtotal pre-written. The marketplace link opens the product's own `marketplaceUrl` (if it's the only product in the basket) or the store URL, and copies the order list; clear `marketplace.url` to hide it. The quote form builds its own WhatsApp message live.

**Share preview:** each page's `og:` tags point at the placeholder `assets/img/share.png`. Replace it with a 1200x630 image from the hero, with a full `https://` address once the site has its URL.

Keep the `data-*` hooks when redesigning; restyle or rename classes freely. Replace every `[client to confirm]` before launch.
