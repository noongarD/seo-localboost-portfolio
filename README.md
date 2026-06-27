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

## Co powiedzieć na rozmowie rekrutacyjnej

Krótki opis:

> Przygotowałem prosty projekt lokalnego SEO dla fikcyjnego serwisu komputerowego. Najpierw zaplanowałem strukturę strony i frazy, potem wdrożyłem semantyczny HTML, meta tagi, canonical, dane strukturalne, sitemapę, robots.txt i linkowanie wewnętrzne. Dodałem też prosty mini-audyt SEO w JavaScript oraz dokumentację monitorowania efektów.

## Dopasowanie do ogłoszenia

| Wymaganie z ogłoszenia | Gdzie to widać w projekcie |
| --- | --- |
| Analiza i optymalizacja stron pod SEO | `docs/audyt-seo.md`, `seo-audit.html`, meta tagi i struktura treści. |
| Monitorowanie działań i efektów SEO | `docs/monitoring-seo.md`. |
| Aktualizowanie stron i dbanie o działanie | Prosta struktura plików, checklisty i instrukcje wdrożeniowe. |
| Rekomendacje efektywnych zmian | Sekcja rekomendacji w `docs/audyt-seo.md`. |
| HTML/CSS | `index.html`, `uslugi.html`, `blog/...`, `assets/css/style.css`. |
| CMS: WordPress/PrestaShop/SaaS | `docs/cms-wordpress-prestashop.md`. |
| Standardy pozycjonowania | `robots.txt`, `sitemap.xml`, schema.org, canonical, treści lokalne. |
| Hosting i domeny | `docs/checklista-wdrozenia.md`. |
| PHP/MySQL mile widziane | Projekt jest celowo bez backendu, ale w dokumentacji wskazano, gdzie można dodać prosty formularz PHP. |

## Zakres SEO wdrożony w kodzie

### On-page SEO

- unikalny `title` na każdej stronie,
- opis `meta description`,
- jedno H1 na głównych stronach,
- logiczna hierarchia H2/H3,
- linkowanie wewnętrzne między ofertą i poradnikiem,
- treści odpowiadające na realne pytania użytkowników.

### Technical SEO

- `robots.txt`,
- `sitemap.xml`,
- `rel="canonical"`,
- `meta robots`,
- schema.org JSON-LD,
- responsywny layout,
- semantyczne elementy HTML.

### Local SEO

- frazy lokalne, np. „serwis komputerowy Szczecin”,
- dane adresowe fikcyjnej firmy,
- `LocalBusiness` schema,
- sekcja FAQ.

## Sugerowana rozbudowa, jeśli chcesz większe portfolio

Nie jest konieczna na juniora, ale możesz później dodać:

1. WordPressową wersję strony.
2. Prosty backend PHP dla formularza kontaktowego.
3. Raport Lighthouse jako PDF/screenshot.
4. Dane z Google Search Console po publikacji strony.
5. Wariant e-commerce, np. przykładową kartę produktu pod PrestaShop.

## Źródła, na których oparto projekt

- Google Search Central — SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Google Search Central — Robots.txt: https://developers.google.com/search/docs/crawling-indexing/robots/intro
- Google Search Central — Canonical URLs: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- Google Search Central — Structured Data: https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
- Google Search Console: https://search.google.com/search-console/about
- Chrome Developers — Lighthouse: https://developer.chrome.com/docs/lighthouse/overview
- Schema.org — LocalBusiness: https://schema.org/LocalBusiness
- Schema.org — FAQPage: https://schema.org/FAQPage
