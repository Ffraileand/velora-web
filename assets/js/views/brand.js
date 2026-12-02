import { esc, eyebrow, head, asset, pageHead } from '../components/ui.js';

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
</section>
<section class="section">
  <div class="wrap">
    ${head({ eb: b.idEyebrow, n: 5, title: b.idTitle, lead: b.tagline + (b.taglineEs ? ` — ${b.taglineEs}` : '') })}
    <div class="grid logos-grid">
      <figure class="reveal" style="margin:0"><div class="logo-plate dark-plate wordmark"><img src="${asset('img/brand/velora-wordmark-tagline.svg')}" alt="Velora+ · ${esc(b.tagline)}" width="520" height="120" loading="lazy"></div><figcaption class="footnote">${esc(b.logos[0])}</figcaption></figure>
      <figure class="reveal" style="margin:0"><div class="logo-plate light-plate"><img src="${asset('img/brand/velora-icon.svg')}" alt="Velora+" width="120" height="120" loading="lazy"></div><figcaption class="footnote">${esc(b.logos[1])}</figcaption></figure>
      <figure class="reveal" style="margin:0"><div class="logo-plate dark-plate"><img src="${asset('img/brand/velora-app-icon.svg')}" alt="Velora+" width="120" height="120" loading="lazy"></div><figcaption class="footnote">${esc(b.logos[2])}</figcaption></figure>
    </div>
    <div class="swatches reveal" style="margin-top:24px">${b.palette.map(([n, hex]) => `<div class="swatch"><div class="c" style="background:${hex}"></div><div class="l"><span>${esc(n)}</span><span>${hex}</span></div></div>`).join('')}</div>
    <div class="grid grid-2 reveal" style="margin-top:24px">
      ${b.type.map(([f, use]) => `<div class="card"><span style="font-family:'${f}';font-weight:${f === 'Poppins' ? 700 : 500};font-size:2.6rem;color:var(--forest);line-height:1">${f} Aa</span><span class="muted">${esc(use)}</span></div>`).join('')}
    </div>
  </div>
</section>`;
}
