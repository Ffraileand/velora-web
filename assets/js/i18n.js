import { CONFIG } from './config.js?v=20261203d';
import es from './content/es.js?v=20261203d';
import en from './content/en.js?v=20261203d';

const DICTS = { es, en };
const KEY = 'velora-lang';

export function storedLang() {
  try { return localStorage.getItem(KEY); } catch { return null; }
}
export function rememberLang(lang) {
  try { localStorage.setItem(KEY, lang); } catch { /* storage unavailable */ }
}
export function preferredLang() {
  const saved = storedLang();
  if (CONFIG.languages.includes(saved)) return saved;
  return CONFIG.defaultLang; // Spanish first; English when the visitor chooses it
}
export function dict(lang) { return DICTS[lang] || DICTS[CONFIG.defaultLang]; }
