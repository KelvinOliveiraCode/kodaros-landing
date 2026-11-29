document.documentElement.classList.add('reveal-ready');

const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

function setMenu(open) {
  mobileMenu.hidden = !open;
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
}

if (menuToggle && mobileMenu) {
  setMenu(false);

  menuToggle.addEventListener('click', () => {
    setMenu(mobileMenu.hidden);
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !mobileMenu.hidden) {
      setMenu(false);
      menuToggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1000 && !mobileMenu.hidden) {
      setMenu(false);
    }
  });
}

/* 1000px espelha o breakpoint do CSS; manter os dois em sincronia ao migrar para Tailwind. */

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

const revealItems = document.querySelectorAll('[data-reveal]');

if (revealItems.length && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const currentPath = window.location.pathname.split('/').filter(Boolean).pop() || 'index.html';

document.querySelectorAll('.nav__link, .mobile__link').forEach((link) => {
  const path = link.pathname.split('/').filter(Boolean).pop() || 'index.html';
  if (path === currentPath && !link.hasAttribute('aria-current')) {
    link.setAttribute('aria-current', 'page');
  }
});
