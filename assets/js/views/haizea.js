import { href } from '../router.js';
import { esc, eyebrow, head, btn, ticks, provTag, pageHead } from '../components/ui.js';
import { bikeSVG } from '../art/bike.js';

export default function haizea(t, lang) {
  const h = t.haizea;
  return `
${pageHead({ eyebrow: h.eyebrow, title: h.title, lead: h.lead })}

<section class="section">
  <div class="wrap split">
    <div class="product-stage reveal">
      ${provTag(t.common.prov)}
      ${bikeSVG({ scheme: 'light', label: t.common.provAlt })}
    </div>
    <div class="reveal" style="display:grid;gap:22px">
      <div class="chips">${h.chips.map(c => `<span class="chip">${esc(c)}</span>`).join('')}</div>
      <div class="price-block"><span class="big">${esc(h.price)}</span><span class="pnote">${esc(h.priceNote)}</span></div>
      <div class="btn-row">
        ${btn(h.ctaTest, href('contact', lang, 'tipo=prueba'), 'btn-forest')}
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
        <thead><tr><td></td>${h.range.map((m, i) => `<th scope="col"${i === 0 ? ' class="hl"' : ''}>${esc(m[0])}<small>${esc(m[1])}</small></th>`).join('')}</tr></thead>
        <tbody>${h.rangeRows.map((row, r) => `<tr><th scope="row">${esc(row)}</th>${h.range.map((m, i) => `<td${i === 0 ? ' class="hl"' : ''}>${esc(m[r + 2])}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
    </div>
    <p class="footnote">${esc(h.rangeNote)} ${esc(t.common.targets)}</p>
  </div>
</section>`;
}
