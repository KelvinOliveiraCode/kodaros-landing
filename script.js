const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

function setMenu(open) {
  mobileMenu.hidden = !open;
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
}

setMenu(false);

menuToggle.addEventListener('click', () => {
  setMenu(mobileMenu.hidden);
});

mobileMenu.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !mobileMenu.hidden) {
    setMenu(false);
    menuToggle.focus();
  }
});

/* 860px espelha o breakpoint do CSS; manter os dois em sincronia ao migrar para Tailwind. */
window.addEventListener('resize', () => {
  if (window.innerWidth > 860 && !mobileMenu.hidden) {
    setMenu(false);
  }
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const hash = link.getAttribute('href');
    if (hash.length <= 1) return;

    const target = document.querySelector(hash);
    if (!target) return;

    event.preventDefault();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!target.hasAttribute('tabindex')) {
      target.setAttribute('tabindex', '-1');
    }
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    history.pushState(null, '', hash);
  });
});
