import { CONFIG } from '../config.js?v=20261203c';
import { href, translate } from '../router.js?v=20261203c';
import { esc, asset } from './ui.js?v=20261203c';



export function renderFooter(t, lang, route) {
  const f = t.footer;
  const explore = CONFIG.nav.map(k => Array.isArray(k) ? k[0] : k).filter(k => k !== 'home').map(k => `<li><a href="${href(k, lang)}">${esc(t.nav[k])}</a></li>`).join('');
  const langs = CONFIG.languages.map(l =>
    `<button type="button" data-lang="${l}" data-href="${translate(route, l)}" aria-pressed="${l === lang}" lang="${l}">${l.toUpperCase()}</button>`).join('');
  return `
  <div class="wrap">
    <div class="cols">
      <div class="lockup">
        <img src="${asset('img/brand/velora-name-tagline.svg')}" alt="Velora · Your city. Your freedom. Zero worries." width="340" height="79" loading="lazy">
      </div>
      <div><h2>${esc(f.explore)}</h2><ul>${explore}</ul></div>
      <div><h2>${esc(f.services)}</h2><ul>
        <li><a href="${href('plus', lang)}">${esc(f.care)}</a></li>
        <li><a href="${href('business', lang)}">${esc(f.team)}</a></li>
        <li><a href="${href('plus', lang)}">${esc(f.free)}</a></li>
      </ul></div>
      <div><h2>${esc(f.lang)}</h2><div class="lang-switch" role="group" aria-label="${esc(t.common.langLabel)}">${langs}</div></div>
    </div>
    <div class="legal">
      <span>© ${new Date().getFullYear()} ${esc(f.rights)} · ${esc(f.provNote)}</span>
      <span class="legal-links"><a href="${href('strategy', lang)}">${esc(f.strategy)}</a> · <a href="${href('privacy', lang)}">${esc(f.privacy)}</a></span>
    </div>
  </div>`;
}
