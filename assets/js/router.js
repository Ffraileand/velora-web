import { CONFIG } from './config.js?v=20261203c';

// Hash routes: #<lang>-<slug>[?query], the same pattern as the reference
// project (#es-inicio). Works on GitHub Pages without server rewrites.
export function href(key, lang, query = '') {
  const slug = (CONFIG.routes[key] || CONFIG.routes.home)[lang];
  return `#${lang}-${slug}${query ? `?${query}` : ''}`;
}

export function parse(hash = location.hash) {
  const m = hash.match(/^#([a-z]{2})-([a-z0-9-]*)(?:\?(.*))?$/);
  if (!m) return null;
  const [, lang, slug, q] = m;
  if (!CONFIG.languages.includes(lang)) return null;
  const key = Object.keys(CONFIG.routes).find(k => CONFIG.routes[k][lang] === slug) || (slug === '' ? 'home' : 'notFound');
  return { lang, key, query: new URLSearchParams(q || '') };
}

// Same page in another language.
export function translate(route, lang) {
  if (!route || route.key === 'notFound') return href('home', lang);
  const q = route.query.toString();
  return href(route.key, lang, q);
}
