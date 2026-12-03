import { href } from '../router.js?v=20261203c';
import { esc, btn } from '../components/ui.js?v=20261203c';
export default function notFound(t, lang) {
  const n = t.notFound;
  return `<section class="section nf"><div class="wrap" style="display:grid;gap:18px;justify-items:center">
    <h1 tabindex="-1">${esc(n.title)}</h1><p class="lead">${esc(n.lead)}</p>${btn(n.back, href('home', lang), 'btn-forest')}</div></section>`;
}
