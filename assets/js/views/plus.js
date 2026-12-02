import { href } from '../router.js';
import { esc, head, btn, ticks, pageHead } from '../components/ui.js';

export default function plus(t, lang) {
  const h = t.plus;
  return `
${pageHead({ eyebrow: h.eyebrow, title: h.title, lead: h.lead })}
<section class="section">
  <div class="wrap">
    <div class="grid grid-3">
      ${h.plans.map(p => `
      <article class="card reveal${p.featured ? ' featured' : ''}" id="plan-${p.id}">
        <span class="badge">${esc(p.badge)}</span>
        <h2 style="font-size:var(--fs-h3)">${esc(p.title)}</h2>
        <p class="price">${esc(p.price)}<small>${esc(p.small)}</small></p>
        <p class="muted" style="font-size:.95rem">${esc(p.extra)}</p>
        ${ticks(p.ticks)}
      </article>`).join('')}
    </div>
    <p class="note reveal" style="margin-top:24px">${esc(h.upgrades)}</p>
  </div>
</section>
<section class="section dark">
  <div class="wrap split top">
    ${head({ eb: h.stepsEyebrow, n: 1, title: h.stepsTitle })}
    <ol class="steps reveal">${h.steps.map(([ti, p]) => `<li><div><h3>${esc(ti)}</h3><p>${esc(p)}</p></div></li>`).join('')}</ol>
  </div>
</section>
<section class="section sand">
  <div class="wrap split">
    ${head({ eb: h.bizEyebrow, n: 2, title: h.bizTitle, lead: h.bizLead })}
    <div class="reveal">${btn(h.bizCta, href('contact', lang, 'tipo=empresas'), 'btn-forest')}</div>
  </div>
</section>
<section class="section">
  <div class="wrap split top">
    ${head({ eb: 'FAQ', n: 3, title: h.faqTitle })}
    <div class="faq reveal">${h.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
  </div>
</section>`;
}
