
// Mobile Navigation
const toggle = document.querySelector('.menu-toggle');
const navEl = document.querySelector('.nav');

if (toggle && navEl) {
  toggle.addEventListener('click', () => {
    const open = navEl.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

// Automatische Aktualisierung der Jahreszahl
document.querySelectorAll('.year').forEach(el => {
  el.textContent = new Date().getFullYear();
});

// Geschäftliche E-Mail-Adresse
const BUSINESS_EMAIL = 'simply_office@web.de';

document.querySelectorAll('[data-email-link]').forEach(el => {
  el.href = `mailto:${BUSINESS_EMAIL}`;
  el.textContent = BUSINESS_EMAIL;
});
