import { CONFIG } from '../config.js?v=20261203e';
import { href, translate } from '../router.js?v=20261203e';
import { esc, asset } from './ui.js?v=20261203e';



export function renderHeader(t, lang, route) {
  const cur = k => route.key === k ? ' aria-current="page"' : '';
  const links = CONFIG.nav.map(k => {
    if (!Array.isArray(k)) return `<li><a href="${href(k, lang)}" data-key="${k}"${cur(k)}>${esc(t.nav[k])}</a></li>`;
    const [group, ...kids] = k;
    const active = [group, ...kids].includes(route.key);
    return `<li class="has-sub${active ? ' active' : ''}">
      <a class="sub-link" href="${href(group, lang)}"${cur(group)}>${esc(t.nav[group])}</a>
      <button type="button" class="sub-btn" aria-expanded="false" aria-controls="sub-${group}" aria-label="${esc(t.nav.modelsMenu)}"><span class="chev" aria-hidden="true"></span></button>
      <ul class="sub" id="sub-${group}">
        <li><a href="${href(group, lang)}"${cur(group)}>${esc(t.nav.allEbikes)}</a></li>
        ${kids.map(c => `<li><a href="${href(c, lang)}"${cur(c)}><b>${esc(t.nav[c])}</b><small>${esc(t.models?.[c]?.kind || '')}</small></a></li>`).join('')}
      </ul></li>`;
  }).join('');
  const langs = CONFIG.languages.map(l =>
    `<button type="button" data-lang="${l}" data-href="${translate(route, l)}" aria-pressed="${l === lang}" lang="${l}">${l.toUpperCase()}</button>`).join('');
  return `
  <div class="wrap bar">
    <a class="brand-link" href="${href('home', lang)}" aria-label="Velora · ${esc(t.nav.home)}">
      <img src="${asset('img/brand/velora-name.svg')}" alt="Velora" width="132" height="32">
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

let outsideBound = false, outsideClose = () => {};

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
  const subs = [...nav.querySelectorAll('.sub-btn')];
  const closeSubs = except => subs.forEach(b => { if (b !== except) b.setAttribute('aria-expanded', 'false'); });
  subs.forEach(b => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') !== 'true';
    closeSubs(b); b.setAttribute('aria-expanded', String(open));
    if (open && !nav.classList.contains('open')) b.nextElementSibling.querySelector('a')?.focus();
  }));
  nav.querySelectorAll('.has-sub').forEach(li => li.addEventListener('focusout', e => {
    if (!nav.classList.contains('open') && !li.contains(e.relatedTarget)) li.querySelector('.sub-btn').setAttribute('aria-expanded', 'false');
  }));
  outsideClose = closeSubs;
  if (!outsideBound) { outsideBound = true; document.addEventListener('click', e => { if (!e.target.closest('.has-sub')) outsideClose(); }); }
  nav.addEventListener('click', e => { if (e.target.closest('a')) { closeSubs(); close(); } });
  nav.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const b = e.target.closest('.has-sub')?.querySelector('.sub-btn');
    if (b && b.getAttribute('aria-expanded') === 'true') { e.stopPropagation(); b.setAttribute('aria-expanded', 'false'); b.focus(); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { close(); menu.focus(); } });
  el.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => onLang(b.dataset.lang, b.dataset.href)));
  return close;
}
