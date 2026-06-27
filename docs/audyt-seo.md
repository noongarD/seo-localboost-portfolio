# Audyt SEO — NovaPC

## 1. Cel audytu

Celem audytu jest przygotowanie prostej strony lokalnej firmy usługowej tak, aby:

- roboty wyszukiwarek mogły ją poprawnie crawlowąć i indeksować,
- użytkownik szybko rozumiał ofertę,
- każda podstrona miała jasną intencję,
- właściciel strony mógł monitorować efekty w Google Search Console.

## 2. Frazy i intencje

| Typ frazy | Przykład | Intencja użytkownika | Strona docelowa |
| --- | --- | --- | --- |
| Lokalna główna | serwis komputerowy Szczecin | Użytkownik szuka firmy lokalnej. | `index.html` |
| Usługowa | naprawa laptopów Szczecin | Użytkownik ma konkretny problem z laptopem. | `uslugi.html#naprawa-laptopow` |
| Usługowa | konfiguracja Wi‑Fi Szczecin | Użytkownik chce poprawić sieć domową/firmową. | `uslugi.html#sieci-wifi` |
| Poradnikowa | jak przyspieszyć komputer | Użytkownik szuka rozwiązania problemu. | `blog/jak-przyspieszyc-komputer.html` |

## 3. Co zostało zoptymalizowane

### 3.1 Title i meta description

Każda strona ma unikalny tytuł i opis. Tytuły opisują główny temat strony, a opisy zachęcają do kliknięcia i streszczają zawartość.

Przykład:

```html
<title>Serwis komputerowy Szczecin | Naprawa laptopów i PC | NovaPC</title>
<meta name="description" content="Lokalny serwis komputerowy w Szczecinie. Naprawa laptopów, czyszczenie, odzyskiwanie danych, konfiguracja sieci i szybka diagnostyka sprzętu.">
```

### 3.2 Struktura nagłówków

- Strona główna ma jedno H1.
- Główne sekcje są opisane H2.
- Karty usług używają H3.
- Strona blogowa ma logiczną strukturę poradnika.

### 3.3 Linkowanie wewnętrzne

Dodano linki:

- ze strony głównej do usług,
- z usług do konkretnych sekcji,
- z wpisu blogowego do usług serwisowych,
- ze stopki do dokumentów technicznych.

Cel: ułatwić użytkownikowi przejście od problemu do rozwiązania oraz pokazać robotom powiązanie treści.

### 3.4 Dane strukturalne

Na stronie głównej dodano JSON-LD:

- `LocalBusiness`,
- `WebSite`,
- `BreadcrumbList`,
- `FAQPage`.

Na wpisie blogowym dodano `Article`.

### 3.5 Crawl i indeksowanie

Dodano:

- `robots.txt`,
- `sitemap.xml`,
- `canonical`,
- `meta robots`.

## 4. Rekomendacje po publikacji

1. Podmienić `https://example.com/` na prawdziwą domenę.
2. Zweryfikować stronę w Google Search Console.
3. Zgłosić `sitemap.xml` w Search Console.
4. Wykonać test Lighthouse.
5. Sprawdzić dane strukturalne w Rich Results Test.
6. Dodać prawdziwe zdjęcia z opisami `alt`.
7. Rozbudować treści usług o realne ceny, czas realizacji i FAQ.
8. Utworzyć profil Google Business Profile dla firmy lokalnej.

## 5. Priorytety wdrożeniowe

| Priorytet | Zadanie | Dlaczego |
| --- | --- | --- |
| Wysoki | Podmiana domeny w canonical, sitemap i schema | Bez tego Google może widzieć techniczne dane jako fikcyjne. |
| Wysoki | Publikacja na HTTPS | Bezpieczna strona jest standardem technicznym. |
| Wysoki | Weryfikacja w Search Console | Pozwala monitorować kliknięcia, wyświetlenia i błędy indeksowania. |
| Średni | Dodanie zdjęć z alt | Poprawia UX i dostępność. |
| Średni | Rozbudowa bloga | Zwiększa liczbę tematów odpowiadających na pytania klientów. |
| Niski | Formularz PHP/CRM | Przydatne biznesowo, ale nie jest konieczne do pokazania podstaw SEO. |

## 6. Krótka interpretacja dla klienta

Strona ma poprawne podstawy techniczne, ale po publikacji trzeba monitorować dane i rozwijać treści. SEO lokalne zwykle wymaga czasu, konsekwencji i pracy nad wiarygodnością firmy, nie tylko jednorazowego wdrożenia meta tagów.
