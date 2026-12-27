import { SITE } from './config.js';

export function setupWhatsApp() {
  const url = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(SITE.message)}`;
  document.querySelectorAll('[data-whatsapp]').forEach((button) => {
    button.href = url;
  });

  document.querySelector('#booking')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const d = new FormData(event.target);
    const text = [SITE.message, ...['nom', 'forfait', 'moto', 'date', 'lieu']
      .map((k) => `${k[0].toUpperCase() + k.slice(1)} : ${d.get(k)}`)].join('\n');
    location.href = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(text)}`;
  });
}
