const results = document.querySelector('#audit-results');

function countElements(selector) {
  return document.querySelectorAll(selector).length;
}

function getMeta(name) {
  return document.querySelector(`meta[name="${name}"]`)?.getAttribute('content')?.trim() || '';
}

function addResult(status, title, message) {
  const item = document.createElement('article');
  item.className = `audit-item audit-${status}`;
  item.innerHTML = `<strong>${title}</strong><p>${message}</p>`;
  results.appendChild(item);
}

function runAudit() {
  if (!results) return;
  results.innerHTML = '';

  const titleLength = document.title.trim().length;
  if (titleLength >= 30 && titleLength <= 65) {
    addResult('ok', 'Title: OK', `Tytuł ma ${titleLength} znaków. Jest w praktycznym zakresie dla strony wyników wyszukiwania.`);
  } else {
    addResult('warn', 'Title: do poprawy', `Tytuł ma ${titleLength} znaków. Spróbuj utrzymać go mniej więcej w zakresie 30–65 znaków.`);
  }

  const description = getMeta('description');
  if (description.length >= 90 && description.length <= 170) {
    addResult('ok', 'Meta description: OK', `Opis ma ${description.length} znaków i jasno streszcza zawartość strony.`);
  } else {
    addResult('warn', 'Meta description: do sprawdzenia', `Opis ma ${description.length} znaków. Warto przygotować opis około 90–170 znaków.`);
  }

  const h1Count = countElements('h1');
  if (h1Count === 1) {
    addResult('ok', 'Nagłówek H1: OK', 'Strona ma dokładnie jeden nagłówek H1.');
  } else {
    addResult('bad', 'Nagłówek H1: problem', `Liczba H1 na stronie: ${h1Count}. Najlepiej użyć jednego głównego H1.`);
  }

  const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href');
  if (canonical) {
    addResult('ok', 'Canonical: OK', `Znaleziono canonical: ${canonical}`);
  } else {
    addResult('warn', 'Canonical: brak', 'Dodaj link rel="canonical", szczególnie jeśli treść może mieć warianty adresów URL.');
  }

  const schemaCount = countElements('script[type="application/ld+json"]');
  if (schemaCount > 0) {
    addResult('ok', 'Dane strukturalne: OK', `Znaleziono ${schemaCount} blok JSON-LD.`);
  } else {
    addResult('warn', 'Dane strukturalne: brak', 'Rozważ dodanie JSON-LD, np. Organization, LocalBusiness, Article, FAQPage lub BreadcrumbList.');
  }

  const images = [...document.images];
  const imagesWithoutAlt = images.filter((img) => !img.hasAttribute('alt'));
  if (images.length === 0) {
    addResult('ok', 'Obrazy: OK', 'Na tej stronie nie ma obrazów wymagających atrybutu alt.');
  } else if (imagesWithoutAlt.length === 0) {
    addResult('ok', 'Atrybuty alt: OK', `Wszystkie obrazy mają atrybut alt. Liczba obrazów: ${images.length}.`);
  } else {
    addResult('bad', 'Atrybuty alt: problem', `Liczba obrazów bez alt: ${imagesWithoutAlt.length}. Uzupełnij opisy alternatywne.`);
  }
}

runAudit();
