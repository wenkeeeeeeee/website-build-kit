"""Free photos from Wikimedia Commons, with their credits.

    python tools/stock.py search "<words>" [--n 10]
        Lists matching photos: size, licence, author and the File: title to fetch. Only licences that allow use on a
        website with credit are shown (CC0, public domain, CC BY, CC BY-SA); non-commercial and no-derivatives are left out.

    python tools/stock.py get "<File:title>" --name <short-name> [--out content] [--width 2400]
        Downloads the photo as <out>/raw/<short-name>.jpg and adds its credit line to <out>/SOURCES.md.

Uses the official Commons API, slowly (Commons rate-limits fast clients). CC BY and CC BY-SA need a visible credit:
put one short credit line in the site footer pointing to the photographers in SOURCES.md.
"""
import argparse
import json
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

API = "https://commons.wikimedia.org/w/api.php"
HEADERS = {"User-Agent": "website-build-kit-stock/1.0 (static site builder)"}
OK_LICENCE = re.compile(r"^(CC0|Public domain|PD|CC BY(-SA)? \d)", re.I)


def fetch(url):
    for attempt in range(6):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=HEADERS), timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code != 429:
                raise
            time.sleep(5 * (attempt + 1))
    sys.exit("Commons is still rate-limiting; wait a minute and run it again.")


def api(**params):
    time.sleep(1.5)
    params.update(action="query", format="json")
    return json.loads(fetch(API + "?" + urllib.parse.urlencode(params)))


def info(page):
    ii = page["imageinfo"][0]
    meta = ii.get("extmetadata", {})
    text = lambda key: re.sub(r"<[^>]+>", "", meta.get(key, {}).get("value", "")).strip()
    return ii, text("LicenseShortName"), text("Artist") or "unknown author"


def search(words, n):
    d = api(generator="search", gsrnamespace=6, gsrlimit=max(n * 3, 20), gsrsearch=words,
            prop="imageinfo", iiprop="url|size|extmetadata")
    shown = 0
    for page in (d.get("query", {}).get("pages", {}) or {}).values():
        if not page["title"].lower().endswith((".jpg", ".jpeg", ".png", ".webp")):
            continue
        ii, licence, author = info(page)
        if not OK_LICENCE.match(licence):
            continue
        print(f'{ii["width"]}x{ii["height"]} | {licence} | {author[:40]} | "{page["title"]}"')
        shown += 1
        if shown >= n:
            break
    if not shown:
        print("Nothing usable. Try other words (place names, plain nouns, English).")


def get(title, name, out, width):
    d = api(titles=title, prop="imageinfo", iiprop="url|extmetadata", iiurlwidth=width)
    page = next(iter(d["query"]["pages"].values()))
    if "imageinfo" not in page:
        sys.exit(f"Not found: {title}")
    ii, licence, author = info(page)
    if not OK_LICENCE.match(licence):
        sys.exit(f"Licence {licence!r} doesn't allow this use; pick another photo.")
    out = Path(out)
    (out / "raw").mkdir(parents=True, exist_ok=True)
    target = out / "raw" / f"{name}.jpg"
    time.sleep(1.5)
    target.write_bytes(fetch(ii.get("thumburl") or ii["url"]))
    sources = out / "SOURCES.md"
    if not sources.exists():
        sources.write_text("# Picture sources\n\nCredit required for CC BY and CC BY-SA: one short line in the site footer.\n\n",
                           encoding="utf-8")
    with sources.open("a", encoding="utf-8") as f:
        f.write(f'- `raw/{name}.jpg`: "{title[5:]}" by {author}, {licence}, {ii["descriptionurl"]}\n')
    print(f"saved {target} ({licence}, {author})")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("search")
    s.add_argument("words")
    s.add_argument("--n", type=int, default=10)
    g = sub.add_parser("get")
    g.add_argument("title")
    g.add_argument("--name", required=True)
    g.add_argument("--out", default="content")
    g.add_argument("--width", type=int, default=2400)
    a = ap.parse_args()
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    if a.cmd == "search":
        search(a.words, a.n)
    else:
        get(a.title if a.title.startswith("File:") else "File:" + a.title, a.name, a.out, a.width)


if __name__ == "__main__":
    main()
