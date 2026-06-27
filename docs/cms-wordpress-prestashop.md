# CMS — jak przenieść ten projekt do WordPress/PrestaShop/SaaS

## WordPress

Typowe miejsca wdrożenia:

| Element | Gdzie zmienić |
| --- | --- |
| Title i meta description | Wtyczka SEO, np. Yoast SEO, Rank Math albo SEOPress. |
| Treść H1/H2/H3 | Edytor blokowy Gutenberg lub builder. |
| Canonical | Wtyczka SEO albo kod motywu. |
| Sitemap | Wtyczka SEO lub natywna mapa WordPressa. |
| Robots.txt | Wtyczka SEO, hosting albo plik w katalogu głównym. |
| Schema.org | Wtyczka SEO, ręczny blok HTML lub kod motywu. |

## PrestaShop

Typowe miejsca wdrożenia:

| Element | Gdzie zmienić |
| --- | --- |
| Meta title i meta description | Panel produktu/kategorii/CMS. |
| Opisy kategorii | Edycja kategorii. |
| Dane produktu | Karta produktu: nazwa, opis, zdjęcia, cena, dostępność. |
| Adresy URL | Ustawienia SEO & URLs. |
| Sitemap | Moduł mapy strony lub moduł SEO. |
| Przekierowania | Moduł SEO, konfiguracja serwera lub hosting. |

## SaaS / kreatory stron

W kreatorach typu SaaS trzeba sprawdzić, czy platforma pozwala edytować:

- title,
- meta description,
- canonical,
- nagłówki H1/H2,
- alt obrazów,
- sitemap.xml,
- robots.txt,
- dane strukturalne JSON-LD.

Jeżeli platforma nie pozwala edytować tych elementów, możliwości technicznego SEO są ograniczone.

## Jak opisać to na rozmowie

> Ten projekt jest statyczny, ale elementy SEO są takie same jak w CMS: trzeba ustawić tytuły, opisy, nagłówki, linkowanie, canonical, sitemapę i kontrolę indeksowania. W WordPress zrobiłbym to przez wtyczkę SEO i edytor treści, w PrestaShop przez ustawienia produktów, kategorii i moduł sitemap.
