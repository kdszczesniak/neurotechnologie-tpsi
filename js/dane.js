// dane.js – wczytuje plik technologie.json i wstawia dane do tabeli.
// Uwaga: fetch działa tylko przez serwer (Live Server lub XAMPP), nie po otwarciu pliku z dysku.

// 1. Znajdujemy na stronie tabelę i miejsce na komunikat
const tabela = document.getElementById('tabela');
const komunikat = document.getElementById('komunikat');

// 2. Sprawdzamy, czy tabela ma ograniczenie do jednej kategorii (atrybut data-kategoria w HTML)
const kategoria = tabela.dataset.kategoria;   // np. "bci"; puste = pokaż wszystko

// 3. Pobieramy plik JSON
fetch('data/technologie.json')
  .then(function (odpowiedz) {
    return odpowiedz.json();            // zamiana tekstu z pliku na obiekt JavaScript
  })
  .then(function (dane) {
    const lista = dane.technologie;     // tablica z technologiami

    // 4. Dla każdej technologii dodajemy wiersz do tabeli
    lista.forEach(function (t) {
      // pomijamy technologie z innej kategorii niż ta, o którą prosi strona
      if (kategoria && t.kategoria !== kategoria) {
        return;
      }
      const wiersz = document.createElement('tr');   // nowy wiersz

      const komorka1 = document.createElement('td'); // nowa komórka
      komorka1.textContent = t.nazwa;                // wpisujemy nazwę
      const komorka2 = document.createElement('td');
      komorka2.textContent = t.opis;

      wiersz.appendChild(komorka1);                  // komórki do wiersza
      wiersz.appendChild(komorka2);
      tabela.querySelector('tbody').appendChild(wiersz);  // wiersz do tabeli
    });

    komunikat.textContent = '';                      // czyścimy napis "Ładowanie"
  })
  .catch(function () {
    // jeśli coś poszło nie tak, pokazujemy komunikat zamiast pustej strony
    komunikat.textContent = 'Nie udało się wczytać danych. Uruchom stronę przez Live Server.';
  });
