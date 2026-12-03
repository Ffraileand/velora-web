import { href } from '../router.js?v=20261203c';
import { esc, head, btn, ticks, pageHead } from '../components/ui.js?v=20261203c';
import { productFigure } from '../components/media.js?v=20261203c';

// Conventional (non-electric) Velora bicycles, sold through specialist dealers.
export default function bikes(t, lang) {
  const b = t.bikes;
  return `
${pageHead({ eyebrow: b.eyebrow, title: b.title, lead: b.lead })}
<section class="section">
  <div class="wrap">
    <div class="grid grid-2 models">
      ${b.cats.map(c => `
      <article class="model-card reveal" id="${c.id}">
        ${productFigure(c.img, t)}
        <div class="model-body">
          <p class="badge">${esc(c.kind)}</p>
          <h2 class="h3">${esc(c.title)}</h2>
          <p class="muted">${esc(c.text)}</p>
          ${ticks(c.ticks)}
        </div>
      </article>`).join('')}
    </div>
    <p class="note reveal" style="margin-top:28px">${esc(b.note)}</p>
  </div>
</section>
<section class="section paper">
  <div class="wrap split top">
    ${head({ eb: b.whyEyebrow, n: 1, title: b.whyTitle })}
    <div class="grid grid-2 reveal">${b.why.map(([ti, p]) => `<div class="promise"><h3>${esc(ti)}</h3><p>${esc(p)}</p></div>`).join('')}</div>
  </div>
</section>
<section class="section dark">
  <div class="wrap split">
    ${head({ eb: b.ctaEyebrow, n: 2, title: b.ctaTitle, lead: b.ctaLead })}
    <div class="reveal btn-row">${btn(b.ctaDealer, href('contact', lang, 'tipo=info'))}${btn(b.ctaEbikes, href('ebikes', lang), 'btn-ghost')}</div>
  </div>
</section>`;
}
