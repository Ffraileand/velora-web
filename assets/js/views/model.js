import { CONFIG } from '../config.js?v=20261203e';
import { href } from '../router.js?v=20261203e';
import { esc, head, btn, ticks, pageHead } from '../components/ui.js?v=20261203e';
import { modelFigure } from '../components/media.js?v=20261203e';

// One page per Velora e-bike. Haizea has the full copy in t.haizea; the other
// models override only what is specific to them (t.models[key].page).
export function modelPage(key) {
  return function render(t, lang) {
    const m = t.models[key];
    const h = key === 'haizea' ? t.haizea : { ...t.haizea, ...m.page };
    const col = CONFIG.models.indexOf(key);
    const hl = i => (i === col ? ' class="hl"' : '');
    const others = CONFIG.models.filter(k => k !== key);
    return `
${pageHead({ eyebrow: h.eyebrow, title: h.title, lead: h.lead })}

<section class="section">
  <div class="wrap split">
    <div class="product-stage reveal">
      ${modelFigure(key, t, { eager: true })}
    </div>
    <div class="reveal" style="display:grid;gap:22px">
      <div class="chips">${h.chips.map(c => `<span class="chip">${esc(c)}</span>`).join('')}</div>
      <div class="price-block"><span class="big">${esc(m.price)}</span><span class="pnote">${esc(h.priceNote)}</span></div>
      <p class="muted">${esc(m.services)}</p>
      <div class="btn-row">
        ${btn(h.ctaTest, href('contact', lang, `tipo=prueba&modelo=${m.name}`), 'btn-forest')}
        ${btn(h.ctaCare, href('plus', lang), 'btn-outline')}
      </div>
      <div style="display:grid;gap:12px">
        <h2 style="font-size:var(--fs-h3)">${esc(h.includedTitle)}</h2>
        ${ticks(h.included)}
      </div>
      <p class="footnote">${esc(t.common.targets)}</p>
    </div>
  </div>
</section>

<section class="section paper">
  <div class="wrap split top">
    <div class="reveal">${head({ eb: h.advEyebrow, n: 1, title: h.advTitle })}
      <div class="grid grid-2">${h.adv.map(([ti, p]) => `<div class="promise"><h3>${esc(ti)}</h3><p>${esc(p)}</p></div>`).join('')}</div>
    </div>
    <div class="reveal">
      <table class="spec">
        <caption>${esc(h.specTitle)}</caption>
        <tbody>${h.specs.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody>
      </table>
      <p class="footnote">${esc(t.common.targets)}</p>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${head({ eb: h.rangeEyebrow, n: 2, title: h.rangeTitle, lead: h.rangeLead })}
    <div class="table-scroll reveal" tabindex="0" role="region" aria-label="${esc(h.rangeTitle)}">
      <table class="spec range">
        <thead><tr><td></td>${h.range.map((r, i) => `<th scope="col"${hl(i)}><a href="${href(CONFIG.models[i], lang)}">${esc(r[0])}</a><small>${esc(r[1])}</small></th>`).join('')}</tr></thead>
        <tbody>${h.rangeRows.map((row, r) => `<tr><th scope="row">${esc(row)}</th>${h.range.map((x, i) => `<td${hl(i)}>${esc(x[r + 2])}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
    </div>
    <p class="footnote">${esc(h.rangeNote)} ${esc(t.common.targets)}</p>
    <nav class="model-switch reveal" aria-label="${esc(t.ebikes.others)}">
      <span>${esc(t.ebikes.others)}</span>
      ${others.map(k => `<a href="${href(k, lang)}">${esc(t.models[k].name)} <small>${esc(t.models[k].kind)}</small></a>`).join('')}
    </nav>
  </div>
</section>`;
  };
}
