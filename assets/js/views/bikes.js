import { href } from '../router.js?v=20261203e';
import { esc, head, btn, pageHead } from '../components/ui.js?v=20261203e';
import { productFigure } from '../components/media.js?v=20261203e';

// Catalogue of Velora's conventional (non-electric) bikes. Fictitious models for the academic project.
export default function bikes(t, lang) {
  const b = t.bikes;
  const types = [...new Set(b.models.map(m => m.kind))];
  return `
${pageHead({ eyebrow: b.eyebrow, title: b.title, lead: b.lead })}
<section class="section">
  <div class="wrap">
    <div class="filters" role="group" aria-label="${esc(b.filterLabel)}">
      <button type="button" data-kind="" aria-pressed="true">${esc(b.all)}</button>
      ${types.map(k => `<button type="button" data-kind="${esc(k)}" aria-pressed="false">${esc(k)}</button>`).join('')}
    </div>
    <div class="catalog">
      ${b.models.map(m => `
      <article class="bike-card reveal" data-kind="${esc(m.kind)}" aria-labelledby="bk-${m.key}">
        ${productFigure(m.key, t)}
        <div class="bike-body">
          <p class="badge">${esc(m.kind)}</p>
          <h2 class="bike-name" id="bk-${m.key}">${esc(m.name)} <span>${esc(m.meaning)}</span></h2>
          <p class="muted">${esc(m.text)}</p>
          <dl class="bike-specs">${m.specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
          <p class="bike-use"><strong>${esc(b.useLabel)}</strong> ${esc(m.use)}</p>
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

export function mount(root) {
  const btns = [...root.querySelectorAll('[data-kind]')].filter(e => e.tagName === 'BUTTON');
  const cards = [...root.querySelectorAll('.bike-card')];
  btns.forEach(bt => bt.addEventListener('click', () => {
    btns.forEach(x => x.setAttribute('aria-pressed', String(x === bt)));
    cards.forEach(c => { c.hidden = !!bt.dataset.kind && c.dataset.kind !== bt.dataset.kind; });
  }));
}
