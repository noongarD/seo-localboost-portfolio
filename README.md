# SEO LocalBoost Portfolio

Prosty projekt do portfolio przygotowany pod stanowisko **Młodszy/Młodsza Specjalista/Specjalistka ds. SEO**.

**Data projektu portfolio:** 12 czerwca 2026.

Projekt pokazuje podstawowe umiejętności wymagane w ogłoszeniu:

- analiza i optymalizacja strony pod SEO,
- HTML/CSS i semantyczna struktura strony,
- podstawowe techniczne SEO: `title`, `meta description`, `canonical`, `robots.txt`, `sitemap.xml`, dane strukturalne,
- proste rekomendacje dla klienta,
- monitoring efektów SEO,
- podstawowe rozumienie CMS, hostingu i domen.

## Screeny

Strona główna przykładowej lokalnej strony usługowej:

![Strona główna NovaPC](docs/screenshots/homepage.png)

Mini audyt SEO pokazujący działanie prostego skryptu JavaScript:

![Mini audyt SEO](docs/screenshots/seo-audit.png)

## Demo projektu

To przykładowa lokalna strona usługowa dla fikcyjnego serwisu komputerowego **NovaPC**.

Strony w projekcie:

| Plik | Rola |
| --- | --- |
| `index.html` | Strona główna zoptymalizowana pod frazę lokalną „serwis komputerowy Szczecin”. |
| `uslugi.html` | Podstrona usług z sekcjami pod konkretne intencje wyszukiwania. |
| `blog/jak-przyspieszyc-komputer.html` | Przykładowy wpis poradnikowy wspierający linkowanie wewnętrzne. |
| `seo-audit.html` | Prosty mini-audyt SEO w JavaScript. |
| `robots.txt` | Informacja dla robotów, które adresy mogą crawlowąć. |
| `sitemap.xml` | Mapa URL-i zgłaszana w Google Search Console. |

## Jak uruchomić

Najprościej:

1. Rozpakuj ZIP.
2. Otwórz plik `index.html` w przeglądarce.

Lepiej, przez lokalny serwer:

```bash
cd seo-localboost-portfolio
python -m http.server 8000
```

Następnie otwórz:

```text
http://localhost:8000
```

## Źródła, na których oparto projekt

- Google Search Central — SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Google Search Central — Robots.txt: https://developers.google.com/search/docs/crawling-indexing/robots/intro
- Google Search Central — Canonical URLs: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- Google Search Central — Structured Data: https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
- Google Search Console: https://search.google.com/search-console/about
- Chrome Developers — Lighthouse: https://developer.chrome.com/docs/lighthouse/overview
- Schema.org — LocalBusiness: https://schema.org/LocalBusiness
- Schema.org — FAQPage: https://schema.org/FAQPage
