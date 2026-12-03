import { href } from '../router.js?v=20261203c';
import { esc, eyebrow, head, btn, ticks, asset } from '../components/ui.js?v=20261203c';
import { productFigure } from '../components/media.js?v=20261203c';
import { calculatorHTML, mountCalculator } from '../components/calculator.js?v=20261203c';
import { getPath, setPath } from '../state.js?v=20261203c';

export default function home(t, lang) {
  const h = t.home;
  return `
<section class="hero" aria-labelledby="hero-title">
  <div class="plus-v" aria-hidden="true"></div>
  <div class="wrap hero-grid">
    <div class="hero-copy">${heroCopy(t, lang, getPath())}</div>
    <div class="hero-art">
      ${productFigure('side', t, { eager: true, figCls: 'hero-render' })}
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

${pathSwitch(t, lang, getPath())}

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
    <div class="grid grid-2 ranges reveal">
      <a class="range-link" href="${href('ebikes', lang)}"><span class="k">${esc(h.rangeE[0])}</span><strong>${esc(h.rangeE[1])}</strong><span>${esc(h.rangeE[2])}</span></a>
      <a class="range-link" href="${href('bikes', lang)}"><span class="k">${esc(h.rangeB[0])}</span><strong>${esc(h.rangeB[1])}</strong><span>${esc(h.rangeB[2])}</span></a>
    </div>
  </div>
</section>

${calculatorHTML(t, lang)}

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
    <figure class="reveal street-fig">
      <img src="${asset(`img/campaign/marquesina-instalada-${lang}.jpg`)}" alt="${esc(h.streetAlt)}" width="996" height="1548" loading="lazy">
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
      <div>${btn(h.bandBiz[2], href('business', lang), 'btn-ghost')}</div>
    </div>
  </div>
</section>`;
}


// Hero copy for the chosen path; "Tus 7 km, sin sudar" stays the default.
function heroCopy(t, lang, path) {
  const p = t.paths[path === 'business' ? 'business' : 'individual'];
  const h = t.home;
  const price = path === 'business'
    ? `<strong>${esc(p.price)}</strong><span>${esc(p.priceNote)}</span>`
    : `<strong>${esc(h.price)}</strong><span>${esc(h.priceNote)}</span><span style="flex-basis:100%">${esc(h.careNote)}</span>`;
  return `
      ${eyebrow(p.eyebrow)}
      <h1 id="hero-title" tabindex="-1">${p.title.map(l => `<span style="display:block">${esc(l)}</span>`).join('')}</h1>
      <p class="lead">${esc(p.lead)}</p>
      <div class="btn-row">
        ${btn(p.cta1[0], href(p.cta1[1], lang, p.cta1[2]))}
        ${btn(p.cta2[0], href(p.cta2[1], lang, p.cta2[2]), 'btn-ghost')}
      </div>
      <p class="hero-meta">${price}</p>`;
}

function pathSwitch(t, lang, path) {
  const P = t.paths;
  const card = key => {
    const p = P[key];
    return `
      <div class="path-card${path === key ? ' on' : ''}">
        <button type="button" class="path-btn" data-path="${key}" aria-pressed="${path === key}">
          <span class="path-title">${esc(p.label)}</span>
          <span class="path-desc">${esc(p.desc)}</span>
          <span class="path-chosen" aria-hidden="true">${esc(P.chosen)}</span>
        </button>
        <ol class="path-steps">${p.steps.map(([l, k, q]) => `<li><a href="${href(k, lang, q)}">${esc(l)}</a></li>`).join('')}</ol>
      </div>`;
  };
  return `
<section class="section tight paths" aria-labelledby="paths-title">
  <div class="wrap">
    <div class="head" style="margin-bottom:28px">${eyebrow(P.eyebrow)}<h2 id="paths-title">${esc(P.title)}</h2></div>
    <div class="grid grid-2">${card('individual')}${card('business')}</div>
  </div>
</section>`;
}

export function mount(root, t, lang) {
  mountCalculator(root, t, lang);
  root.querySelectorAll('.path-btn').forEach(b => b.addEventListener('click', () => {
    const key = b.dataset.path;
    setPath(key);
    root.querySelectorAll('.path-btn').forEach(x => {
      const on = x === b;
      x.setAttribute('aria-pressed', String(on));
      x.closest('.path-card').classList.toggle('on', on);
    });
    root.querySelector('.hero-copy').innerHTML = heroCopy(t, lang, key);
    root.querySelector('.hero').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }));
}
