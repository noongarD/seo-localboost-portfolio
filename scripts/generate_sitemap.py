"""Prosty generator sitemap.xml dla projektu statycznego.

Uruchomienie:
    python scripts/generate_sitemap.py

Skrypt celowo jest prosty, żeby dało się go łatwo omówić na rozmowie.
"""

from datetime import date
from pathlib import Path

BASE_URL = "https://example.com"
ROOT = Path(__file__).resolve().parents[1]
PAGES = [
    ("/", "1.0", "monthly"),
    ("/uslugi.html", "0.8", "monthly"),
    ("/seo-audit.html", "0.6", "monthly"),
    ("/blog/jak-przyspieszyc-komputer.html", "0.7", "yearly"),
]


def build_sitemap() -> str:
    today = date.today().isoformat()
    urls = []

    for path, priority, changefreq in PAGES:
        urls.append(
            f"""  <url>
    <loc>{BASE_URL}{path}</loc>
    <lastmod>{today}</lastmod>
    <changefreq>{changefreq}</changefreq>
    <priority>{priority}</priority>
  </url>"""
        )

    return """<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
{urls}
</urlset>
""".format(urls="\n".join(urls))


if __name__ == "__main__":
    (ROOT / "sitemap.xml").write_text(build_sitemap(), encoding="utf-8")
    print("Wygenerowano sitemap.xml")
