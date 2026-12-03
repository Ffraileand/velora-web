import { href } from '../router.js?v=20261203d';
import { esc, eyebrow, head, btn, pageHead } from '../components/ui.js?v=20261203d';

// Velora+ Team prices (excl. VAT). From 50 bikes: €3 less per bike a month.
const PRICE = { team: 59.9, total: 74.9 };
const VOLUME_FROM = 50, VOLUME_OFF = 3, MIN_BIKES = 10, MONTHS = 24, VAT = 0.21;

const eur = (n, lang) => new Intl.NumberFormat(lang === 'es' ? 'es-ES' : 'en-GB', { style: 'currency', currency: 'EUR', useGrouping: 'always' }).format(n);

export default function business(t, lang) {
  const b = t.business, c = b.checker, s = b.sim;
  return `
${pageHead({ eyebrow: b.eyebrow, title: b.title, lead: b.lead })}
<section class="section">
  <div class="wrap split top">
    ${head({ eb: b.what.eyebrow, n: 1, title: b.what.title })}
    <div class="reveal" style="display:grid;gap:16px">${b.what.paras.map(p => `<p class="lead" style="font-size:1.08rem">${esc(p)}</p>`).join('')}</div>
  </div>
  <div class="wrap grid grid-2" style="margin-top:clamp(28px,4vw,48px)">
    ${b.plans.map((p, i) => `
    <article class="card reveal${i ? ' featured' : ''}">
      <span class="badge">${esc(p.badge)}</span>
      <h3>${esc(p.name)}</h3>
      <p class="price">${esc(p.price)}<small>${esc(p.small)}</small></p>
      <ul class="ticks">${p.ticks.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    </article>`).join('')}
  </div>
  <p class="wrap footnote">${esc(b.plansNote)} ${esc(b.taxNote)}</p>
</section>

<section class="section sand">
  <div class="wrap">
    ${head({ eb: b.benefits.eyebrow, n: 2, title: b.benefits.title })}
    <div class="grid grid-2">${b.benefits.groups.map(([g, items]) => `
      <div class="reveal benefit">
        <h3>${esc(g)}</h3>
        <ul class="ticks">${items.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      </div>`).join('')}
    </div>
  </div>
</section>

<section class="section paper">
  <div class="wrap split top">
    <div class="reveal" style="display:grid;gap:18px">
      ${eyebrow(c.eyebrow, 3)}
      <h2>${esc(c.title)}</h2>
      <p class="lead">${esc(c.rule)}</p>
    </div>
    <form class="form checker reveal" novalidate>
      <div class="fld"><label for="chk-site">${esc(c.site)}</label><input id="chk-site" type="number" min="0" step="1" inputmode="numeric"></div>
      <div class="fld"><label for="chk-shift">${esc(c.shift)}</label><input id="chk-shift" type="number" min="0" step="1" inputmode="numeric"></div>
      <div class="full chk-result" role="status" aria-live="polite"><p>${esc(c.empty)}</p></div>
      <p class="full footnote" style="margin:0">${esc(c.note)}</p>
    </form>
  </div>
</section>

<section class="section dark">
  <div class="wrap split top">
    ${head({ eb: b.stepsEyebrow, n: 4, title: b.stepsTitle })}
    <ol class="steps reveal">${b.steps.map(([ti, p]) => `<li><div><h3>${esc(ti)}</h3><p>${esc(p)}</p></div></li>`).join('')}</ol>
  </div>
</section>

<section class="section paper">
  <div class="wrap split top">
    <div class="reveal" style="display:grid;gap:18px">
      ${eyebrow(s.eyebrow, 5)}
      <h2>${esc(s.title)}</h2>
      <form class="form sim" novalidate>
        <div class="fld full"><label for="sim-bikes">${esc(s.bikes)}</label>
          <div class="calc-ctrl"><input type="range" id="sim-bikes" min="${MIN_BIKES}" max="300" step="1" value="25"><input type="number" id="sim-bikes-n" min="${MIN_BIKES}" max="2000" step="1" value="25" aria-label="${esc(s.bikes)}"></div></div>
        <fieldset class="fld full plan-pick"><legend>${esc(s.plan)}</legend>
          <label class="opt"><input type="radio" name="plan" value="team" checked><span>${esc(s.team)}</span></label>
          <label class="opt"><input type="radio" name="plan" value="total"><span>${esc(s.total)}</span></label>
        </fieldset>
      </form>
      <p class="footnote">${esc(s.rules)}</p>
      <ul class="ticks"><li>${esc(s.teamInc)}</li><li>${esc(s.totalInc)}</li></ul>
    </div>
    <div class="reveal" style="display:grid;gap:18px">
      <table class="spec sim-out" aria-live="polite">
        <tbody>
          <tr><th scope="row">${esc(s.per)}</th><td data-o="per"></td></tr>
          <tr><th scope="row">${esc(s.month)}</th><td data-o="month"></td></tr>
          <tr><th scope="row">${esc(s.vat)}</th><td data-o="vat"></td></tr>
          <tr><th scope="row">${esc(s.withVat)}</th><td data-o="withVat"></td></tr>
          <tr><th scope="row">${esc(s.contract)}</th><td data-o="contract"></td></tr>
        </tbody>
      </table>
      <p class="footnote">${esc(s.note)}</p>
      <div>${btn(b.cta, href('contact', lang, 'tipo=empresas'), 'btn-forest')}</div>
    </div>
  </div>
</section>

<section class="section dark">
  <div class="wrap split top">
    ${head({ eb: b.request.eyebrow, n: 6, title: b.request.title, lead: b.request.lead })}
    <div class="reveal" style="display:grid;gap:22px">
      <ol class="steps">${b.request.steps.map(([ti, p]) => `<li><div><h3>${esc(ti)}</h3><p>${esc(p)}</p></div></li>`).join('')}</ol>
      <div class="btn-row">${btn(b.cta, href('contact', lang, 'tipo=empresas'))}${btn(b.request.plus, href('plus', lang), 'btn-ghost')}</div>
    </div>
  </div>
</section>`;
}

export function mount(root, t, lang) {
  const c = t.business.checker;
  const site = root.querySelector('#chk-site'), shift = root.querySelector('#chk-shift'), res = root.querySelector('.chk-result');
  const check = () => {
    const a = parseInt(site.value, 10), b = parseInt(shift.value, 10);
    if (!Number.isFinite(a) && !Number.isFinite(b)) { res.className = 'full chk-result'; res.innerHTML = `<p>${esc(c.empty)}</p>`; return; }
    const yes = (a > 200) || (b > 100);
    res.className = `full chk-result ${yes ? 'yes' : 'no'}`;
    res.innerHTML = `<p><strong>${esc(yes ? c.yes : c.no)}</strong></p>`;
  };
  site.addEventListener('input', check); shift.addEventListener('input', check);

  const r = root.querySelector('#sim-bikes'), n = root.querySelector('#sim-bikes-n');
  const sim = () => {
    const bikes = Math.max(MIN_BIKES, parseInt(n.value, 10) || MIN_BIKES);
    const plan = root.querySelector('input[name="plan"]:checked').value;
    const per = PRICE[plan] - (bikes >= VOLUME_FROM ? VOLUME_OFF : 0);
    const month = per * bikes;
    const out = { per, month, vat: month * VAT, withVat: month * (1 + VAT), contract: month * MONTHS };
    root.querySelectorAll('[data-o]').forEach(td => { td.textContent = eur(out[td.dataset.o], lang); });
  };
  r.addEventListener('input', () => { n.value = r.value; sim(); });
  n.addEventListener('input', () => { if (+n.value >= MIN_BIKES) r.value = Math.min(300, +n.value); sim(); });
  n.addEventListener('change', () => { if (!(+n.value >= MIN_BIKES)) n.value = MIN_BIKES; sim(); });
  root.querySelectorAll('input[name="plan"]').forEach(x => x.addEventListener('change', sim));
  sim();
}