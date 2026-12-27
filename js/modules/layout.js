import { SITE } from './config.js';

// Site root, worked out from this file's own location (js/modules/)
const root = new URL('../../', import.meta.url);

export function renderLayout() {
  const here = location.pathname.replace(/\/$/, '/index').replace(/\.html$/, '');

  const links = SITE.links.map(({ label, path }) => {
    const url = new URL(path, root);
    const active = url.pathname.replace(/\.html$/, '') === here;
    return `<a href="${url.href}"${active ? ' aria-current="page"' : ''}>${label}</a>`;
  }).join('');

  document.querySelector('#site-header').innerHTML =
    `<a class="brand" href="${new URL('index.html', root).href}"><img src="${new URL('assets/images/logo.svg',root).href}" alt="${SITE.name}" width="270" height="64"></a>
     <nav aria-label="Menu principal">${links}</nav>`;

  if (SITE.annonce) {
    const bandeau = document.createElement('p');
    bandeau.className = 'annonce';
    bandeau.textContent = SITE.annonce;
    document.querySelector('#site-header').after(bandeau);
  }

  document.querySelector('#site-footer').innerHTML =
    `© ${new Date().getFullYear()} ${SITE.name}. Roulez propre, roulez fier.`;
}
