import { CONFIG } from './config.js?v=20261203e';
import { dict, preferredLang, rememberLang } from './i18n.js?v=20261203e';
import { parse, href } from './router.js?v=20261203e';
import { renderHeader, bindHeader } from './components/header.js?v=20261203e';
import { renderFooter } from './components/footer.js?v=20261203e';
import { reveal } from './components/reveal.js?v=20261203e';
import { captureUtm } from './state.js?v=20261203e';
import home, { mount as mountHome } from './views/home.js?v=20261203e';
import { modelPage } from './views/model.js?v=20261203e';
import ebikes from './views/ebikes.js?v=20261203e';
import bikes, { mount as mountBikes } from './views/bikes.js?v=20261203e';
import tech, { mount as mountTech } from './views/tech.js?v=20261203e';
import plus, { mount as mountPlus, faqJsonLd } from './views/plus.js?v=20261203e';
import business, { mount as mountBusiness } from './views/business.js?v=20261203e';
import strategy from './views/strategy.js?v=20261203e';
import gallery, { mount as mountGallery } from './views/gallery.js?v=20261203e';
import brand from './views/brand.js?v=20261203e';
import contact, { mount as mountContact } from './views/contact.js?v=20261203e';
import privacy from './views/privacy.js?v=20261203e';

const VIEWS = {
  home: { render: home, mount: mountHome },
  ebikes: { render: ebikes }, bikes: { render: bikes, mount: mountBikes },
  ...Object.fromEntries(CONFIG.models.map(k => [k, { render: modelPage(k) }])),
  tech: { render: tech, mount: mountTech }, plus: { render: plus, mount: mountPlus },
  business: { render: business, mount: mountBusiness }, strategy: { render: strategy },
  gallery: { render: gallery, mount: mountGallery }, brand: { render: brand },
  contact: { render: contact, mount: mountContact }, privacy: { render: privacy }
};

const app = document.getElementById('app');
const header = document.getElementById('site-header');
const footer = document.getElementById('site-footer');
const skip = document.querySelector('.skip');
let first = true;

// Sticky "Pide tu prueba" button (shown on small screens only, via CSS).
const sticky = document.createElement('a');
sticky.className = 'btn btn-lime sticky-cta';
document.body.appendChild(sticky);

function setFaqLd(t, on) {
  document.getElementById('faq-ld')?.remove();
  if (!on) return;
  const s = document.createElement('script');
  s.type = 'application/ld+json'; s.id = 'faq-ld';
  s.textContent = JSON.stringify(faqJsonLd(t));
  document.head.appendChild(s);
}

document.documentElement.classList.add('js');

function setMeta(t, route) {
  document.documentElement.lang = route.lang;
  document.title = t.meta.titles[route.key] || t.meta.titles.home;
  document.querySelector('meta[name="description"]').setAttribute('content', t.meta.description);
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', t.meta.description);
  document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', document.title);
  document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', t.meta.description);
  document.querySelector('meta[property="og:url"]')?.setAttribute('content', CONFIG.siteUrl + location.hash);
  document.querySelector('meta[property="og:locale"]')?.setAttribute('content', route.lang === 'es' ? 'es_ES' : 'en_GB');
}

function onLang(lang, target) {
  rememberLang(lang);
  if (location.hash === target) render(); else location.hash = target;
}

function render() {
  const route = parse();
  if (!route) { location.replace(href('home', preferredLang())); return; }
  // Any unknown or alternative address opens the right page instead of an error.
  if (!route.exact) { location.replace(href(route.key, route.lang, route.query.toString())); return; }
  const t = dict(route.lang);
  const view = VIEWS[route.key] || VIEWS.home;
  captureUtm(route.query);

  setMeta(t, route);
  skip.textContent = t.common.skip;
  header.innerHTML = renderHeader(t, route.lang, route);
  bindHeader(header, onLang);
  footer.innerHTML = renderFooter(t, route.lang, route);
  footer.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => onLang(b.dataset.lang, b.dataset.href)));

  sticky.textContent = t.common.sticky;
  sticky.href = href('contact', route.lang, 'tipo=prueba');
  sticky.hidden = route.key === 'contact';
  document.body.classList.toggle('has-sticky', !sticky.hidden);
  setFaqLd(t, route.key === 'plus');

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
