// Measure how a page is laid out, section by section, so a build can be compared with its reference in numbers.
//
//   node layout-probe.cjs <url> [<url> ...] [--size 1536x700] [--phone]
//
// For each page it scrolls through once like a visitor (so reveals and pins settle), then prints one row per section:
//   screens  its height in screens (pinned sections count their scroll length)
//   pin      pinned or sticky while scrolling, and "side" when it moves sideways (a track wider than the screen)
//   cols     how many columns its content sits in, and the content's width and left edge as % of the screen
//   type     its largest font size in px
//   media    the share of the section covered by images, video and canvas
//   words    how much text it carries
// and a summary line: page height in screens, sections, the header's height, the footer's height and link count.
// Run it on a reference and on your own page, then compare the rows: the numbers make "adapt closely" checkable and
// show when every section is the same centred column.
// It runs its own headless browser, so parallel agents never fight over a shared one.
const path = require('path');

function loadPlaywright() {
  for (const base of [__dirname, process.cwd(), path.join(process.cwd(), 'tools')]) {
    try { return require(require.resolve('playwright', { paths: [base] })); } catch { /* next */ }
  }
  console.error('Playwright not found. Run: npm i -D playwright   (in tools/web or the project)');
  process.exit(1);
}

const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf(name); return i >= 0 ? args.splice(i, 2)[1] : def; };
const flag = (name) => { const i = args.indexOf(name); return i >= 0 ? (args.splice(i, 1), true) : false; };
const phone = flag('--phone');
const [width, height] = phone ? [390, 844] : opt('--size', '1536x700').split('x').map(Number);
const urls = args;
if (!urls.length) { console.error('Usage: node layout-probe.cjs <url> [<url> ...] [--size 1536x700] [--phone]'); process.exit(1); }

