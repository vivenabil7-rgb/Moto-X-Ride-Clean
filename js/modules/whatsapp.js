import { SITE } from './config.js';

export function setupWhatsApp() {
  const url = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(SITE.message)}`;
  document.querySelectorAll('[data-whatsapp]').forEach((button) => {
    button.href = url;
  });

  document.querySelector('#booking')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const d = new FormData(event.target);
    const text = [SITE.message, ...[...d].map(([k, v]) => `${k} : ${v}`)].join('\n');
    location.href = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(text)}`;
  });
}
