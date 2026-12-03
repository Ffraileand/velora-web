import { esc, eyebrow, head, pageHead } from '../components/ui.js?v=20261203e';

export default function brand(t) {
  const b = t.brand;
  return `
${pageHead({ eyebrow: b.eyebrow, title: b.title, lead: b.lead })}
<section class="section">
  <div class="wrap split top">
    ${head({ eb: b.whoEyebrow, n: 1, title: b.whoTitle })}
    <div class="grid grid-2 reveal">${b.who.map(([ti, p]) => `<div class="promise"><h3>${esc(ti)}</h3><p>${esc(p)}</p></div>`).join('')}</div>
  </div>
</section>
<section class="section sand">
  <div class="wrap" style="display:grid;gap:22px;max-width:1000px">
    ${eyebrow(b.propEyebrow, 2)}
    <blockquote class="quote reveal" style="margin:0">${esc(b.prop)}</blockquote>
  </div>
</section>
<section class="section">
  <div class="wrap">
    ${head({ eb: b.valuesEyebrow, n: 3, title: b.values.map(v => v[0]).join(' · ') })}
    <div class="grid grid-4">${b.values.map(([ti, p], i) => `<div class="promise reveal"><span class="n">0${i + 1}</span><h3>${esc(ti)}</h3><p>${esc(p)}</p></div>`).join('')}</div>
  </div>
</section>
<section class="section dark">
  <div class="wrap">
    ${head({ eb: b.namesEyebrow, n: 4, title: b.namesTitle })}
    <div class="names reveal">${b.names.map(([n, m]) => `<div><b>${esc(n)}</b><span>${esc(m)}</span></div>`).join('')}</div>
  </div>
</section>`;
}
