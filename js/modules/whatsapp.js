import { SITE } from './config.js';

export function setupWhatsApp() {
  const url = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(SITE.message)}`;
  document.querySelectorAll('[data-whatsapp]').forEach((button) => {
    button.href = url;
  });
}
