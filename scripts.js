const btn = document.querySelector('#toggle-theme');

btn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');

  if (document.body.classList.contains('dark-mode')) {
    localStorage.setItem('tema', 'dark');
  } else {
    localStorage.setItem('tema', 'light');
  }
});

if (localStorage.getItem('tema') === 'dark') {
  document.body.classList.add('dark-mode');
}
