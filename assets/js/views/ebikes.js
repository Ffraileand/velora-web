import { href } from '../router.js?v=20261203e';
import { esc, head, btn, pageHead } from '../components/ui.js?v=20261203e';
import { modelFigure } from '../components/media.js?v=20261203e';

// E-bikes overview: the four Velora e-bikes, grouped by family.
export default function ebikes(t, lang) {
  const e = t.ebikes;
  const card = k => {
    const m = t.models[k];
    return `<article class="model-card reveal">
      <a class="model-link" href="${href(k, lang)}">${modelFigure(k, t)}</a>
      <div class="model-body">
        <p class="badge">${esc(m.kind)}</p>
        <h3><a href="${href(k, lang)}">${esc(m.name)}</a></h3>
        <p class="muted">${esc(m.blurb)}</p>
        <p class="model-price"><strong>${esc(m.price)}</strong> <span>${esc(t.common.rrp)}</span></p>
        <p>${btn(`${t.ebikes.see} ${m.name}`, href(k, lang), 'btn-forest')}</p>
      </div>
    </article>`;
  };
  return `
${pageHead({ eyebrow: e.eyebrow, title: e.title, lead: e.lead })}
${e.families.map(([title, lead, keys], i) => `
<section class="section${i ? ' paper' : ''}">
  <div class="wrap">
    ${head({ eb: e.familyEyebrow, n: i + 1, title, lead })}
    <div class="grid grid-2 models">${keys.map(card).join('')}</div>
  </div>
</section>`).join('')}
<section class="section dark">
  <div class="wrap split">
    ${head({ eb: e.bikesEyebrow, n: 3, title: e.bikesTitle, lead: e.bikesLead })}
    <div class="reveal btn-row">${btn(e.bikesCta, href('bikes', lang))}${btn(t.home.ctaSecondary, href('contact', lang, 'tipo=prueba'), 'btn-ghost')}</div>
  </div>
</section>`;
}
