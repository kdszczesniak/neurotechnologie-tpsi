const formularz = document.getElementById('ankieta');
const wynik = document.getElementById('wynik');
formularz.addEventListener('submit', function (zdarzenie) {
  zdarzenie.preventDefault();        
  let wszystkoOk = true;
  const imie = document.getElementById('imie').value.trim();
  if (imie.length < 2) {
    document.getElementById('imie-blad').textContent = '⚠ Podaj imię (min. 2 znaki).';
    wszystkoOk = false;
  } else {
    document.getElementById('imie-blad').textContent = '';     
  }
  const email = document.getElementById('email').value.trim();
  if (email.indexOf('@') === -1) { 
    document.getElementById('email-blad').textContent = '⚠ Podaj poprawny adres e-mail.';
    wszystkoOk = false;
  } else {
    document.getElementById('email-blad').textContent = '';
  }
  if (!wszystkoOk) {
    return;
  }

  const dane = Object.fromEntries(new FormData(formularz));
  wynik.textContent = JSON.stringify(dane, null, 2); 
});
