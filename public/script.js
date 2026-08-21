fetch('/api/hello')
  .then((res) => res.json())
  .then((data) => {
    document.getElementById('message').textContent = data.message;
    document.getElementById('status').textContent = 'serveur connecté';
  })
  .catch(() => {
    document.getElementById('message').textContent = 'Erreur';
    document.getElementById('status').textContent = 'serveur injoignable';
  });
