const tabela = document.getElementById('tabela');
const komunikat = document.getElementById('komunikat');
const kategoria = tabela.dataset.kategoria; 

async function wczytajDane() {
  try {
    const odpowiedz = await fetch('data/technologie.json');
    const dane = await odpowiedz.json();

    dane.technologie.forEach(function (t) {
      if (kategoria && t.kategoria !== kategoria) {
        return;
      }

      const wiersz = document.createElement('tr');
      const komorka1 = document.createElement('td');
      const komorka2 = document.createElement('td');
      const link = document.createElement('a');
      link.textContent = t.nazwa;
      link.href = t.kategoria + '.html#tech-' + t.id;

      komorka1.appendChild(link);
      komorka2.textContent = t.opis;

      wiersz.appendChild(komorka1);
      wiersz.appendChild(komorka2);
      tabela.querySelector('tbody').appendChild(wiersz);
    });

    komunikat.textContent = '';
  } catch (blad) {
    komunikat.textContent = 'Nie udało się wczytać danych. Uruchom stronę przez Live Server.';
  }
}

wczytajDane();
