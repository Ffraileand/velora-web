import { esc, eyebrow, head, pageHead } from '../components/ui.js?v=20261203d';
import { productFigure } from '../components/media.js?v=20261203d';

// Feature -> concept-render detail. The "cockpit" feature shows the app prototype instead.
const IMG = { hub: 'buje-trasero', battery: 'bateria', drivetrain: 'transmision', rack: 'portabultos' };

function appDemo(t) {
  const a = t.app;
  return `
  <div class="phone-wrap">
    <div class="phone" role="group" aria-label="${esc(a.label)}: ${esc(a.title)}">
      <div class="phone-notch" aria-hidden="true"></div>
      <div class="phone-screen">
        <p class="phone-kicker">Velora+</p>
        <p class="phone-title">${esc(a.title)} · ${esc(a.bike)}</p>
        <div class="phone-battery" aria-label="${esc(a.battery)} 78%"><span style="width:78%"></span></div>
        <dl class="phone-stats">
          <div><dt>${esc(a.battery)}</dt><dd>78 %</dd></div>
          <div><dt>${esc(a.lock)}</dt><dd>${esc(a.lockOn)}</dd></div>
          <div><dt>${esc(a.gps)}</dt><dd>${esc(a.gpsReady)}</dd></div>
        </dl>
        <button type="button" class="phone-btn">${esc(a.button)}</button>
        <div class="phone-msg" role="status" hidden>
          <p>${esc(a.done)}</p>
          <button type="button" class="phone-reset">${esc(a.reset)}</button>
        </div>
      </div>
    </div>
    <p class="proto-tag">${esc(a.label)}</p>
  </div>`;
}

export default function tech(t) {
  const h = t.tech;
  return `
${pageHead({ eyebrow: h.eyebrow, title: h.title, lead: h.lead })}
<section class="section tight">
  <div class="wrap">
    ${h.features.map(f => `
    <article class="feature reveal">
      <div class="feature-art${f.view === 'cockpit' ? ' app' : ''}">${f.view === 'cockpit' ? appDemo(t) : productFigure(IMG[f.view], t)}</div>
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

export function mount(root) {
  const btnEl = root.querySelector('.phone-btn');
  if (!btnEl) return;
  const msg = root.querySelector('.phone-msg');
  btnEl.addEventListener('click', () => { msg.hidden = false; btnEl.hidden = true; msg.querySelector('.phone-reset').focus(); });
  root.querySelector('.phone-reset').addEventListener('click', () => { msg.hidden = true; btnEl.hidden = false; btnEl.focus(); });
}
