import { href } from '../router.js';
import { esc, eyebrow, head, btn, ticks, provTag, asset } from '../components/ui.js';
import { bikeSVG } from '../art/bike.js';

export default function home(t, lang) {
  const h = t.home;
  return `
<section class="hero" aria-labelledby="hero-title">
  <div class="plus-v" aria-hidden="true"></div>
  <div class="wrap hero-grid">
    <div class="hero-copy">
      ${eyebrow(h.eyebrow)}
      <h1 id="hero-title" tabindex="-1" style="margin-top:18px">${h.title.map((l, i) => `<span style="display:block"${i ? ' class="accent-line"' : ''}>${esc(l)}</span>`).join('')}</h1>
      <p class="lead">${esc(h.lead)}</p>
      <div class="btn-row">
        ${btn(h.ctaPrimary, href('haizea', lang))}
        ${btn(h.ctaSecondary, href('contact', lang, 'tipo=prueba'), 'btn-ghost')}
      </div>
      <p class="hero-meta"><strong>${esc(h.price)}</strong><span>${esc(h.priceNote)}</span><span style="flex-basis:100%">${esc(h.careNote)}</span></p>
    </div>
    <div class="hero-art roll">
      ${bikeSVG({ scheme: 'dark', label: t.common.provAlt })}
      <div class="shadow" aria-hidden="true"></div>
      ${provTag(t.common.prov)}
    </div>
  </div>
  <div class="plus-h">
    <div class="wrap">
      <dl class="stats">
        ${h.stats.map(([k, v, d]) => `<div><dt class="k">${esc(k)}</dt><dd class="v" style="margin:0">${esc(v)}</dd><dd class="d" style="margin:0">${esc(d)}</dd></div>`).join('')}
      </dl>
      <p class="footnote">${esc(t.common.targets)}</p>
    </div>
  </div>
</section>

<section class="section dark">
  <div class="wrap">
    ${head({ eb: h.promiseEyebrow, n: 1, title: h.promiseTitle, lead: h.promiseLead })}
    <div class="grid grid-4">
      ${h.promises.map(([ti, p], i) => `<div class="promise reveal"><span class="n">0${i + 1}</span><h3>${esc(ti)}</h3><p>${esc(p)}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${head({ eb: h.waysEyebrow, n: 2, title: h.waysTitle })}
    <div class="grid grid-3">
      ${h.ways.map(w => `
      <article class="card lift reveal${w.featured ? ' featured' : ''}">
        <span class="badge">${esc(w.badge)}</span>
        <h3>${esc(w.title)}</h3>
        <p class="price">${esc(w.price)}<small>${esc(w.small)}</small></p>
        ${ticks(w.ticks)}
        <p class="foot"><a class="text-link" href="${href(w.to, lang)}">${esc(w.link)}</a></p>
      </article>`).join('')}
    </div>
  </div>
</section>

<section class="section sand">
  <div class="wrap">
    ${head({ eb: h.whyEyebrow, n: 3, title: h.whyTitle })}
    <div class="grid grid-3">
      ${h.why.map(([ti, p]) => `<div class="promise reveal"><h3>${esc(ti)}</h3><p>${esc(p)}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap split">
    <div class="reveal" style="display:grid;gap:18px">
      ${eyebrow(h.streetEyebrow, 4)}
      <h2>${esc(h.streetTitle)}</h2>
      <p class="lead">${esc(h.streetLead)}</p>
      <p><a class="text-link" href="${href('gallery', lang)}">${esc(h.streetLink)}</a></p>
    </div>
    <figure class="reveal" style="margin:0">
      <img src="${asset('img/campaign/marquesina-simulacion.jpg')}" alt="${esc(h.streetAlt)}" width="1600" height="900" loading="lazy" style="border-radius:var(--radius);box-shadow:var(--shadow)">
    </figure>
  </div>
</section>

<section class="section dark band">
  <div class="wrap split top">
    <div class="panel reveal">
      <h2>${esc(h.bandTest[0])}</h2>
      <p class="lead">${esc(h.bandTest[1])}</p>
      <div>${btn(h.bandTest[2], href('contact', lang, 'tipo=prueba'))}</div>
    </div>
    <div class="panel reveal">
      <h2>${esc(h.bandBiz[0])}</h2>
      <p class="lead">${esc(h.bandBiz[1])}</p>
      <div>${btn(h.bandBiz[2], href('contact', lang, 'tipo=empresas'), 'btn-ghost')}</div>
    </div>
  </div>
</section>`;
}
