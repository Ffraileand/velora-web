import { CONFIG } from '../config.js?v=20261203c';
import { href } from '../router.js?v=20261203c';
import { esc, head, pageHead } from '../components/ui.js?v=20261203c';

export default function strategy(t, lang) {
  const s = t.strategy;
  const home = CONFIG.routes.home[lang];
  const qr = CONFIG.campaignCities.map(city =>
    `${CONFIG.siteUrl}${href('home', lang, `utm_source=marquesina&utm_campaign=haizea_lanzamiento&utm_content=${city}`)}`);
  return `
${pageHead({ eyebrow: s.eyebrow, title: s.title, lead: s.lead })}
<section class="section">
  <div class="wrap">
    <p class="note reveal" style="margin-bottom:40px">${esc(s.note)}</p>
    ${head({ eb: s.targetsTitle, n: 1, title: s.targetsTitle })}
    <div class="grid grid-2">${s.targets.map(([ti, p]) => `<div class="promise reveal"><h3>${esc(ti)}</h3><p>${esc(p)}</p></div>`).join('')}</div>
  </div>
</section>
<section class="section sand">
  <div class="wrap" style="display:grid;gap:22px;max-width:1000px">
    ${head({ eb: s.posTitle, n: 2, title: s.posTitle })}
    <blockquote class="quote reveal" style="margin:0">${esc(t.brand.prop)}</blockquote>
  </div>
</section>
<section class="section">
  <div class="wrap split top">
    ${head({ eb: s.archTitle, n: 3, title: s.archTitle })}
    <div class="grid grid-2 reveal">${s.arch.map(([ti, p]) => `<div class="promise"><h3>${esc(ti)}</h3><p>${esc(p)}</p></div>`).join('')}</div>
  </div>
</section>
<section class="section dark">
  <div class="wrap">
    ${head({ eb: s.funnelTitle, n: 4, title: s.funnelTitle })}
    <div class="grid grid-4">${s.funnel.map(([ti, p], i) => `<div class="promise reveal"><span class="n">0${i + 1}</span><h3>${esc(ti)}</h3><p>${esc(p)}</p></div>`).join('')}</div>
  </div>
</section>
<section class="section">
  <div class="wrap split top">
    <div>
      ${head({ eb: s.kpiTitle, n: 5, title: s.kpiTitle })}
      <ul class="ticks reveal">${s.kpis.map(k => `<li>${esc(k)}</li>`).join('')}</ul>
    </div>
    <div class="reveal" style="display:grid;gap:14px">
      <h2 style="font-size:var(--fs-h3)">${esc(s.qrTitle)}</h2>
      <p class="muted">${esc(s.qrLead)}</p>
      <ul class="qr-links">${qr.map(u => `<li><code>${esc(u)}</code></li>`).join('')}</ul>
    </div>
  </div>
</section>`;
}
