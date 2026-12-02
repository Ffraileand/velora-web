import { esc, eyebrow, head, provTag, pageHead } from '../components/ui.js';
import { bikeSVG } from '../art/bike.js';

export default function tech(t) {
  const h = t.tech;
  return `
${pageHead({ eyebrow: h.eyebrow, title: h.title, lead: h.lead })}
<section class="section tight">
  <div class="wrap">
    ${h.features.map(f => `
    <article class="feature reveal">
      <div class="feature-art">${bikeSVG({ scheme: 'light', view: f.view, label: `${t.common.provAlt} · ${f.t}` })}${provTag(t.common.prov)}</div>
      <div class="txt">${eyebrow(f.k)}<h2 style="font-size:clamp(1.7rem,1.3rem + 1.4vw,2.6rem)">${esc(f.t)}</h2><p class="lead">${esc(f.p)}</p></div>
    </article>`).join('')}
  </div>
</section>
<section class="section dark">
  <div class="wrap">
    ${head({ eb: h.madeEyebrow, title: h.madeTitle, lead: h.madeLead })}
    <div class="grid grid-3">${h.made.map(([ti, p], i) => `<div class="promise reveal"><span class="n">0${i + 1}</span><h3>${esc(ti)}</h3><p>${esc(p)}</p></div>`).join('')}</div>
    <p class="footnote">${esc(t.common.targets)}</p>
  </div>
</section>`;
}
