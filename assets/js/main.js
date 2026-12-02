import { CONFIG } from './config.js';
import { dict, preferredLang, rememberLang } from './i18n.js';
import { parse, href } from './router.js';
import { renderHeader, bindHeader } from './components/header.js';
import { renderFooter } from './components/footer.js';
import { reveal } from './components/reveal.js';
import home from './views/home.js';
import haizea from './views/haizea.js';
import tech from './views/tech.js';
import plus from './views/plus.js';
import gallery, { mount as mountGallery } from './views/gallery.js';
import brand from './views/brand.js';
import contact, { mount as mountContact } from './views/contact.js';
import privacy from './views/privacy.js';
import notFound from './views/notfound.js';

const VIEWS = {
  home: { render: home }, haizea: { render: haizea }, tech: { render: tech }, plus: { render: plus },
  gallery: { render: gallery, mount: mountGallery }, brand: { render: brand },
  contact: { render: contact, mount: mountContact }, privacy: { render: privacy }, notFound: { render: notFound }
};

const app = document.getElementById('app');
const header = document.getElementById('site-header');
const footer = document.getElementById('site-footer');
const skip = document.querySelector('.skip');
let first = true;

document.documentElement.classList.add('js');

function setMeta(t, route) {
  document.documentElement.lang = route.lang;
  document.title = t.meta.titles[route.key] || t.meta.titles.home;
  document.querySelector('meta[name="description"]').setAttribute('content', t.meta.description);
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', t.meta.description);
  document.querySelector('meta[property="og:locale"]')?.setAttribute('content', route.lang === 'es' ? 'es_ES' : 'en_GB');
}

function onLang(lang, target) {
  rememberLang(lang);
  if (location.hash === target) render(); else location.hash = target;
}

function render() {
  const route = parse();
  if (!route) { location.replace(href('home', preferredLang())); return; }
  const t = dict(route.lang);
  const view = VIEWS[route.key] || VIEWS.notFound;

  setMeta(t, route);
  skip.textContent = t.common.skip;
  header.innerHTML = renderHeader(t, route.lang, route);
  bindHeader(header, onLang);
  footer.innerHTML = renderFooter(t, route.lang, route);
  footer.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => onLang(b.dataset.lang, b.dataset.href)));

  app.innerHTML = view.render(t, route.lang, route);
  view.mount?.(app, t, route.lang);
  if (!first) app.querySelectorAll('.roll').forEach(e => e.classList.remove('roll'));
  reveal(app);

  if (!first) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    (app.querySelector('h1') || app).focus({ preventScroll: true });
  }
  first = false;
}

window.addEventListener('hashchange', render);
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#es-"], a[href^="#en-"]');
  if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); window.scrollTo({ top: 0 }); }
});
render();
export { CONFIG };
