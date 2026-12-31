#!/usr/bin/env python3
"""Build sitemap.xml from data/articles.json.

Runs after each content sync, so a new article is listed automatically.
Articles marked "noindex": true are left out.
"""
import json
import pathlib
from xml.sax.saxutils import escape

BASE = "https://arisewithhim.github.io/"
ROOT = pathlib.Path(__file__).resolve().parent.parent

data = json.loads((ROOT / "data" / "articles.json").read_text(encoding="utf-8"))

urls = [(BASE, None), (BASE + "articles.html", None), (BASE + "about.html", None)]
for a in data["articles"]:
    if a.get("noindex"):
        continue
    urls.append((BASE + "article.html?slug=" + a["slug"], a.get("date")))

lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
]
for loc, lastmod in urls:
    lines.append("  <url>")
    lines.append(f"    <loc>{escape(loc)}</loc>")
    if lastmod:
        lines.append(f"    <lastmod>{lastmod}</lastmod>")
    lines.append("  </url>")
lines.append("</urlset>")

(ROOT / "sitemap.xml").write_text("\n".join(lines) + "\n", encoding="utf-8")
print(f"sitemap.xml: {len(urls)} URLs")
