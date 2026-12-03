import { CONFIG } from './config.js?v=20261203e';

// Hash routes: #<lang>-<slug>[?query], the same pattern as the reference
// project (#es-inicio). Works on GitHub Pages without server rewrites.
export function href(key, lang, query = '') {
  const slug = (CONFIG.routes[key] || CONFIG.routes.home)[lang];
  return `#${lang}-${slug}${query ? `?${query}` : ''}`;
}

// Old or alternative addresses that should still open a real page.
const ALIASES = {
  '': 'home', ebikes: 'ebikes', 'e-bike': 'ebikes', ebike: 'ebikes', modelos: 'ebikes', models: 'ebikes',
  bici: 'bikes', bicicletas: 'bikes', bicycles: 'bikes', catalogo: 'bikes', catalogue: 'bikes',
  empresa: 'business', employers: 'business', employer: 'business', 'velora+': 'plus', plus: 'plus',
  'ride-to-work': 'plus', servicios: 'plus', services: 'plus', tecnologia: 'tech', technology: 'tech',
  galeria: 'gallery', marca: 'brand', contacto: 'contact', privacidad: 'privacy', estrategia: 'strategy'
};

export function parse(hash = location.hash) {
  const m = hash.match(/^#([a-z]{2})-([a-z0-9-]*)(?:\?(.*))?$/);
  if (!m) return null;
  const [, lang, slug, q] = m;
  if (!CONFIG.languages.includes(lang)) return null;
  const routes = CONFIG.routes;
  const key = Object.keys(routes).find(k => routes[k][lang] === slug)
    // a slug from the other language, or an old/alternative name
    || Object.keys(routes).find(k => Object.values(routes[k]).includes(slug))
    || ALIASES[slug]
    || 'home';
  const exact = routes[key][lang] === slug;
  return { lang, key, exact, query: new URLSearchParams(q || '') };
}

// Same page in another language.
export function translate(route, lang) {
  if (!route) return href('home', lang);
  const q = route.query.toString();
  return href(route.key, lang, q);
}
