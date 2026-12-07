const toggle = document.querySelector('.menu-toggle');
const navEl = document.querySelector('.nav');
if (toggle && navEl) {
  toggle.addEventListener('click', () => {
    const open = navEl.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}
document.querySelectorAll('.year').forEach(el => el.textContent = new Date().getFullYear());

// E-Mail-Adresse vor Veröffentlichung in kontakt.html und hier ersetzen.
const BUSINESS_EMAIL = 'DEINE-EMAIL-ADRESSE';
document.querySelectorAll('[data-email-link]').forEach(el => {
  el.href = `mailto:${BUSINESS_EMAIL}`;
  el.textContent = BUSINESS_EMAIL;
});
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const body = `Name: ${data.get('name')}\nE-Mail: ${data.get('email')}\n\n${data.get('message')}`;
    const subject = encodeURIComponent(data.get('subject'));
    const mailBody = encodeURIComponent(body);
    window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${mailBody}`;
  });
}
