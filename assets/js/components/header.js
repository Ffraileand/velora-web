import { CONFIG } from '../config.js';
import { href, translate } from '../router.js';
import { esc, asset } from './ui.js';



export function renderHeader(t, lang, route) {
  const links = CONFIG.nav.map(k =>
    `<li><a href="${href(k, lang)}" data-key="${k}"${route.key === k ? ' aria-current="page"' : ''}>${esc(t.nav[k])}</a></li>`).join('');
  const langs = CONFIG.languages.map(l =>
    `<button type="button" data-lang="${l}" data-href="${translate(route, l)}" aria-pressed="${l === lang}" lang="${l}">${l.toUpperCase()}</button>`).join('');
  return `
  <div class="wrap bar">
    <a class="brand-link" href="${href('home', lang)}" aria-label="Velora+ · ${esc(t.nav.home)}">
      <img src="${asset('img/brand/velora-wordmark.svg')}" alt="Velora+" width="165" height="32">
    </a>
    <nav class="main-nav" id="main-nav" aria-label="${esc(t.common.mainNav)}">
      <ul>${links}</ul>
      <a class="btn nav-cta" href="${href('contact', lang, 'tipo=prueba')}">${esc(t.common.cta)}</a>
    </nav>
    <div class="header-actions">
      <div class="lang-switch" role="group" aria-label="${esc(t.common.langLabel)}">${langs}</div>
      <a class="btn btn-sm" href="${href('contact', lang, 'tipo=prueba')}">${esc(t.common.cta)}</a>
      <button type="button" class="menu-btn" aria-expanded="false" aria-controls="main-nav" aria-label="${esc(t.common.menu)}"><span></span></button>
    </div>
  </div>`;
}

export function bindHeader(el, onLang) {
  const menu = el.querySelector('.menu-btn');
  const nav = el.querySelector('#main-nav');
  const close = () => { menu.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); document.body.style.overflow = ''; };
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) nav.querySelector('a')?.focus();
  });
  nav.addEventListener('click', e => { if (e.target.closest('a')) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { close(); menu.focus(); } });
  el.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => onLang(b.dataset.lang, b.dataset.href)));
  return close;
}
