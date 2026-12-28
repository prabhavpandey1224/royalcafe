
(function () {
  const links = document.querySelectorAll('.nav a[href^="#"]');
  function updateActiveLink() {
    const current = location.hash || '#home';
    links.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === current);
      if (link.classList.contains('nav-cta')) link.classList.toggle('active', link.getAttribute('href') === current);
    });
  }
  links.forEach(link => link.addEventListener('click', () => {
    const nav = document.querySelector('.nav');
    const toggle = document.querySelector('.menu-toggle');
    if (nav) nav.classList.remove('open');
    if (toggle) { toggle.setAttribute('aria-expanded', 'false'); toggle.textContent = '☰'; }
  }));
  window.addEventListener('hashchange', updateActiveLink);
  updateActiveLink();
})();