function measure() {
  const vw = innerWidth, vh = innerHeight;
  const visible = (el) => { const s = getComputedStyle(el); return s.display !== 'none' && s.visibility !== 'hidden'; };
  // Sections: the page's top-level blocks. Descend through single wrappers (main, smooth-scroll containers) until
  // there are several full-width children.
  let root = document.querySelector('main') || document.body;
  for (let i = 0; i < 6; i++) {
    const kids = [...root.children].filter((k) => visible(k) && k.getBoundingClientRect().height > 40);
    if (kids.length === 1 && kids[0].children.length) root = kids[0]; else break;
  }
  const top = (el) => el.getBoundingClientRect().top + scrollY;
  const blocks = [...root.children].filter((k) => visible(k) && !/^(SCRIPT|STYLE|HEADER|FOOTER|NAV)$/.test(k.tagName)
    && k.getBoundingClientRect().height > 40 && k.getBoundingClientRect().width > vw * 0.5);
  const rows = blocks.map((el) => {
    const r = el.getBoundingClientRect();
    const y0 = top(el), h = r.height;
    const all = [...el.querySelectorAll('*')].filter(visible);
    const pinned = /pin-spacer/.test(el.className) || all.some((d) => /sticky|fixed/.test(getComputedStyle(d).position))
      || /sticky|fixed/.test(getComputedStyle(el).position);
    const side = all.some((d) => d.scrollWidth > vw * 1.4 && d.getBoundingClientRect().width > vw * 1.2);
    // Content boxes: text blocks and media, used for columns, width and offset.
    const content = all.filter((d) => {
      const b = d.getBoundingClientRect();
      if (b.width < 40 || b.height < 12) return false;
      if (/^(IMG|VIDEO|CANVAS|PICTURE|svg)$/i.test(d.tagName)) return true;
      return [...d.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 2);
    });
    let minL = vw, maxR = 0;
    for (const d of content) {
      const b = d.getBoundingClientRect();
      minL = Math.min(minL, Math.max(0, b.left));
      maxR = Math.max(maxR, Math.min(vw, b.right));
    }
    // Columns: distinct left edges shared by at least two content boxes, or a single column.
    const counts = {};
    for (const d of content) { const x = Math.round(d.getBoundingClientRect().left / (vw / 24)); counts[x] = (counts[x] || 0) + 1; }
    const cols = Math.max(1, Object.values(counts).filter((c) => c >= 2).length);
    let type = 0;
    for (const d of all) if ([...d.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) type = Math.max(type, parseFloat(getComputedStyle(d).fontSize));
    let media = 0;
    for (const d of all) {
      const isMedia = /^(IMG|VIDEO|CANVAS)$/.test(d.tagName) || /url\(/.test(getComputedStyle(d).backgroundImage);
      if (!isMedia) continue;
      const b = d.getBoundingClientRect();
      const w = Math.max(0, Math.min(b.right, r.right) - Math.max(b.left, r.left));
      const hh = Math.max(0, Math.min(b.bottom, r.bottom) - Math.max(b.top, r.top));
      media += w * hh;
    }
    const words = (el.innerText || '').split(/\s+/).filter(Boolean).length;
    const head = el.querySelector('h1,h2,h3');
    return {
      name: (head ? head.innerText : el.id || String(el.className).split(' ')[0] || el.tagName).replace(/\s+/g, ' ').slice(0, 28),
      at: Math.round(y0),
      screens: (h / vh).toFixed(1),
      pin: [pinned ? 'pin' : '', side ? 'side' : ''].filter(Boolean).join('+') || '-',
      cols: content.length ? `${cols} | ${Math.round((maxR - minL) / vw * 100)}% from ${Math.round(minL / vw * 100)}%` : '-',
      type: Math.round(type),
      media: `${Math.min(100, Math.round(media / Math.max(1, r.width * h) * 100))}%`,
      words,
    };
  });
  const header = document.querySelector('header');
  const footer = document.querySelector('footer');
  return {
    title: document.title,
    page: (document.documentElement.scrollHeight / vh).toFixed(1),
    header: header ? Math.round(header.getBoundingClientRect().height) : 0,
    footer: footer ? `${Math.round(footer.getBoundingClientRect().height)}px, ${footer.querySelectorAll('a').length} links` : 'none',
    rows,
  };
}

(async () => {
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
  for (const url of urls) {
    const page = await browser.newPage({ viewport: { width, height }, isMobile: phone, hasTouch: phone });
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 }).catch((e) => { if (/net::ERR/.test(e.message)) throw e; });
      await page.waitForTimeout(5000);
      // Scroll through once with the wheel (smooth-scroll libraries ignore scrollTo), then back to the top.
      for (let i = 0; i < 60; i++) {
        const y = await page.evaluate(() => scrollY);
        await page.mouse.wheel(0, height);
        await page.waitForTimeout(150);
        if (await page.evaluate(() => scrollY) === y) break;
      }
      await page.evaluate(() => scrollTo(0, 0));
      await page.waitForTimeout(800);
      const m = await page.evaluate(measure);
      console.log(`\n${url}  (${width}x${height})\n  page ${m.page} screens, ${m.rows.length} sections, header ${m.header}px, footer ${m.footer}`);
      console.log(`  ${'section'.padEnd(28)} ${'screens'.padStart(7)} ${'pin'.padEnd(8)} ${'cols | width from left'.padEnd(24)} ${'type'.padStart(5)} ${'media'.padStart(6)} ${'words'.padStart(6)}`);
      for (const r of m.rows) {
        console.log(`  ${r.name.padEnd(28)} ${r.screens.padStart(7)} ${r.pin.padEnd(8)} ${r.cols.padEnd(24)} ${String(r.type).padStart(5)} ${r.media.padStart(6)} ${String(r.words).padStart(6)}`);
      }
    } catch (e) {
      console.log(`\n${url}\n  FAILED: ${e.message.split('\n')[0]}`);
    }
    await page.close();
  }
  await browser.close();
})();
